export function isMathQuery(input: string): boolean {
  const mathRegex =
    /(\d+|[\+\-\*\/\^\=]|solve|simplify|integrate|differentiate|limit|matrix|probability|sin|cos|tan|log|\\frac|\\int|\\sum)/i;

  return mathRegex.test(input);
}
