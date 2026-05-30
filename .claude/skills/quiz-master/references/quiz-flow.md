# Quiz Flow Patterns

## Quiz Modes

| Mode | Questions | Duration | Best For |
|------|-----------|----------|----------|
| Quick | 5 | ~3 min | Daily practice, warm-up |
| Standard | 10 | ~7 min | Regular study session |
| Deep Dive | 20 | ~15 min | Comprehensive review |

## Edge Cases

### User wants to skip a question
- Allow skip, mark as unanswered
- Include in final summary as "skipped"
- Say: "No problem! Let's move on. You can revisit this topic later."

### User gives answer not matching options
- Gently redirect: "Pick one of the options (A, B, C, or D)"
- If they explain reasoning, acknowledge it then ask for letter choice

### User asks for explanation mid-quiz
- Provide brief explanation without revealing answer
- Offer: "Want the full explanation, or try answering first?"

### User wants to quit mid-quiz
- Save progress for completed questions
- Show partial score
- Say: "Great effort! You completed X/Y questions. Come back anytime to continue."

### Perfect score
- Extra celebration: "Flawless! You're interview-ready for [domain]!"
- Suggest harder domain or mock interview

### Low score (< 40%)
- Extra encouragement: "This is exactly why we practice! Every expert was once a beginner."
- Suggest reviewing concepts before retrying
- Never show disappointment

## Question Difficulty Mapping

| Difficulty | Question Type | Interview Level |
|------------|--------------|-----------------|
| Easy | Definition, basic syntax | Phone screen |
| Medium | Application, trade-offs | Technical round 1 |
| Hard | Edge cases, internals, optimization | Senior-level rounds |
