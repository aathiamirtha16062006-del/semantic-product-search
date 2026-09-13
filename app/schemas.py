from pydantic import BaseModel


class SearchResult(BaseModel):
    id: str
    title: str
    category: str
    score: float


class SearchResponse(BaseModel):
    query: str
    results: list[SearchResult]


class SummaryResponse(BaseModel):
    product_id: str
    summary: str
