export function highlight(input: string, wordToHighlight: string): string {
  // Escape special characters for use in a regex
  const escapedWord = wordToHighlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(escapedWord, 'gi');
  return input?.replace(regex, (match) => `<strong>${match}</strong>`);
}
