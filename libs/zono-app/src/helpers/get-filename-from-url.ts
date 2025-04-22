export const getFileNameFromUrl = (url: string) => {
  if (!url) return '';
  const parts = url.split('/');
  const lastPart = parts[parts.length - 1];
  return lastPart.split('?')[0];
};
