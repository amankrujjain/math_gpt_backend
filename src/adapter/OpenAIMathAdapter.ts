import OpenAI from "openai";
import { LLMAdapter } from "./LLMAdapter";
import { MATH_SYSTEM_PROMPT } from "../prompts/mathSystem.prompt";

export class OpenAIMathAdapter implements LLMAdapter {
  private client: OpenAI;

  constructor() {
    this.client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  async solveMathText(prompt: string): Promise<string> {
    const response = await this.client.responses.create({
      model: "gpt-4o",
      input: [
        { role: "system", content: MATH_SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      temperature: 0.2,
      max_output_tokens: 750,
    });

    return response.output_text;
  }

  async solveMathImage(imageBase64: string, prompt?: string): Promise<string> {
    const response = await this.client.responses.create({
      model: "gpt-4o",
      input: [
        {
          role: "system",
          content: MATH_SYSTEM_PROMPT,
        },
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text:
                prompt ||
                "Solve the mathematical problem shown in the image step by step.",
            },
            {
              type: "input_image",
              image_url: `data:image/png;base64,${imageBase64}`,
              detail: "auto"
            },
          ],
        },
      ],
      temperature: 0.2,
      max_output_tokens: 850,
    });

    return response.output_text;
  }
}
