export function parseTemplate(templateName: string): string {
  return templateName
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
