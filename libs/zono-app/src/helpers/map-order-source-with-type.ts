import { OrderSourceFiles } from '@zonofi/seller-rtk-store';
import { MediaReferenceType } from '../types';

export const mapOrderSourceFilesWithMediaType = (
  files: OrderSourceFiles[] = []
) => {
  return files.map((file) => {
    let mediaType = MediaReferenceType.WHATSAPP;

    if (file.url === null) {
      mediaType = MediaReferenceType.WHATSAPP;
    } else {
      const urlParts = file?.url?.split('?')[0].split('.');
      const extension = urlParts?.[urlParts?.length - 1]?.toLowerCase();

      if (extension === 'csv' || extension === 'pdf') {
        mediaType = MediaReferenceType.DOC;
      } else {
        mediaType = MediaReferenceType.IMAGE;
      }
    }

    return {
      ...file,
      id: Math.ceil(Math.random() * 1000),
      mediaType,
    };
  });
};
