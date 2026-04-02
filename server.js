import express from "express";
import cors from "cors";
import OpenAI from "openai";

import dotenv from "dotenv";
dotenv.config();

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(".")); // index.html 같은 정적 파일 제공

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/api/analyze-diary", async (req, res) => {
  try {
    const { title, weather, content } = req.body || {};

    if (!title || !weather || !content) {
      return res.status(400).json({
        error: "title, weather, content가 모두 필요합니다.",
      });
    }

    const prompt = `
너는 따뜻하고 섬세한 감정 분석 도우미야.
아래 일기를 읽고 반드시 JSON만 반환해.

일기 제목: ${title}
날씨: ${weather}
일기 내용:
${content}

반환 형식:
{
  "summary": "일기 내용을 2~3문장으로 자연스럽게 요약",
  "emotion": "대표 감정 한 문장",
  "tags": ["감정태그1", "감정태그2", "감정태그3"],
  "feedback": "사용자에게 전하는 따뜻한 한줄 피드백"
}
`;

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: prompt,
    });

    const text = response.output_text?.trim();

    if (!text) {
      return res.status(500).json({
        error: "모델 응답이 비어 있어요.",
      });
    }

    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      return res.status(500).json({
        error: "모델 응답을 JSON으로 해석하지 못했어요.",
        raw: text,
      });
    }

    res.json({
      summary: parsed.summary ?? "요약 결과가 없어요.",
      emotion: parsed.emotion ?? "감정 분석 결과가 없어요.",
      tags: Array.isArray(parsed.tags) ? parsed.tags : ["감정", "분석", "기록"],
      feedback: parsed.feedback ?? "오늘의 마음을 천천히 돌봐주세요.",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "OpenAI API 호출 중 오류가 발생했어요.",
    });
  }
});

app.listen(port, () => {
  console.log(`Server running: http://localhost:${port}`);
});