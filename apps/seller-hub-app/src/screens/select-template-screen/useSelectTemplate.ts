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
import { useEffect, useState } from 'react';

export const useSelectTemplate = () => {
  const workspaceId = useAppSelector(getSellerWorkspaceId);

  const selectedProducts = useAppSelector(getSelectedProducts);

  const [generatePDF, generatePDFResponse] =
    useGenerateProductCatalogPDFMutation();

  const [selectedTemplate, setSelectedTemplate] =
    useState<SelectedTemplateType>(
      SelectedTemplateType.PARENT_PRODUCT_CATALOGUE
    );
  const [showPDFDrawer, setShowPDFDrawer] = useState<boolean>(false);
  const [generatedPDF, setGeneratedPDF] = useState<string | null>(null);

  const handleSelectTemplate = (template: SelectedTemplateType) => {
    dispatch(updateSelectedTemplate(template));
    setSelectedTemplate(template);
  };

  const handleGeneratePDF = () => {
    console.log('Generate PDF');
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
    console.log('Generate PDF Response: ', generatePDFResponse);
    if (generatePDFResponse?.isSuccess && generatePDFResponse?.data) {
      console.log('Generated PDF: ', generatePDFResponse.data);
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
