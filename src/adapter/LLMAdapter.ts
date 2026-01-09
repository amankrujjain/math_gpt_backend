export interface LLMAdapter {
  solveMathText(prompt: string): Promise<string>;
  solveMathImage(imageBase64: string, prompt?: string): Promise<string>;
}
