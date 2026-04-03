from fastapi import APIRouter, status

router = APIRouter(prefix="/premium", tags=["Premium"])


@router.post("/evaluate-answer", status_code=status.HTTP_501_NOT_IMPLEMENTED)
async def evaluate_answer():
    return {"detail": "Coming in Phase 2 — LLM-graded assessments"}


@router.get("/learning-path/{user_id}", status_code=status.HTTP_501_NOT_IMPLEMENTED)
async def get_learning_path(user_id: int):
    return {"detail": "Coming in Phase 2 — Adaptive learning path"}
