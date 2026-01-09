import { LLMAdapter } from "../adapter/LLMAdapter";
import { OpenAIMathAdapter } from "../adapter/OpenAIMathAdapter";

const llm: LLMAdapter = new OpenAIMathAdapter();

export async function solveMathText(query: string) {
  const answer = await llm.solveMathText(query);
  return normalizeResponse(answer);
}

export async function solveMathImage(
  imageBase64: string,
  prompt?: string
) {
  const answer = await llm.solveMathImage(imageBase64, prompt);
  return normalizeResponse(answer);
}

function normalizeResponse(answer: string) {
  return {
    raw: answer,
    latex: answer,
    finalAnswer: extractFinalAnswer(answer),
  };
}

function extractFinalAnswer(text: string): string {
  const matches =
    text.match(/x\s*=\s*[-]?\d+(\.\d+)?/g) ||
    text.match(/[a-zA-Z]\s*=\s*[-]?\d+(\.\d+)?/g);

  return matches ? matches.join(", ") : "";
}
