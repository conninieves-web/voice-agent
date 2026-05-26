from openai import AsyncOpenAI

from app.config import get_settings
from app.services.vector_db.base import VectorDBProvider
from app.utils.logging import get_logger

log = get_logger(__name__)

EMBED_MODEL = "text-embedding-3-small"


class RAGEngine:
    def __init__(self, vector_db: VectorDBProvider | None = None) -> None:
        self.db = vector_db

    async def retrieve(
        self,
        query: str,
        tenant_id: str,
        top_k: int = 5,
        score_threshold: float = 0.72,
    ) -> list[str]:
        if not self.db:
            return []

        settings = get_settings()
        client = AsyncOpenAI(api_key=settings.openai_api_key)

        resp = await client.embeddings.create(model=EMBED_MODEL, input=[query])
        query_vector = resp.data[0].embedding

        results = await self.db.query(
            namespace=tenant_id,
            vector=query_vector,
            top_k=top_k,
            include_metadata=True,
        )

        chunks = [
            m["metadata"]["chunk"]
            for m in results.get("matches", [])
            if m.get("score", 0) >= score_threshold
        ]

        log.info(
            "rag_retrieval",
            tenant_id=tenant_id,
            query_len=len(query),
            results_count=len(chunks),
            top_k=top_k,
        )

        return chunks
