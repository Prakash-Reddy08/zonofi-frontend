export const createBlobObj = async (pdfApiUrl: string) => {
  try {
    const response = await fetch(pdfApiUrl);
    const blob = await response.blob();
    return blob;
  } catch (error) {
    console.error('Error creating blob object:', error);
    return;
  }
};

export const handleShare = async (
  blobObj: Blob,
  title?: string,
  execs?: (() => void)[]
) => {
  try {
    const blob = blobObj;

    let fileExtension = 'pdf';
    let mimeType = 'application/pdf';

    if (
      blob.type === 'application/zip' ||
      blob.type === 'application/x-zip-compressed'
    ) {
      fileExtension = 'zip';
      mimeType = blob.type;
    } else if (blob.type.startsWith('application/pdf')) {
      fileExtension = 'pdf';
      mimeType = 'application/pdf';
    } else if (blob.type) {
      const typeMatch = blob.type.match(/\/(\w+)$/);
      if (typeMatch) {
        fileExtension = typeMatch[1];
      }
      mimeType = blob.type;
    }

    const baseName = title || 'shared_file';
    const safeBaseName = baseName
      .replace(/[^\w\s.-]/gi, '_')
      .replace(/\s+/g, '_');
    let fileName = `${safeBaseName}.${fileExtension}`;
    if (fileName.split('.')?.length > 2) {
      fileName = safeBaseName;
    }

    const file = new File([blob], fileName, {
      type: mimeType,
    });

    let canShareFiles = false;
    if (navigator.canShare) {
      try {
        canShareFiles = navigator.canShare({ files: [file] });
      } catch (e) {
        console.log('canShare check failed:', e);
      }
    }
    if (canShareFiles) {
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

export const handleShareV2 = (file: File, onSuccess?: () => void) => {
  if (!file) return;

  if (!navigator.share || !navigator.canShare?.({ files: [file] })) {
    console.error('Cannot share file:', file);
    return;
  }
  navigator
    .share({
      files: [file],
      title: file.name,
    })
    .then(() => {
      console.log('Share successful');
      onSuccess?.();
    })
    .catch((e) => {
      if (e.name === 'AbortError') {
        console.log('Share cancelled by user');
        return;
      }

      console.error('Share failed:', e);
    });
};

export const handleDownload = async (
  blobObj: Blob,
  title?: string,
  execs?: (() => void)[]
) => {
  try {
    const blob = blobObj;
    const fileType = blob.type;
    const file = new File([blob], title ?? 'product_cataloge.pdf', {
      type: fileType ?? 'application/pdf',
    });
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = title
      ? title
      : `${file}_${Math.random() * (99999 - 10000) + 100000}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    execs && execs.length && execs?.forEach((exec) => exec());
  } catch (e) {
    console.error('error getting response : ', e);
  }
};

export const handleTextShare = (
  data: Record<string, unknown> | string,
  options?: {
    title?: string;
    onSuccess?: () => void;
  }
) => {
  if (!navigator.share) {
    console.error('Web Share API not supported');
    return;
  }

  const text = typeof data === 'string' ? data : JSON.stringify(data);
  if (!text) return;

  navigator
    .share({
      title: options?.title ?? 'Shared Data',
      text,
    })
    .then(() => {
      options?.onSuccess?.();
    })
    .catch((e) => {
      if (e.name === 'AbortError') {
        console.log('Share cancelled by user');
        return;
      }
      console.error('Share failed:', e);
    });
};
