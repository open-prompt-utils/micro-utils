export const cleanPrompt = (text: string): string => {
  return text.replace(/[ \t]+/g, ' ').trim();
};