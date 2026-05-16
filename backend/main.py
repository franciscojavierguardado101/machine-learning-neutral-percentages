from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from langchain_openai import ChatOpenAI
import json
import os

load_dotenv()

app = FastAPI(title="Sentiment Analysis API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class SentimentRequest(BaseModel):
    text: str


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/sentiment")
async def analyze_sentiment(request: SentimentRequest):
    text = request.text.strip()
    if not text:
        raise HTTPException(400, "Text cannot be empty")
    if len(text) > 2000:
        raise HTTPException(400, "Text must be under 2000 characters")

    llm = ChatOpenAI(model="gpt-4o-mini", temperature=0)

    prompt = f"""You are a sentiment analysis classifier. Analyze the sentiment of the text below and respond with ONLY valid JSON — no markdown, no explanation, just the JSON object.

Format:
{{
  "label": "POSITIVE" | "NEGATIVE" | "NEUTRAL",
  "confidence": <integer 0-100>,
  "scores": {{
    "positive": <integer 0-100>,
    "negative": <integer 0-100>,
    "neutral": <integer 0-100>
  }},
  "reasoning": "<one concise sentence explaining the classification>"
}}

Rules:
- scores must add up to 100
- confidence = the score of the winning label
- be objective and accurate

Text to analyze:
\"\"\"{text}\"\"\""""

    try:
        response = await llm.ainvoke(prompt)
        raw = response.content.strip()

        if raw.startswith("```"):
            raw = raw.split("```")[1]
            if raw.startswith("json"):
                raw = raw[4:]

        result = json.loads(raw.strip())
        result["model"] = "gpt-4o-mini"
        result["char_count"] = len(text)
        return result

    except json.JSONDecodeError:
        raise HTTPException(500, "Model returned an unexpected response format")
    except Exception as e:
        raise HTTPException(500, str(e))
