export const createBlobObj = async (pdfApiUrl: string) => {
  try {
    const response = await fetch(pdfApiUrl);
    const blob = await response.blob();
    console.log('createBlobObj : blob created', blob);
    return blob;
  } catch (error) {
    console.error('Error creating blob object:', error);
  }
};

export const handleShare = async (
  blobObj: Blob,
  title?: string,
  execs?: (() => void)[]
) => {
  try {
    console.log('blobObj : ', blobObj);
    const blob = blobObj;
    const file = new File([blob], 'product_cataloge.pdf', {
      type: 'application/pdf',
    });
    console.log('response file', file);
    // Check file sharing support
    let canShareFiles = false;
    if (navigator.canShare) {
      try {
        canShareFiles = navigator.canShare({ files: [file] });
      } catch (e) {
        console.log('canShare check failed:', e);
      }
    }
    if (canShareFiles) {
      // Share the actual file
      await navigator.share({
        title: title
          ? title
          : `${file}_${Math.random() * (99999 - 10000) + 100000}`,
        files: [file],
      });
    } else {
      alert(`cannot share file: ${file}`);
    }
    execs && execs.length && execs?.forEach((exec) => exec());
  } catch (e) {
    console.error('error getting response : ', e);
  }
};
