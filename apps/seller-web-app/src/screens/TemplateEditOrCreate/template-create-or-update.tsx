import { WabaTemplateDetails } from '@zonofi/seller-design-system';
import { useTemplateCreateOrUpdate } from '@zonofi/shared';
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
    cardUploadedFile,
    setCardUploadedFile,
    wabaTemplateDetails,
    selectedPrincipal,
    screen,
    wabaId,
    getTemplateWithIdResponse,
    headerMedia,
    setHeaderMedia,
    isCarouselCampaign,
  } = useTemplateCreateOrUpdate();

  console.log('Received wabaTemplateDetails : ', wabaTemplateDetails);

  return (
    <WabaTemplateDetails
      initialJson={initialJson}
      templateDetails={templateDetails}
      templateCustom={templateCustom}
      templateCustomResponse={templateCustomResponse}
      updatedDate={updatedDate}
      wabaUser={wabaTemplateDetails?.displayName}
      uploadedFile={uploadedFile}
      setUploadedFile={setUploadedFile}
      cardUploadedFile={cardUploadedFile}
      setCardUploadedFile={setCardUploadedFile}
      selectedPrincipal={selectedPrincipal}
      templateId={id}
      navigateBack={navigateBack}
      screen={screen}
      wabaId={wabaId}
      getTemplateWithIdResponse={getTemplateWithIdResponse}
      headerMedia={headerMedia}
      setHeaderMedia={setHeaderMedia}
      isCarouselCampaign={isCarouselCampaign}
    />
  );
};
