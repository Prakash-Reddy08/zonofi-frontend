import React from 'react';
import './select-template-screen.scss';
import { BaseLayout } from '../../layout';
import {
  CommonModal,
  GeneratePDFContent,
  SelectedTemplate,
  SVGS,
} from '@zonofi/seller-hub';
import { useNavigate } from 'react-router-dom';
import { useSelectTemplate } from './useSelectTemplate';

export const SelectTemplateScreen = () => {
  const navigate = useNavigate();

  const {
    selectedTemplate,
    handleSelectTemplate,
    onGeneratePDF,
    showPDFDrawer,
    setShowPDFDrawer,
    generatePDFResponse,
  } = useSelectTemplate();

  return (
    <>
      <BaseLayout
        headerProps={{
          title: 'Select Template',
          leftIcon: SVGS.ArrowLeft,
          onLeftPress: () => {
            navigate(-1);
          },
        }}
        screenProps={{}}
      >
        <SelectedTemplate
          selectedTemplate={selectedTemplate}
          onSelectTemplate={handleSelectTemplate}
          onGeneratePDF={onGeneratePDF}
          generatePdfResponse={generatePDFResponse}
        />
      </BaseLayout>
      {showPDFDrawer && (
        <CommonModal
          showHeader={false}
          showDivider={false}
          isVisible={showPDFDrawer}
          onClose={() => setShowPDFDrawer(false)}
          children={
            <GeneratePDFContent
              generatePdfApiResponse={generatePDFResponse}
              onRetry={onGeneratePDF}
              onClose={() => setShowPDFDrawer(false)}
            />
          }
        />
      )}
    </>
  );
};
