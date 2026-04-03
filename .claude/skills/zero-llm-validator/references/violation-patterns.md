# LLM Violation Patterns — Complete Reference

## Python Import Patterns

### Direct SDK Imports (CRITICAL)
```
import openai
from openai import OpenAI, AsyncOpenAI, ChatCompletion
import anthropic
from anthropic import Anthropic, AsyncAnthropic
import google.generativeai
from google.generativeai import GenerativeModel
import cohere
from cohere import Client
import together
from together import Together
```

### Framework Imports (CRITICAL)
```
from langchain import *
from langchain_core import *
from langchain_openai import *
from langchain_anthropic import *
from llama_index import *
from llama_index.core import *
from haystack import *
from crewai import *
from autogen import *
```

### Model Loading Imports (CRITICAL)
```
from transformers import AutoModelForCausalLM, pipeline
from vllm import LLM
import ctransformers
```

## API Call Patterns

### OpenAI
```python
client.chat.completions.create(
client.completions.create(
openai.ChatCompletion.create(
openai.Completion.create(
client.embeddings.create(  # Also counts as LLM usage
```

### Anthropic
```python
client.messages.create(
client.completions.create(
anthropic.Anthropic().messages.create(
```

### Generic Patterns
```python
model.generate(
model.predict(
llm.invoke(
llm.call(
chain.run(
chain.invoke(
agent.run(
agent.invoke(
pipeline(  # from transformers
```

## String Patterns (Suspicious)

### Prompt Templates
```python
system_prompt = "..."
system_message = "..."
"role": "system"
"role": "assistant"
"You are a helpful"
"You are an AI"
f"...{user_input}...respond..."
```

### Model References
```python
"model": "gpt-4"
"model": "gpt-3.5"
"model": "claude"
"model": "gemini"
model_name = "..."
```

## Environment Variables (Suspicious)
```
OPENAI_API_KEY
ANTHROPIC_API_KEY
GOOGLE_API_KEY
COHERE_API_KEY
TOGETHER_API_KEY
```

## Dependency File Patterns

### requirements.txt / pyproject.toml
```
openai>=
anthropic>=
langchain
langchain-core
langchain-openai
langchain-anthropic
llama-index
cohere
together
google-generativeai
transformers  # if used for inference
```

## Grep Commands for Scanning

```bash
# Import scan
grep -rn "import openai\|import anthropic\|from openai\|from anthropic\|from langchain\|from llama_index" backend/

# API call scan
grep -rn "completions.create\|messages.create\|model.generate\|llm.invoke\|chain.run\|agent.run" backend/

# Prompt scan
grep -rn "system_prompt\|system_message\|\"role\": \"system\"\|You are a" backend/

# Dependency scan
grep -n "openai\|anthropic\|langchain\|llama-index\|cohere\|together" backend/requirements.txt
```
