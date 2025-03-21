import { DocumentMimeTypes } from '@zonofi/seller-rtk-store';

export const getMimeTypeFromExt = (ext: string) => {
  switch (ext) {
    case 'csv':
      return DocumentMimeTypes.CSV;
    case 'jpeg':
      return DocumentMimeTypes.JPEG;
    case 'pdf':
      return DocumentMimeTypes.PDF;
    case 'png':
      return DocumentMimeTypes.PNG;
    case 'txt':
      return DocumentMimeTypes.TXT;

    case 'xls':
      return DocumentMimeTypes.XLS;

    case 'xlsx':
      return DocumentMimeTypes.XLSX;
    default:
      return ext;
  }
};
