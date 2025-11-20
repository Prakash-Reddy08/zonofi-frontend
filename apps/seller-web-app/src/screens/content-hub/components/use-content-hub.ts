import React from 'react';
import { SHARED_SVGS } from '@zonofi/shared';

export const useContentHub = () => {
  const dummyArrayList = [
    {
      icon: SHARED_SVGS.BookTextIcon,
      title: 'ZoAI Knowledge',
      total: 20,
      list: [
        { icon: SHARED_SVGS.PdfIcon, title: 'about company.pdf' },
        {
          icon: SHARED_SVGS.PdfIcon,
          title: 'Product catagloue with image 2025.pdf',
        },
        { icon: SHARED_SVGS.PdfIcon, title: 'isntruction to the doc.pdf' },
      ],
    },
    {
      icon: SHARED_SVGS.LayoutTemplateIcon,
      title: 'PDF Templates',
      total: 5,
      list: [
        { icon: SHARED_SVGS.PdfIcon, title: 'dispatch_note_pdf.html' },
        { icon: SHARED_SVGS.PdfIcon, title: 'invoice_generate_pdf.html' },
        { icon: SHARED_SVGS.PdfIcon, title: 'credit_note_pdf.html' },
      ],
    },
    {
      icon: SHARED_SVGS.PackageSearchIcon,
      title: 'PDF Templates',
      total: 5,
      list: [
        { icon: SHARED_SVGS.PdfIcon, title: 'dispatch_note_pdf.html' },
        { icon: SHARED_SVGS.PdfIcon, title: 'invoice_generate_pdf.html' },
        { icon: SHARED_SVGS.PdfIcon, title: 'credit_note_pdf.html' },
      ],
    },
  ];
  return {
    dummyArrayList,
  };
};
