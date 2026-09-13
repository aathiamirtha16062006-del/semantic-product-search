"""Summarize a product's customer reviews into a short pros/cons blurb.

Two paths:
- If an Anthropic API key is set, call the model for a real summary.
- Otherwise, fall back to a simple extractive summary (longest few reviews).

This "graceful degradation" is a deliberate engineering choice: the repo
must run for anyone who clones it, key or no key. Explain that in the README.
"""
from app.config import get_settings

_PROMPT = """You are summarizing customer reviews for an e-commerce product.
Given the reviews below, write 2 short sentences: one on what customers like,
one on common complaints. Be specific and neutral. Do not invent details.

Reviews:
{reviews}
"""


def summarize_reviews(reviews: list[str]) -> str:
    if not reviews:
        return "No reviews yet."

    settings = get_settings()
    if settings.anthropic_api_key:
        return _llm_summary(reviews, settings)
    return _extractive_fallback(reviews)


def _extractive_fallback(reviews: list[str]) -> str:
    # Naive but honest: surface the two longest reviews as representative.
    ranked = sorted(reviews, key=len, reverse=True)
    return " ".join(ranked[:2])[:400]


def _llm_summary(reviews: list[str], settings) -> str:
    # TODO (Claude Code): wire up the real client call.
    #   from anthropic import Anthropic
    #   client = Anthropic(api_key=settings.anthropic_api_key)
    #   msg = client.messages.create(
    #       model=settings.llm_model, max_tokens=200,
    #       messages=[{"role": "user",
    #                  "content": _PROMPT.format(reviews="\n".join(reviews))}])
    #   return msg.content[0].text
    # Handle rate limits / API errors by falling back to extractive.
    raise NotImplementedError("Implement the Anthropic call — see comments above.")
