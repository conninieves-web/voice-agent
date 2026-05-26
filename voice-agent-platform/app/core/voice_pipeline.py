from app.core.flags import FlagResolver
from app.core.nlu import NLUProcessor
from app.core.rag import RAGEngine
from app.core.session import CallSession
from app.services.llm.base import LLMProvider
from app.services.stt.base import STTProvider
from app.services.tts.base import TTSProvider
from app.utils.logging import get_logger

log = get_logger(__name__)


class VoicePipeline:
    def __init__(
        self,
        flags: FlagResolver,
        session: CallSession,
        stt: STTProvider,
        tts: TTSProvider,
        llm: LLMProvider,
        rag: RAGEngine | None = None,
    ) -> None:
        self.flags = flags
        self.session = session
        self.stt = stt
        self.tts = tts
        self.llm = llm
        self.rag = rag

    async def process_audio_chunk(self, audio: bytes) -> bytes:
        """Full pipeline: audio in -> audio response out."""
        # 1. STT
        transcript = await self.stt.transcribe(audio)
        log.info("stt_result", text=transcript)

        # 2. NLU + NER (flag-gated)
        nlu_result = None
        if self.flags.enabled("FLAG_NLU_ENTITY_EXTRACTION"):
            nlu_result = await NLUProcessor().process(transcript)
            self.session.update_entities(nlu_result.entities)
            log.info("nlu_result", intent=nlu_result.intent)

        # 3. RAG retrieval (flag-gated)
        context_chunks: list[str] = []
        if self.flags.enabled("FLAG_RAG_ENABLED") and self.rag:
            max_chunks = self.flags.get("FLAG_RAG_MAX_CHUNKS", 5)
            context_chunks = await self.rag.retrieve(
                query=transcript,
                tenant_id=self.session.tenant_id,
                top_k=max_chunks,
            )

        # 4. Build LLM messages
        self.session.add_turn("user", transcript)
        response_text = await self.llm.generate(
            messages=self.session.messages,
            system_prompt=self._build_system_prompt(context_chunks),
        )
        self.session.add_turn("assistant", response_text)

        # 5. TTS
        audio_response = await self.tts.synthesise(response_text)
        return audio_response

    def _build_system_prompt(self, chunks: list[str]) -> str:
        parts = [self.session.persona_prompt]
        if chunks:
            parts.append("\n\n## Relevant knowledge\n" + "\n---\n".join(chunks))
        if self.session.entities:
            parts.append(f"\n\n## Extracted so far\n{self.session.entities}")
        return "\n".join(parts)
