def grade_mcq(selected_answer: int, correct_answer: int) -> dict:
    correct = selected_answer == correct_answer
    return {
        "score": 100 if correct else 0,
        "correct": correct,
        "score_source": "backend",
    }
