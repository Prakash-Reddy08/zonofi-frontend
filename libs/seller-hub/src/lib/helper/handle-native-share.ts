export const handleShare = async (
  url: string,
  title?: string,
  execs?: Function[]
) => {
  try {
    const redirectResponse = await fetch(url);
    console.log('response', redirectResponse);
    // const response = await fetch(redirectResponse?.url);
    // console.log('response', response);
    const blob = await redirectResponse?.blob();
    console.log('response blob', blob);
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
