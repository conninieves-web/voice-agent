import tiktoken
from openai import OpenAI

from app.utils.logging import get_logger
from workers.celery_app import celery_app

log = get_logger(__name__)

EMBED_MODEL = "text-embedding-3-small"
CHUNK_SIZE = 512
CHUNK_OVERLAP = 64


def chunk_text(text: str) -> list[str]:
    enc = tiktoken.encoding_for_model("gpt-4")
    tokens = enc.encode(text)
    chunks = []
    start = 0
    while start < len(tokens):
        end = min(start + CHUNK_SIZE, len(tokens))
        chunks.append(enc.decode(tokens[start:end]))
        start += CHUNK_SIZE - CHUNK_OVERLAP
    return chunks


def embed(texts: list[str], client: OpenAI) -> list[list[float]]:
    batch_size = 100
    all_embeddings: list[list[float]] = []
    for i in range(0, len(texts), batch_size):
        batch = texts[i : i + batch_size]
        resp = client.embeddings.create(model=EMBED_MODEL, input=batch)
        all_embeddings.extend([r.embedding for r in resp.data])
    return all_embeddings


@celery_app.task(bind=True, max_retries=3)
def ingest_document(
    self,  # type: ignore[no-untyped-def]
    tenant_id: str,
    doc_id: str,
    text: str,
) -> dict:
    try:
        client = OpenAI()
        chunks = chunk_text(text)
        vectors = embed(chunks, client)

        from app.services.vector_db.pinecone import PineconeVectorDB

        db = PineconeVectorDB()
        records = [
            {
                "id": f"{doc_id}_{i}",
                "values": v,
                "metadata": {
                    "tenant_id": tenant_id,
                    "doc_id": doc_id,
                    "chunk": c,
                },
            }
            for i, (c, v) in enumerate(zip(chunks, vectors))
        ]

        import asyncio

        asyncio.run(db.upsert(namespace=tenant_id, records=records))

        log.info(
            "kb_ingestion_complete",
            tenant_id=tenant_id,
            doc_id=doc_id,
            chunks=len(chunks),
        )
        return {"doc_id": doc_id, "chunks": len(chunks), "status": "ready"}

    except Exception as exc:
        log.error("kb_ingestion_error", doc_id=doc_id, error=str(exc))
        raise self.retry(exc=exc, countdown=60)
