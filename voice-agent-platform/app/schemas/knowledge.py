from pydantic import BaseModel


class KnowledgeUploadResponse(BaseModel):
    doc_id: str
    filename: str
    status: str
    message: str
