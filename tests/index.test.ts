import { cleanPrompt } from '../src/index.js';

describe('cleanPrompt', () => {
  it('should reduce excessive spaces and tabs to a single space', () => {
    const input = "Summarize    this \t\t text.";
    expect(cleanPrompt(input)).toBe("Summarize this text.");
  });

  it('should trim leading and trailing whitespace', () => {
    const input = "   Hello World   ";
    expect(cleanPrompt(input)).toBe("Hello World");
  });
});