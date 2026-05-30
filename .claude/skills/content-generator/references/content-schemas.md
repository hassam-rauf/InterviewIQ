# Content JSON Schemas

## concepts.json

```json
{
  "domain": "javascript",
  "version": "1.0",
  "concepts": [
    {
      "id": "js-closures",
      "title": "Closures",
      "difficulty": "medium",
      "summary": "A closure is a function that retains access to its lexical scope even when executed outside that scope.",
      "explanation": "Full detailed explanation here...",
      "key_points": [
        "Functions remember their creation scope",
        "Used for data privacy and encapsulation",
        "Common in callbacks and event handlers"
      ],
      "code_example": "function outer() {\n  let count = 0;\n  return function inner() {\n    return ++count;\n  };\n}\nconst counter = outer();\ncounter(); // 1\ncounter(); // 2",
      "interview_relevance": "Top-5 JavaScript interview question. Tests understanding of scope and memory.",
      "related_concepts": ["js-scope", "js-hoisting", "js-iife"],
      "tags": ["scope", "functions", "memory"]
    }
  ]
}
```

## questions.json

```json
{
  "domain": "javascript",
  "version": "1.0",
  "questions": [
    {
      "id": "js-q001",
      "text": "What will the following code output?\n\nconst a = [1, 2, 3];\nconst b = a;\nb.push(4);\nconsole.log(a.length);",
      "difficulty": "easy",
      "type": "mcq",
      "options": {
        "A": "3",
        "B": "4",
        "C": "undefined",
        "D": "Error"
      },
      "correct_answer": "B",
      "explanation": "Arrays are reference types in JavaScript. Both 'a' and 'b' point to the same array in memory, so pushing to 'b' also affects 'a'.",
      "concept_id": "js-references",
      "interview_tip": "This tests understanding of reference vs value types — a very common JavaScript interview question.",
      "tags": ["arrays", "references", "fundamentals"]
    }
  ]
}
```

## tips.json

```json
{
  "domain": "javascript",
  "version": "1.0",
  "tips": [
    {
      "id": "js-tip001",
      "title": "Always Clarify Before Coding",
      "difficulty": "easy",
      "content": "Before writing any code in a technical interview, spend 2-3 minutes asking clarifying questions. This shows the interviewer you think before acting.",
      "example": "Interviewer: 'Reverse a linked list.' You: 'Should I handle the case where the list is empty? Should I reverse in-place or create a new list? Is this singly or doubly linked?'",
      "category": "general",
      "tags": ["communication", "problem-solving"]
    }
  ]
}
```

## company-profiles/{company}.json

```json
{
  "company": "google",
  "display_name": "Google",
  "interview_style": "methodical",
  "description": "Google interviews focus on deep CS fundamentals, algorithm optimization, and scalability thinking.",
  "rounds": [
    {
      "name": "Phone Screen",
      "duration_minutes": 45,
      "focus": ["coding", "algorithms"],
      "description": "One medium-hard coding problem with follow-up optimization questions."
    },
    {
      "name": "Onsite - Coding",
      "duration_minutes": 45,
      "focus": ["algorithms", "data-structures"],
      "description": "Two coding problems, emphasis on optimal solutions."
    },
    {
      "name": "Onsite - System Design",
      "duration_minutes": 45,
      "focus": ["system-design", "scalability"],
      "description": "Design a large-scale system. Focus on trade-offs."
    },
    {
      "name": "Onsite - Behavioral",
      "duration_minutes": 45,
      "focus": ["behavioral", "googleyness"],
      "description": "Culture fit and leadership questions."
    }
  ],
  "key_traits": ["analytical-thinking", "coding-fluency", "scalability", "collaboration"],
  "tips": [
    "Always discuss time and space complexity",
    "Start with brute force, then optimize",
    "Think out loud — Googlers value the process"
  ]
}
```

## curriculum.json (metadata)

```json
{
  "version": "1.0",
  "domains": [
    {
      "id": "html",
      "name": "HTML",
      "order": 1,
      "prerequisites": [],
      "description": "HTML fundamentals for web interviews",
      "free_tier": true
    },
    {
      "id": "css",
      "name": "CSS",
      "order": 2,
      "prerequisites": ["html"],
      "description": "CSS layouts, animations, and responsive design",
      "free_tier": true
    },
    {
      "id": "javascript",
      "name": "JavaScript",
      "order": 3,
      "prerequisites": ["html", "css"],
      "description": "Core JavaScript concepts for technical interviews",
      "free_tier": true
    },
    {
      "id": "react",
      "name": "React",
      "order": 4,
      "prerequisites": ["javascript"],
      "description": "React fundamentals and advanced patterns",
      "free_tier": false
    },
    {
      "id": "typescript",
      "name": "TypeScript",
      "order": 5,
      "prerequisites": ["javascript"],
      "description": "TypeScript type system and advanced types",
      "free_tier": false
    },
    {
      "id": "system-design",
      "name": "System Design",
      "order": 6,
      "prerequisites": ["javascript"],
      "description": "System design fundamentals for interviews",
      "free_tier": false
    },
    {
      "id": "behavioral",
      "name": "Behavioral",
      "order": 7,
      "prerequisites": [],
      "description": "Behavioral interview preparation with STAR method",
      "free_tier": false
    }
  ],
  "free_domains": ["html", "css", "javascript"],
  "premium_domains": ["react", "typescript", "system-design", "behavioral"]
}
```
