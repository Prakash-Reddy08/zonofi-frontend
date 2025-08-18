export const handleDownload = async (
  blobObj: Blob,
  title?: string,
  execs?: (() => void)[],
) => {
  try {
    const blob = blobObj;
    const file = new File([blob], 'product_cataloge.pdf', {
      type: 'application/pdf',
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
