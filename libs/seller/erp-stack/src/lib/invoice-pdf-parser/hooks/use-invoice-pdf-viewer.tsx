import {
  Trigger,
  highlightPlugin,
  HighlightArea,
} from '@react-pdf-viewer/highlight';
import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout';
import React, { useEffect, useState } from 'react';
import { getDocument } from 'pdfjs-dist';
import { option } from '@zonofi/zo-components';

export interface InvoiceDetailsOptions {
  label: string;
  options: option[];
  extractedValue: string;
  selectedOption: string;
  color: string;
  required: boolean;
}

// Extended interface for highlights with additional properties
export interface ExtendedHighlightArea extends HighlightArea {
  id: string;
  color: string;
  category: string;
  text: string;
}

const invoiceDetailsDefaultOptions: InvoiceDetailsOptions[] = [
  {
    label: 'Customer Name',
    options: [],
    extractedValue: '',
    selectedOption: '',
    color: '#B784FF',
    required: true,
  },
  {
    label: 'Invoice Number',
    options: [],
    extractedValue: '',
    selectedOption: '',
    color: '#FFCA5E',
    required: true,
  },
  {
    label: 'Invoice Amount',
    options: [],
    extractedValue: '',
    selectedOption: '',
    color: '#79D4AE',
    required: true,
  },
  {
    label: 'Invoice Date',
    options: [],
    extractedValue: '',
    selectedOption: '',
    color: '#EA8066',
    required: true,
  },
  {
    label: 'Due Date',
    options: [],
    extractedValue: '',
    selectedOption: '',
    color: '#7EC8F1',
    required: true,
  },
];

export const useInvoicePDFViewer = () => {
  const pdfUrl =
    'https://zono-digital-qa-media.s3.ap-south-1.amazonaws.com/workspaces/6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf/drive/erp-sync/documents/invoices/pdf-templates/5_2025-04-08.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=AKIA4CMSZ232BKTHJVWW%2F20250804%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Date=20250804T045818Z&X-Amz-Expires=36000&X-Amz-Signature=1fe36b5f97a15f44e3c3241f4ccd4dd8a23f0ae811031f030e5dea0a12479172&X-Amz-SignedHeaders=host&response-content-disposition=inline&response-content-type=application%2Fpdf&x-amz-checksum-mode=ENABLED&x-id=GetObject';

  const [invoiceDetailsOptions, setInvoiceDetailsOptions] = useState<
    InvoiceDetailsOptions[]
  >(invoiceDetailsDefaultOptions);
  const [highlightAreas, setHighlightAreas] = useState<ExtendedHighlightArea[]>(
    []
  );
  const [selectedHighlightId, setSelectedHighlightId] = useState<string | null>(
    null
  );

  // Define different patterns and their corresponding categories
  const patterns = [
    {
      regex:
        /\b\d{1,2}[-\/](Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*[-\/]\d{2,4}\b/gi,
      category: 'Invoice Date',
      color: '#EA8066',
      text: 'HHD-798',
    },
    {
      regex:
        /\$\d+(?:,\d{3})*(?:\.\d{2})?|\d+(?:,\d{3})*(?:\.\d{2})?\s*(?:USD|CAD|EUR)/gi,
      category: 'Invoice Amount',
      color: '#79D4AE',
      text: 'Mode/Terms of Payment',
    },
    {
      regex: /INV-\d+|Invoice\s*#?\s*\d+/gi,
      category: 'Invoice Number',
      color: '#FFCA5E',
      text: '8-Apr-25',
    },
    // Add more patterns as needed
  ];

  // Function to extract text and apply multiple regex searches
  const extractTextAndHighlight = async () => {
    const loadingTask = getDocument(pdfUrl);
    const pdf = await loadingTask.promise;
    const newHighlights: ExtendedHighlightArea[] = [];

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: 1.0 });
      const textContent = await page.getTextContent();

      textContent.items.forEach((item: any) => {
        const str = item.str;

        // Apply each pattern
        patterns.forEach((pattern) => {
          let match;
          // pattern.regex.lastIndex = 0; // Reset regex state

          while ((match = pattern.regex.exec(str)) !== null) {
            const matchText = match[0];
            const matchStart = match.index;
            const matchEnd = matchStart + matchText.length;

            // Calculate approximate character width
            const charWidth = item.width / str.length;

            // Calculate position and dimensions for the matched text only
            const transform = item.transform;
            const x = transform[4] + matchStart * charWidth;
            const y = transform[5];
            const matchWidth = matchText.length * charWidth;
            const height = item.height;

            newHighlights.push({
              id: `highlight-${i}-${newHighlights.length}`,
              pageIndex: i - 1,
              left: (x / viewport.width) * 100,
              top: ((viewport.height - y - height) / viewport.height) * 100,
              width: (matchWidth / viewport.width) * 100,
              height: (height / viewport.height) * 100,
              color: pattern.color,
              category: pattern.category,
              text: matchText,
            });
          }
        });
      });
    }
    setHighlightAreas(newHighlights);
  };

  useEffect(() => {
    extractTextAndHighlight();
  }, []);

  // Handle highlight click
  const handleHighlightClick = (highlightId: string) => {
    setSelectedHighlightId(
      selectedHighlightId === highlightId ? null : highlightId
    );
  };

  const highlightPluginInstance = highlightPlugin({
    trigger: Trigger.None,
    renderHighlights: (props) => (
      <>
        {highlightAreas
          .filter((area) => area.pageIndex === props.pageIndex)
          .map((area) => (
            <div
              key={area.id}
              onClick={() => {
                console.log('clicked');
                handleHighlightClick(area.id);
              }}
              style={{
                zIndex: 3,
                background: area.color,
                opacity: 0.4,
                position: 'absolute',
                cursor: 'pointer',
                border:
                  selectedHighlightId === area.id ? '2px solid #000' : 'none',
                borderRadius: '2px',
                transition: 'border 0.2s ease',
                ...props.getCssProperties(area, props.rotation),
              }}
              title={`${area.category}: ${area.text}`}
            />
          ))}
      </>
    ),
  });

  const defaultLayoutPluginInstance = defaultLayoutPlugin();

  // Function to get highlights by category
  const getHighlightsByCategory = (category: string) => {
    return highlightAreas.filter((area) => area.category === category);
  };

  // Function to select a highlight programmatically
  const selectHighlight = (highlightId: string) => {
    setSelectedHighlightId(highlightId);
  };

  return {
    pdfUrl,
    defaultLayoutPluginInstance,
    highlightPluginInstance,
    invoiceDetailsOptions,
    setInvoiceDetailsOptions,
    highlightAreas,
    selectedHighlightId,
    handleHighlightClick,
    getHighlightsByCategory,
    selectHighlight,
  };
};
