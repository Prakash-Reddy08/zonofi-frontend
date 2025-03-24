export const getMediaType = (uri: string) => {
  const mimeType = uri?.match(/^data:(.+?);/)?.[1];
  if (mimeType?.startsWith('image/')) return 'image';
  if (mimeType?.startsWith('video/')) return 'video';
  return 'document';
};
