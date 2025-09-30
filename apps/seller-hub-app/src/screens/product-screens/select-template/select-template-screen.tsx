import React from 'react';
import './select-template-screen.scss';
import {
  BottomModal,
  GeneratePDFContent,
  SelectedTemplate,
  useSelectTemplate,
} from '@zonofi/seller-hub';
import { useNavigate } from 'react-router-dom';
import { BaseLayout } from '../../../layout';
import { ReactComponent as ArrowLeft } from '@zonofi/svg-icons/arrow_left.svg';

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
          leftIcon: {
            icon: <ArrowLeft color="#ffffff" />,
            onPress: () => {
              navigate(-1);
            },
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
      <BottomModal
        isVisible={showPDFDrawer}
        showHeader={false}
        showDivider={false}
        onLeftAction={() => setShowPDFDrawer(false)}
        children={
          <GeneratePDFContent
            generatePdfApiResponse={generatePDFResponse}
            onRetry={onGeneratePDF}
            onClose={() => setShowPDFDrawer(false)}
          />
        }
      />
    </>
  );
};
