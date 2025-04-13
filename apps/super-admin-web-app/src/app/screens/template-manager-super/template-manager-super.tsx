import { useTemplateCreateOrUpdate } from '@zonofi/shared';
import { WabaTemplateDetailsSuper } from '@zonofi/super-admin-components';
import React from 'react';

export const WhatsappTemplateManagerScreen: React.FC = () => {
  const {
    initialJson,
    templateDetails,
    id,
    navigateBack,
    templateCustom,
    templateCustomResponse,
    updatedDate,
    uploadedFile,
    setUploadedFile,
    wabaTemplateDetails,
    selectedPrincipal,
    screen,
    wabaId,
    getTemplateWithIdResponse,
    headerMedia,
    setHeaderMedia,
  } = useTemplateCreateOrUpdate();

  return (
    <WabaTemplateDetailsSuper
      initialJson={initialJson}
      templateDetails={templateDetails}
      templateCustom={templateCustom}
      templateCustomResponse={templateCustomResponse}
      updatedDate={updatedDate}
      wabaUser={wabaTemplateDetails?.displayName}
      uploadedFile={uploadedFile}
      setUploadedFile={setUploadedFile}
      selectedPrincipal={selectedPrincipal}
      templateId={id}
      navigateBack={navigateBack}
      screen={screen}
      wabaId={wabaId}
      getTemplateWithIdResponse={getTemplateWithIdResponse}
      headerMedia={headerMedia}
      setHeaderMedia={setHeaderMedia}
    />
  );
};
