import React from 'react';
import { CampaignForm } from '../views/campaign-form';
import { ProductsList } from '../views/products';
import { CustomersList } from '../views/customers';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import { CampaignMobilePreview } from '../views/mobile-preview';
import { fileData } from '../hooks/useCreateCampaign';
import { CampaignPreview } from '../views/campaign-preview';
import { CampaignActionType, CampaignCustomer } from '@zonofi/seller-rtk-store';

interface CampaignProps {
  currentStep: string;
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
  fileUploaded: boolean;
  setFileData: React.Dispatch<React.SetStateAction<fileData>>;
  fileData: fileData;
  openUploadModal: boolean;
  uploadedFileDetails?: File;
  fileSize: {
    size: number;
    unit: string;
  };
  error: string;
  openFileSelector: () => void;
  cancelUpload: () => void;
  actionType: CampaignActionType;
  setOpenCustomerUploadDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  openCustomerUploadDrawer: boolean;
  setOpenCustomersDrawer: React.Dispatch<React.SetStateAction<boolean>>
  openCustomersDrawer: boolean;
  parsedCustomerData: CampaignCustomer[];
  setParsedCustomerData: React.Dispatch<React.SetStateAction<CampaignCustomer[]>>
}

export const Campaign: React.FC<CampaignProps> = ({
  currentStep,
  campaignData,
  onChange,
  fileUploaded,
  fileData,
  uploadedFileDetails,
  openUploadModal,
  fileSize,
  error,
  openFileSelector,
  cancelUpload,
  actionType,
  setOpenCustomerUploadDrawer,
  openCustomerUploadDrawer,
  setOpenCustomersDrawer,
  openCustomersDrawer,
  parsedCustomerData,
  setParsedCustomerData
}) => {
  return (
    <div className="create-campaign-drawer-campaign-page">
      {(currentStep === 'Details' || currentStep === 'Preview') && (
        <div style={{ display: 'flex', height: '100%', width: '100%' }}>
          {currentStep === 'Details' && (
            <CampaignForm
              campaignData={campaignData}
              onChange={onChange}
              fileUploaded={fileUploaded}
              fileData={fileData}
              openUploadModal={openUploadModal}
              uploadedFileDetails={uploadedFileDetails}
              fileSize={fileSize}
              error={error}
              cancelUpload={cancelUpload}
              openFileSelector={openFileSelector}
              currentStep={currentStep}
              actionType={actionType}
            />
          )}

          {currentStep === 'Preview' && (
            <CampaignPreview campaignData={campaignData} onChange={onChange} />
          )}

          <CampaignMobilePreview
            campaignData={campaignData}
            fileData={fileData}
            error={error}
            fileUploaded={fileUploaded}
            openUploadModal={openUploadModal}
          />
        </div>
      )}
      {currentStep === 'Products' && (
        <ProductsList campaignData={campaignData} onChange={onChange} />
      )}
      {currentStep === 'Customers' && (
        <CustomersList
          campaignData={campaignData}
          onChange={onChange}
          setOpenCustomerUploadDrawer={setOpenCustomerUploadDrawer}
          openCustomerUploadDrawer={openCustomerUploadDrawer}
          setOpenCustomersDrawer={setOpenCustomersDrawer}
          openCustomersDrawer={openCustomersDrawer}
          parsedCustomerData={parsedCustomerData}
          setParsedCustomerData={setParsedCustomerData}
        />
      )}
    </div>
  );
};
