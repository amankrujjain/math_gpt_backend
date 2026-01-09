export function isLikelyMathImage(prompt?: string): boolean {
  if (!prompt) return true;

  const mathHints =
    /(solve|equation|integral|limit|matrix|probability|geometry|derivative)/i;

  return mathHints.test(prompt);
}
