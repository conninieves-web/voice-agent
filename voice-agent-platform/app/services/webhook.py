import json

import httpx

from app.utils.auth import sign_webhook_payload
from app.utils.logging import get_logger

log = get_logger(__name__)


async def deliver_webhook(
    url: str,
    payload: dict,
    secret: str,
    timeout: float = 10.0,
) -> bool:
    body = json.dumps(payload).encode()
    signature = sign_webhook_payload(body, secret)

    headers = {
        "Content-Type": "application/json",
        "X-Signature": signature,
    }

    async with httpx.AsyncClient() as client:
        try:
            response = await client.post(url, content=body, headers=headers, timeout=timeout)
            log.info(
                "webhook_delivered",
                url=url,
                status_code=response.status_code,
            )
            return 200 <= response.status_code < 300
        except httpx.HTTPError as exc:
            log.error("webhook_delivery_failed", url=url, error=str(exc))
            return False
