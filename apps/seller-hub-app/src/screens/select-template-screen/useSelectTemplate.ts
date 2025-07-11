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

  const handleSelectTemplate = (template: SelectedTemplateType) => {
    dispatch(updateSelectedTemplate(template));
    setSelectedTemplate(template);
  };
  return {
    selectedTemplate,
    handleSelectTemplate,
  };
};
