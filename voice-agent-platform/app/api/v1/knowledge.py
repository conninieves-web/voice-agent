import uuid

from fastapi import APIRouter, Depends, HTTPException, UploadFile, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.flags import FlagResolver
from app.db import get_db
from app.dependencies import get_current_tenant, get_tenant_flags
from app.models.knowledge import KnowledgeDoc
from app.models.tenant import Tenant
from app.schemas.knowledge import KnowledgeUploadResponse

router = APIRouter(tags=["knowledge"])

EXTRACTORS = {
    "pdf": "_extract_pdf",
    "docx": "_extract_docx",
    "txt": "_extract_txt",
}


def _extract_pdf(content: bytes) -> str:
    import fitz

    doc = fitz.open(stream=content, filetype="pdf")
    text = ""
    for page in doc:
        text += page.get_text()
    doc.close()
    return text


def _extract_docx(content: bytes) -> str:
    import io

    from docx import Document

    doc = Document(io.BytesIO(content))
    return "\n".join(p.text for p in doc.paragraphs)


def _extract_txt(content: bytes) -> str:
    return content.decode("utf-8", errors="replace")


@router.post("/upload", response_model=KnowledgeUploadResponse, status_code=202)
async def upload_document(
    file: UploadFile,
    tenant: Tenant = Depends(get_current_tenant),
    flags: FlagResolver = Depends(get_tenant_flags),
    db: AsyncSession = Depends(get_db),
) -> KnowledgeUploadResponse:
    if not file.filename:
        raise HTTPException(status_code=400, detail="Filename is required")

    ext = file.filename.rsplit(".", 1)[-1].lower() if "." in file.filename else ""
    allowed = flags.get("FLAG_DATA_KB_FILE_TYPES", ["pdf", "docx", "txt"])
    if ext not in allowed:
        raise HTTPException(
            status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
            detail=f"Unsupported file type: {ext}. Allowed: {allowed}",
        )

    content = await file.read()

    if ext == "pdf":
        text = _extract_pdf(content)
    elif ext == "docx":
        text = _extract_docx(content)
    else:
        text = _extract_txt(content)

    doc = KnowledgeDoc(
        tenant_id=tenant.id,
        filename=file.filename,
        file_type=ext,
        status="processing",
        raw_text=text,
    )
    db.add(doc)
    await db.flush()

    # Dispatch Celery task for chunking/embedding
    try:
        from workers.tasks.kb_ingestion import ingest_document

        ingest_document.delay(str(tenant.id), str(doc.id), text)
    except Exception:
        pass  # Celery worker may not be available in dev

    return KnowledgeUploadResponse(
        doc_id=str(doc.id),
        filename=file.filename,
        status="processing",
        message="Document accepted for processing.",
    )


@router.delete("/{doc_id}", status_code=204)
async def delete_document(
    doc_id: uuid.UUID,
    tenant: Tenant = Depends(get_current_tenant),
    db: AsyncSession = Depends(get_db),
) -> None:
    result = await db.execute(
        select(KnowledgeDoc).where(
            KnowledgeDoc.id == doc_id,
            KnowledgeDoc.tenant_id == tenant.id,
        )
    )
    doc = result.scalar_one_or_none()
    if not doc:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Document not found")

    await db.delete(doc)
