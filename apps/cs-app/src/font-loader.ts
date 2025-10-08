// Simple font loader utility to preload SF Pro Display fonts
export const loadFonts = async () => {
  console.log('🔤 Starting font preload...');

  const fonts = [
    '/assets/fonts/SF-Pro-Display-Regular-7dc04ac1.otf',
    '/assets/fonts/SF-Pro-Display-Medium-05865eda.otf',
    '/assets/fonts/SF-Pro-Display-Semibold-6c4fa1be.otf',
    '/assets/fonts/SF-Pro-Display-Bold-9661ed5e.otf',
  ];

  const fontPromises = fonts.map(async (fontUrl) => {
    try {
      const response = await fetch(fontUrl);
      if (response.ok) {
        console.log(`✅ Font accessible: ${fontUrl}`);
        return { url: fontUrl, status: 'loaded' };
      } else {
        console.error(`❌ Font failed: ${fontUrl} (${response.status})`);
        return { url: fontUrl, status: 'failed', error: response.status };
      }
    } catch (error) {
      console.error(`❌ Font error: ${fontUrl}`, error);
      return { url: fontUrl, status: 'failed', error };
    }
  });

  try {
    const results = await Promise.allSettled(fontPromises);
    const loadedCount = results.filter(
      (r) => r.status === 'fulfilled' && r.value?.status === 'loaded'
    ).length;
    console.log(
      `🔤 Font preload complete: ${loadedCount}/${fonts.length} fonts accessible`
    );

    return { loadedCount, totalCount: fonts.length };
  } catch (error) {
    console.error('Font loading error:', error);
    return { loadedCount: 0, totalCount: fonts.length };
  }
};
