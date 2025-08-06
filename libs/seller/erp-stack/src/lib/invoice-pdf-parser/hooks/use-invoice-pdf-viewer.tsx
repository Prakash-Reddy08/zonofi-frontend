import React, { useEffect, useState } from 'react';
import {
  Trigger,
  highlightPlugin,
  HighlightArea,
} from '@react-pdf-viewer/highlight';
import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout';
import { option } from '@zonofi/zo-components';
import {
  getWorkspaceId,
  useAppSelector,
  useGetPdfCoordinatesMutation,
  useLazyGetInvoicePdfTemplateQuery,
} from '@zonofi/seller-rtk-store';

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

const detailsSectionToColorMap: Record<string, string> = {
  'Customer Name': '#B784FF',
  'Invoice Number': '#FFCA5E',
  'Invoice Amount': '#79D4AE',
  'Invoice Date': '#EA8066',
  'Due Date': '#7EC8F1',
};
const detailsSectionToHighlightColorMap: Record<string, string> = {
  'Customer Name': '#B784FF80',
  'Invoice Number': '#FFCA5E80',
  'Invoice Amount': '#2ABB7F40',
  'Invoice Date': '#EA806680',
  'Due Date': '#7EC8F1',
};
export const useInvoicePDFViewer = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getInvoiceTemplateAPI, getInvoiceTemplateAPIResponse] =
    useLazyGetInvoicePdfTemplateQuery();
  const [getCoordinatesAPI, getCoordinatesAPIResponse] =
    useGetPdfCoordinatesMutation();
  const pdfUrl = getInvoiceTemplateAPIResponse?.data?.fileUrl || '';
  const [invoiceDetailsOptions, setInvoiceDetailsOptions] = useState<
    InvoiceDetailsOptions[]
  >([]);
  const [highlightAreas, setHighlightAreas] = useState<ExtendedHighlightArea[]>(
    []
  );
  const [selectedHighlightData, setSelectedHighlightData] = useState<
    Record<string, ExtendedHighlightArea>
  >({});

  const extractTextAndHighlight = async () => {
    const newHighlights: ExtendedHighlightArea[] = [];
    getCoordinatesAPIResponse?.data?.matches?.forEach((data) => {
      newHighlights.push({
        id: `highlight-${data?.page}-${newHighlights.length}`,
        pageIndex: data?.page - 1,
        left: data?.coordinates?.x,
        top: data?.coordinates?.y,
        width: data?.coordinates?.width,
        height: data?.coordinates?.height,
        color:
          detailsSectionToHighlightColorMap[
            getCoordinatesAPIResponse?.originalArgs?.category || ''
          ] || '#b91919',
        category: getCoordinatesAPIResponse?.originalArgs?.category || '',
        text: data?.value || '',
      });
    });
    setHighlightAreas(newHighlights);
  };

  const handleHighlightClick = (
    category: string,
    data: ExtendedHighlightArea
  ) => {
    setSelectedHighlightData((prev) => ({
      ...prev,
      [category]: data,
    }));
    setInvoiceDetailsOptions((prev) => {
      return prev.map((option) => {
        if (option.label === category) {
          return {
            ...option,
            extractedValue: data.text,
          };
        }
        return option;
      });
    });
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
                handleHighlightClick(area.category, area);
              }}
              style={{
                zIndex: 3,
                background: area.color,
                opacity: 0.4,
                position: 'absolute',
                cursor: 'pointer',
                border:
                  selectedHighlightData[area.category]?.id === area.id
                    ? '2px solid #000'
                    : 'none',
                borderRadius: '2px',
                ...props.getCssProperties(area, props.rotation),
              }}
              title={`${area.category}: ${area.text}`}
            />
          ))}
      </>
    ),
  });

  const defaultLayoutPluginInstance = defaultLayoutPlugin();

  const getHighlightsByCategory = (category: string) => {
    return highlightAreas.filter((area) => area.category === category);
  };
  const updateOptionsAndGetCoordinates = (value: string, index: number) => {
    const updatedOptions = [...invoiceDetailsOptions];
    updatedOptions[index].selectedOption = value;
    setInvoiceDetailsOptions(updatedOptions);
    getCoordinatesAPI({
      sellerWorkspaceId: workspaceId,
      body: {
        regex: value,
      },
      category: updatedOptions[index].label,
    });
  };
  useEffect(() => {
    getInvoiceTemplateAPI({
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  useEffect(() => {
    if (
      !getInvoiceTemplateAPIResponse?.isFetching &&
      getInvoiceTemplateAPIResponse?.isSuccess
    ) {
      setInvoiceDetailsOptions(
        Object.entries(
          getInvoiceTemplateAPIResponse?.data?.pdfParsingFields
        ).map(([key, value]) => ({
          label: key,
          color: detailsSectionToColorMap[key] || '#FFCA5E',
          extractedValue: '',
          options: (value || [])?.map((option) => ({
            label: option,
            value: option,
          })),
          required: key !== 'Due Date',
          selectedOption: '',
        }))
      );
    }
  }, [getInvoiceTemplateAPIResponse]);
  useEffect(() => {
    if (
      !getCoordinatesAPIResponse?.isLoading &&
      getCoordinatesAPIResponse?.isSuccess
    ) {
      extractTextAndHighlight();
    }
  }, [getCoordinatesAPIResponse]);
  return {
    pdfUrl,
    defaultLayoutPluginInstance,
    highlightPluginInstance,
    invoiceDetailsOptions,
    setInvoiceDetailsOptions,
    highlightAreas,
    handleHighlightClick,
    getHighlightsByCategory,
    getInvoiceTemplateAPIResponse,
    updateOptionsAndGetCoordinates,
  };
};
