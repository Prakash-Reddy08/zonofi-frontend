import { useEffect, useState } from 'react';
import {
  dispatch,
  GenerateProductCatalogPDFRequest,
  getSelectedProducts,
  getSellerWorkspaceId,
  SelectedTemplateType,
  updateSelectedTemplate,
  useAppSelector,
  useGenerateProductCatalogPDFMutation,
} from '@zonofi/zono-money-store';

export const useSelectTemplate = () => {
  const workspaceId = useAppSelector(getSellerWorkspaceId);

  const selectedProducts = useAppSelector(getSelectedProducts);

  const [generatePDF, generatePDFResponse] =
    useGenerateProductCatalogPDFMutation();

  const [selectedTemplate, setSelectedTemplate] =
    useState<SelectedTemplateType>(SelectedTemplateType.PRODUCT_CATALOGUE);
  const [showPDFDrawer, setShowPDFDrawer] = useState<boolean>(false);
  const [generatedPDF, setGeneratedPDF] = useState<string | null>(null);

  const handleSelectTemplate = (template: SelectedTemplateType) => {
    dispatch(updateSelectedTemplate(template));
    setSelectedTemplate(template);
  };

  const handleGeneratePDF = () => {
    setShowPDFDrawer(true);
    const generatePdfPayload: GenerateProductCatalogPDFRequest = {
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        templateName:
          selectedTemplate || SelectedTemplateType.PARENT_PRODUCT_CATALOGUE,
        productVariantIds: selectedProducts.map((product) =>
          product?.productVariantId?.toString()
        ),
      },
    };
    generatePDF(generatePdfPayload);
    setShowPDFDrawer(true);
  };

  useEffect(() => {
    if (generatePDFResponse?.isSuccess && generatePDFResponse?.data) {
      setGeneratedPDF(generatePDFResponse.data);
    }
  }, [generatePDFResponse]);

  return {
    selectedTemplate,
    handleSelectTemplate,
    onGeneratePDF: handleGeneratePDF,
    showPDFDrawer,
    setShowPDFDrawer,
    generatedPDF,
    setGeneratedPDF,
    generatePDFResponse,
  };
};
