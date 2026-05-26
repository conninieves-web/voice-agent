import json

import anthropic

from app.core.flags import FlagResolver
from app.core.summariser import build_postcall_prompt
from app.utils.logging import get_logger
from workers.celery_app import celery_app

log = get_logger(__name__)


@celery_app.task(bind=True, max_retries=3)
def process_post_call(
    self,  # type: ignore[no-untyped-def]
    call_id: str,
    transcript: str,
    tenant_flags: dict,
) -> dict | None:
    try:
        flags = FlagResolver(tenant_id="", overrides=tenant_flags)
        prompt = build_postcall_prompt(transcript, flags)

        client = anthropic.Anthropic()
        msg = client.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=2048,
            messages=[{"role": "user", "content": prompt}],
        )

        result = json.loads(msg.content[0].text)
        log.info("post_call_result", call_id=call_id, keys=list(result.keys()))

        store_post_call_result.delay(call_id, result)

        if flags.enabled("FLAG_OUTPUT_WEBHOOK_POSTCALL"):
            push_webhook.delay(call_id, result)

        return result
    except Exception as exc:
        log.error("post_call_error", call_id=call_id, error=str(exc))
        raise self.retry(exc=exc, countdown=90)


@celery_app.task(bind=True, max_retries=3)
def store_post_call_result(
    self,  # type: ignore[no-untyped-def]
    call_id: str,
    result: dict,
) -> None:
    log.info("store_post_call", call_id=call_id)


@celery_app.task(
    bind=True,
    max_retries=5,
    autoretry_for=(Exception,),
    retry_backoff=30,
    retry_backoff_max=480,
    retry_jitter=True,
)
def push_webhook(
    self,  # type: ignore[no-untyped-def]
    call_id: str,
    result: dict,
) -> None:
    log.info("push_webhook", call_id=call_id)
