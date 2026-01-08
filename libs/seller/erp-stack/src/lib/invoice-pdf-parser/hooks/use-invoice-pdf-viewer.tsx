import React, { useEffect, useMemo, useState } from 'react';
import {
  Trigger,
  highlightPlugin,
  HighlightArea,
} from '@react-pdf-viewer/highlight';
import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout';
import { option } from '@zonofi/zo-components';
import {
  Coordinates,
  Percentages,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useGetPdfCoordinatesMutation,
  useLazyGetPdfTemplateQuery,
  useUpdatePdfTemplateMappingMutation,
  useUploadPdfTemplateMutation,
} from '@zonofi/seller-rtk-store';
import { getDocumentAsync } from '@zonofi/shared';
import { zoomPlugin } from '@react-pdf-viewer/zoom';
import { pageNavigationPlugin } from '@react-pdf-viewer/page-navigation';
import { rotatePlugin } from '@react-pdf-viewer/rotate';
import { useSearchParams } from 'react-router-dom';
import { camelCase, capitalize, startCase } from 'lodash';

export interface PdfDetailsOptions {
  label: string;
  options: option[];
  extractedValue: string;
  selectedOption: string;
  color: string;
  required: boolean;
  error?: boolean;
}

export interface ExtendedHighlightArea extends HighlightArea {
  id: string;
  color: string;
  category: string;
  text: string;
  coordinates: Coordinates;
  percentages: Percentages;
  regex: string;
}

const detailsSectionToColorMap: Record<string, string> = {
  'Customer Name': '#B784FF',
  'Invoice Number': '#FFCA5E',
  'Invoice Amount': '#79D4AE',
  'Invoice Date': '#EA8066',
  'Due Date': '#7EC8F1',
  'Dispatch Doc Number': '#eca265',
  'Dispatch Date': '#7EC8F1',
  'Vehicle Number': '#93f080',
  'Transporter Name': '#bd84df',
  'Invoice Reference Number': '#7EC8F1',
  'Customer Firm Name': '#B784FF',
  'Transaction Date': '#EA8066',
  'Transaction Amount': '#FFCA5E',
  'Doc Number': '#eca265',
};
const detailsSectionToHighlightColorMap: Record<string, string> = {
  'Customer Name': '#B784FF80',
  'Invoice Number': '#FFCA5E80',
  'Invoice Amount': '#2ABB7F40',
  'Invoice Date': '#EA806680',
  'Due Date': '#7EC8F180',
  'Dispatch Doc Number': '#eca26580',
  'Dispatch Date': '#7EC8F180',
  'Vehicle Number': '#93f08080',
  'Transporter Name': '#bd84df80',
  'Invoice Reference Number': '#7EC8F180',
  'Customer Firm Name': '#B784FF80',
  'Transaction Date': '#EA806680',
  'Transaction Amount': '#FFCA5E80',
  'Doc Number': '#eca26580',
};

export const useInvoicePDFViewer = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceCode = useAppSelector(getWorkspace)?.code;
  const [searchParams] = useSearchParams();
  const [getPdfTemplateAPI, getPdfTemplateAPIResponse] =
    useLazyGetPdfTemplateQuery();
  const [getCoordinatesAPI, getCoordinatesAPIResponse] =
    useGetPdfCoordinatesMutation();
  const [updatePdfMappingAPI, updatePdfMappingAPIResponse] =
    useUpdatePdfTemplateMappingMutation();
  const pdfUrl = getPdfTemplateAPIResponse?.data?.fileUrl || '';
  const pdfType = searchParams.get('pdfType') || '';
  const [pdfDetailsOptions, setPdfDetailsOptions] = useState<
    PdfDetailsOptions[]
  >([]);
  const [highlightAreas, setHighlightAreas] = useState<ExtendedHighlightArea[]>(
    []
  );
  const [selectedHighlightData, setSelectedHighlightData] = useState<
    Record<string, ExtendedHighlightArea>
  >({});
  const [toastMessage, setToastMessage] = useState<{
    message: string | null;
    type?: 'success' | 'failure';
  }>({
    message: null,
  });
  const [editModeCategory, setEditModeCategory] = useState<string | null>(null);
  const [noOfMissingMandatoryFields, setNoOfMissingMandatoryFields] =
    useState<number>(0);
  const [uploadPdfApi, uploadPdfApiResponse] = useUploadPdfTemplateMutation();
  const zoomPluginInstance = zoomPlugin();
  const pageNavigationPluginInstance = pageNavigationPlugin();
  const rotatePluginInstance = rotatePlugin();
  const label = useMemo(() => {
    return startCase(camelCase(pdfType));
  }, [pdfType]);
  const extractTextAndHighlight = async () => {
    const newHighlights: ExtendedHighlightArea[] = highlightAreas.filter(
      (area) =>
        area.category !== getCoordinatesAPIResponse?.originalArgs?.category
    );
    getCoordinatesAPIResponse?.data?.matches?.forEach((data) => {
      newHighlights.push({
        id: `highlight-${data?.page}-${newHighlights.length}`,
        pageIndex: data?.page - 1,
        left: data?.percentages?.left,
        top: data?.percentages?.top,
        width: data?.percentages?.width,
        height: data?.percentages?.height,
        color:
          detailsSectionToHighlightColorMap[
            getCoordinatesAPIResponse?.originalArgs?.category || ''
          ] || '#b91919',
        category: getCoordinatesAPIResponse?.originalArgs?.category || '',
        text: data?.value || '',
        coordinates: data?.coordinates,
        percentages: data?.percentages,
        regex: data?.regex,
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
    setPdfDetailsOptions((prev) => {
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

    setEditModeCategory(null);
  };

  const handleEditClick = (category: string) => {
    setEditModeCategory(category);
  };

  const shouldShowHighlight = (area: ExtendedHighlightArea) => {
    const { category } = area;
    const isInEditMode = category === editModeCategory;
    const selectedForCategory = selectedHighlightData[category];

    if (!selectedForCategory) {
      return true;
    }

    if (isInEditMode) {
      return true;
    }

    return selectedForCategory.id === area.id;
  };
  const openPdfUpload = () => {
    getDocumentAsync({
      type: 'application/pdf',
      multiple: false,
    })
      .then(handleFileResult)
      .catch(console.log);
  };
  const handleFileResult = (result: any) => {
    const file = result?.output?.[0]?.file;

    if (!file) return;
    const formData = new FormData();

    formData.append('file', file);

    uploadPdfApi({
      params: {
        companyCode: workspaceCode,
        type: pdfType,
      },
      sellerWorkspaceId: workspaceId,
      body: formData,
    });
  };

  const highlightPluginInstance = highlightPlugin({
    trigger: Trigger.None,
    renderHighlights: (props) => (
      <>
        {highlightAreas
          .filter((area) => area.pageIndex === props.pageIndex)
          .filter(shouldShowHighlight)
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

  const updateOptionsAndGetCoordinates = (
    value: string,
    index: number,
    isCustom?: boolean
  ) => {
    const updatedOptions = [...pdfDetailsOptions];
    updatedOptions.forEach((opt) => {
      if (opt.extractedValue === '') {
        opt.selectedOption = '';
      }
    });
    updatedOptions[index].selectedOption = value;
    updatedOptions[index].extractedValue = '';
    setPdfDetailsOptions(updatedOptions);
    setSelectedHighlightData((prev) => {
      delete prev[updatedOptions[index]?.label];
      setHighlightAreas(Object.values(prev));
      return { ...prev };
    });
    getCoordinatesAPI({
      sellerWorkspaceId: workspaceId,
      body: {
        fieldName: updatedOptions[index]?.label?.replace(/\s/g, ''), // removing spaces
        regex: value,
        isCustomRegex: isCustom,
      },
      category: updatedOptions[index]?.label,
      params: {
        type: pdfType,
      },
    });
  };
  const validateMandatoryFields = () => {
    const missingMandatoryFields = pdfDetailsOptions.filter(
      (option) => option.required && option.extractedValue === ''
    )?.length;
    setPdfDetailsOptions((prev) => {
      return prev.map((option) => {
        if (option.required) {
          if (option.extractedValue === '') {
            return {
              ...option,
              error: true,
            };
          } else {
            return {
              ...option,
              error: false,
            };
          }
        }
        return {
          ...option,
          error: false,
        };
      });
    });
    setNoOfMissingMandatoryFields(missingMandatoryFields);
    return missingMandatoryFields;
  };
  const onSave = () => {
    const missingMandatoryFields = validateMandatoryFields();
    if (missingMandatoryFields > 0) {
      return;
    }
    updatePdfMappingAPI({
      workspaceId,
      body: {
        fields: Object.entries(selectedHighlightData).map(([key, value]) => ({
          coordinates: value.coordinates,
          fieldName: key,
          regex: value.regex,
          value: value.text,
          percentages: value.percentages,
          page: value.pageIndex + 1,
        })),
      },
      params: {
        type: pdfType,
      },
    });
  };
  const clearAllSelections = () => {
    setSelectedHighlightData({});
    setPdfDetailsOptions((prev) => {
      return prev.map((option) => {
        return {
          ...option,
          selectedOption: '',
          extractedValue: '',
          error: false,
        };
      });
    });
    setHighlightAreas([]);
    setEditModeCategory(null);
  };
  useEffect(() => {
    getPdfTemplateAPI({
      sellerWorkspaceId: workspaceId,
      type: pdfType,
    });
  }, []);
  useEffect(() => {
    if (uploadPdfApiResponse?.isSuccess) {
      getPdfTemplateAPI({
        sellerWorkspaceId: workspaceId,
        type: pdfType,
      });
    }
  }, [uploadPdfApiResponse]);

  useEffect(() => {
    if (editModeCategory) {
      getCoordinatesAPI({
        sellerWorkspaceId: workspaceId,
        body: {
          fieldName: editModeCategory?.replace(/\s/g, ''), // removing spaces
          regex: selectedHighlightData[editModeCategory]?.regex || '',
        },
        category: editModeCategory,
        params: {
          type: pdfType,
        },
      });
    }
  }, [editModeCategory]);
  useEffect(() => {
    if (
      !getPdfTemplateAPIResponse?.isFetching &&
      getPdfTemplateAPIResponse?.isSuccess
    ) {
      setPdfDetailsOptions(
        Object.entries(getPdfTemplateAPIResponse?.data?.pdfParsingFields).map(
          ([key, value]) => ({
            label: key,
            color: detailsSectionToColorMap[key] || '#FFCA5E',
            extractedValue:
              getPdfTemplateAPIResponse?.data?.mappings?.find(
                (mapping) => mapping.fieldName === key
              )?.value || '',
            options: (value || [])?.map((option) => ({
              label: option,
              value: option,
            })),
            required: ![
              'Due Date',
              'Vehicle Number',
              'LR Number',
              'Dispatch Date',
              'Transporter Name',
              'Dispatch Doc Number',
            ].includes(key),
            selectedOption:
              getPdfTemplateAPIResponse?.data?.mappings?.find(
                (mapping) => mapping.fieldName === key
              )?.regex || '',
          })
        )
      );
      if (getPdfTemplateAPIResponse?.data?.mappings) {
        setHighlightAreas(
          getPdfTemplateAPIResponse?.data?.mappings.map((mapping, index) => {
            return {
              coordinates: mapping.coordinates,
              regex: mapping.regex,
              text: mapping.value,
              percentages: mapping.percentages,
              pageIndex: mapping.page - 1,
              color: detailsSectionToColorMap[mapping.fieldName] || '#FFCA5E',
              category: mapping.fieldName,
              id: `highlight-${mapping?.page}-${index}`,
              height: mapping.percentages?.height,
              width: mapping.percentages?.width,
              top: mapping.percentages?.top,
              left: mapping.percentages?.left,
            };
          })
        );
        setSelectedHighlightData(
          getPdfTemplateAPIResponse?.data?.mappings.reduce(
            (acc, mapping, index) => {
              acc[mapping.fieldName] = {
                coordinates: mapping.coordinates,
                regex: mapping.regex,
                text: mapping.value,
                percentages: mapping.percentages,
                pageIndex: mapping.page - 1,
                color: detailsSectionToColorMap[mapping.fieldName] || '#FFCA5E',
                category: mapping.fieldName,
                id: `highlight-${mapping?.page}-${index}`,
                height: mapping.percentages?.height,
                width: mapping.percentages?.width,
                top: mapping.percentages?.top,
                left: mapping.percentages?.left,
              };
              return acc;
            },
            {} as Record<string, ExtendedHighlightArea>
          )
        );
      }
    }
  }, [getPdfTemplateAPIResponse]);

  useEffect(() => {
    if (
      !getCoordinatesAPIResponse?.isLoading &&
      getCoordinatesAPIResponse?.isSuccess
    ) {
      extractTextAndHighlight();
    }
  }, [getCoordinatesAPIResponse]);
  useEffect(() => {
    if (
      !updatePdfMappingAPIResponse?.isLoading &&
      updatePdfMappingAPIResponse?.isSuccess
    ) {
      setToastMessage({
        message: `${label} Field Mappings Updated Successfully`,
        type: 'success',
      });
    }
  }, [updatePdfMappingAPIResponse]);

  useEffect(() => {
    let timeout: any = null;
    if (toastMessage.message) {
      timeout = setTimeout(() => {
        setToastMessage({
          message: null,
        });
      }, 3000);
    }
    return () => {
      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, [toastMessage.message]);

  return {
    pdfUrl,
    defaultLayoutPluginInstance,
    highlightPluginInstance,
    pdfDetailsOptions,
    setPdfDetailsOptions,
    highlightAreas,
    handleHighlightClick,
    getHighlightsByCategory,
    getPdfTemplateAPIResponse,
    updateOptionsAndGetCoordinates,
    handleEditClick,
    editModeCategory,
    openPdfUpload,
    zoomPluginInstance,
    pageNavigationPluginInstance,
    getCoordinatesAPIResponse,
    rotatePluginInstance,
    onSave,
    noOfMissingMandatoryFields,
    updatePdfMappingAPIResponse,
    toastMessage,
    clearAllSelections,
    label,
  };
};
