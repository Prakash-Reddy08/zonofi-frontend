import {
  dispatch,
  SelectedTemplateType,
  updateSelectedTemplate,
} from '@zonofi/zono-money-store';
import { useState } from 'react';

export const useSelectTemplate = () => {
  const [selectedTemplate, setSelectedTemplate] =
    useState<SelectedTemplateType>(
      SelectedTemplateType.PARENT_PRODUCT_CATALOGUE
    );
  const [showPDFDrawer, setShowPDFDrawer] = useState<boolean>(false);

  const handleSelectTemplate = (template: SelectedTemplateType) => {
    dispatch(updateSelectedTemplate(template));
    setSelectedTemplate(template);
  };

  const handleGeneratePDF = () => {
    console.log('Generate PDF');
    setShowPDFDrawer(true);
  };

  return {
    selectedTemplate,
    handleSelectTemplate,
    onGeneratePDF: handleGeneratePDF,
    showPDFDrawer,
    setShowPDFDrawer,
  };
};
