"""Settings. The LLM summarizer is pluggable so the repo runs even with no
API key — search works fully offline; summarization degrades to an
extractive fallback if no key is set."""
from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    embedding_model: str = "sentence-transformers/all-MiniLM-L6-v2"
    index_path: str = "data/index.faiss"
    meta_path: str = "data/meta.json"
    top_k: int = 40

    # Optional: set to enable LLM summaries. If empty -> extractive fallback.
    anthropic_api_key: str = ""
    llm_model: str = "claude-sonnet-4-6"


@lru_cache
def get_settings() -> Settings:
    return Settings()