# AI Voice Call Agent Platform

A multi-tenant AI voice call agent platform built with Python, FastAPI, Anthropic Claude, PostgreSQL, and Pinecone.

## What It Does

- Business clients register and configure AI voice agents for their use case (customer support, sales, bookings, etc.)
- The platform provisions API keys and webhooks for integration
- When a call arrives, the AI voice agent handles the conversation: **STT → NLU → RAG → LLM → TTS**
- After the call, the system generates summaries, key points, sentiment scores, and pushes results via webhooks
- All behaviour is controlled via feature flags on a per-tenant basis

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Python 3.11+ |
| API Framework | FastAPI + Uvicorn |
| LLM | Anthropic Claude (claude-sonnet-4-20250514) |
| STT | Deepgram SDK / OpenAI Whisper |
| TTS | ElevenLabs / Google TTS |
| Vector DB | Pinecone / Qdrant |
| Relational DB | PostgreSQL + asyncpg |
| Cache / Queue | Redis + Celery |
| Embeddings | OpenAI text-embedding-3-small |
| Auth | JWT + API key (HMAC-SHA256) |
| Infra | Docker + docker-compose |
| Observability | Prometheus + Sentry + structlog |

## Quick Start

### Prerequisites

- Python 3.11+
- PostgreSQL 16+
- Redis 7+
- Poetry

### Setup

```bash
# Clone the repo
git clone https://github.com/AhsanMalik0/voice-agent-platform.git
cd voice-agent-platform

# Install dependencies
poetry install

# Copy and configure environment
cp .env.example .env
# Edit .env with your API keys and database URL

# Run with Docker
make build
make up
```

### Development

```bash
# Run tests
make test

# Lint and format
make lint
make format

# Run API server locally
uvicorn app.main:app --reload --port 8000
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/onboarding/register` | Register a new business tenant |
| POST | `/api/v1/onboarding/configure` | Set use-case, persona, business hours |
| GET | `/api/v1/onboarding/status` | Get onboarding and sandbox status |
| POST | `/api/v1/calls/initiate` | Start an outbound AI voice call |
| GET | `/api/v1/calls/{call_id}` | Get call status and metadata |
| GET | `/api/v1/calls/{call_id}/transcript` | Retrieve full call transcript |
| GET | `/api/v1/calls/{call_id}/summary` | Retrieve post-call summary JSON |
| GET | `/api/v1/calls` | List calls with filtering and pagination |
| POST | `/api/v1/knowledge/upload` | Upload a document to the knowledge base |
| DELETE | `/api/v1/knowledge/{doc_id}` | Remove a document from the KB |
| POST | `/api/v1/webhooks/register` | Register a webhook URL for callbacks |
| DELETE | `/api/v1/webhooks/{id}` | Remove a webhook registration |
| GET | `/api/v1/admin/flags` | List all feature flags for the tenant |
| PATCH | `/api/v1/admin/flags/{flag}` | Update a feature flag value |

## Architecture

```
Call arrives → STT (Deepgram/Whisper)
            → NLU (intent + entity extraction)
            → RAG (knowledge retrieval from Pinecone)
            → LLM (Claude response generation)
            → TTS (ElevenLabs/Google)
            → Audio response sent back

Post-call   → Summary generation
            → Key point extraction
            → Sentiment analysis
            → Webhook delivery to client
```

## Feature Flags

All features are flag-gated per tenant. See `app/core/flags.py` for the full list of defaults. Flags can be managed via the admin API.

## License

MIT
