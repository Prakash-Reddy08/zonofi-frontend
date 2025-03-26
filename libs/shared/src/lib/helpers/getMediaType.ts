export const getMediaType = (uri: string | null | undefined) => {
  // Early return if uri is null or undefined
  if (!uri) return 'document';

  // Ensure uri is a string before calling match
  const mimeType =
    typeof uri === 'string' ? uri.match(/^data:(.+?);/)?.[1] : null;

  // Check mime type safely
  if (mimeType && typeof mimeType === 'string') {
    if (mimeType.startsWith('image/')) return 'image';
    if (mimeType.startsWith('video/')) return 'video';
  }

  return 'document';
};

export const getMediaTypeFromUrl = (
  url: string
): 'image' | 'video' | 'document' => {
  try {
    const extension = new URL(url).pathname.split('.').pop()?.toLowerCase();

    if (!extension) return 'document'; // Default to 'document' if no extension is found

    const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg'];
    const videoExtensions = ['mp4', 'webm', 'ogg', 'mov', 'avi', 'flv', 'mkv'];

    if (imageExtensions.includes(extension)) return 'image';
    if (videoExtensions.includes(extension)) return 'video';

    return 'document'; // Default case for other file types
  } catch (error) {
    console.error('Invalid URL:', error);
    return 'document';
  }
};

export const getFileType = (url: string) => {
  try {
    const pathname = new URL(url).pathname; // Extract the path from the URL
    const extension = pathname.split('.').pop(); // Get the file extension
    return extension?.includes('/') ? null : extension; // Ensure it's a valid extension
  } catch (error) {
    console.error('Invalid URL:', error);
    return null;
  }
};

export const getFileInfo = (url: string) => {
  try {
    const pathname = new URL(url).pathname; // Extract the path from the URL
    const filename = pathname.split('/').pop(); // Get the file name with extension
    const extension = filename?.includes('.')
      ? filename?.split('.').pop()
      : null; // Extract extension

    return { filename, extension };
  } catch (error) {
    console.error('Invalid URL:', error);
    return { filename: null, extension: null };
  }
};
