import { DocumentMimeTypes } from '@zonofi/seller-rtk-store';

export const getFileExtension = (fileType: string) => {
  switch (fileType) {
    case DocumentMimeTypes.CSV:
    case DocumentMimeTypes.CSV2:
      return 'csv';
    case DocumentMimeTypes.JPEG:
      return 'jpeg';
    case DocumentMimeTypes.PDF:
      return 'pdf';
    case DocumentMimeTypes.PNG:
      return 'png';
    case DocumentMimeTypes.TXT:
      return 'txt';
    case DocumentMimeTypes.XLS:
      return 'xls';
    case DocumentMimeTypes.XLSX:
      return 'xlsx';
    default:
      return fileType;
  }
};
