import React from 'react';
import { CampaignForm } from '../views/campaign-form';
import { ProductsList } from '../views/products';
import { CustomersList } from '../views/customers';
import { CampaignMobilePreview } from '../views/mobile-preview';
import { fileData } from '../hooks/useCreateCampaign';
import { CampaignPreview } from '../views/campaign-preview';
import {
  CampaignActionType,
  CampaignCustomer,
  CampaignDataProps,
  Product,
} from '@zonofi/seller-rtk-store';
import { TemplatePreview } from '@zonofi/shared';
import _ from 'lodash';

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
  addProductSuccess: () => void;
  setOpenCustomerUploadDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  openCustomerUploadDrawer: boolean;
  openProductUploadDrawer: boolean;
  setOpenProductUploadDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  setOpenCustomersDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  openCustomersDrawer: boolean;
  addCustomerSuccess: () => void;
  setOpenProductsDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  openProductsDrawer: boolean;
  getCampaignFrequencyText: () => string;
  isTrialCampaign: boolean;
  setSelectedTrialImage: React.Dispatch<React.SetStateAction<string>>;
  selectedTrialImage: string;
  trialImages: {
    id: string;
    uri: string;
  }[];
  trialCampaignAction?: () => void;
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
  openProductUploadDrawer,
  setOpenProductUploadDrawer,
  setOpenCustomersDrawer,
  openCustomersDrawer,
  addCustomerSuccess,
  setOpenProductsDrawer,
  openProductsDrawer,
  addProductSuccess,
  getCampaignFrequencyText,
  isTrialCampaign,
  setSelectedTrialImage,
  selectedTrialImage,
  trialImages,
  trialCampaignAction,
}) => {
  return (
    <div className="create-campaign-campaign-page">
      <div className="create-campaign-title">
        {currentStep === 'Details'
          ? 'Campaign Details'
          : currentStep === 'Products'
          ? 'Select Products'
          : currentStep === 'Customers'
          ? 'Select Customers'
          : currentStep === 'Preview'
          ? 'Preview and publish campaign'
          : ''}
      </div>
      {(currentStep === 'Details' || currentStep === 'Preview') && (
        <div style={{ display: 'flex', height: '82vh', width: '100%' }}>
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
              getCampaignFrequencyText={getCampaignFrequencyText}
              isTrialCampaign={isTrialCampaign}
              setSelectedTrialImage={setSelectedTrialImage}
              selectedTrialImage={selectedTrialImage}
              trialImages={trialImages}
            />
          )}

          {currentStep === 'Preview' && (
            <CampaignPreview
              campaignData={campaignData}
              onChange={onChange}
              getCampaignFrequencyText={getCampaignFrequencyText}
            />
          )}

          <CampaignMobilePreview
            campaignData={campaignData}
            fileData={fileData}
            error={error}
            fileUploaded={fileUploaded}
            openUploadModal={openUploadModal}
            uploadedFileDetails={uploadedFileDetails}
            selectedTrialImage={selectedTrialImage}
            isTrialCampaign={isTrialCampaign}
            trialCampaignAction={trialCampaignAction}
          />
        </div>
      )}
      {currentStep === 'Products' && (
        <div className="create-campaign-campaign-page-product">
          <ProductsList
            campaignData={campaignData}
            onChange={onChange}
            setOpenProductsDrawer={setOpenProductsDrawer}
            openProductsDrawer={openProductsDrawer}
            openProductUploadDrawer={openProductUploadDrawer}
            setOpenProductUploadDrawer={setOpenProductUploadDrawer}
            addProductSuccess={addProductSuccess}
            actionType={actionType}
          />
          <CampaignMobilePreview
            campaignData={campaignData}
            fileData={fileData}
            error={error}
            fileUploaded={fileUploaded}
            openUploadModal={openUploadModal}
            uploadedFileDetails={uploadedFileDetails}
          />
        </div>
      )}
      {currentStep === 'Customers' && (
        <div className="create-campaign-campaign-page-product">
          <CustomersList
            campaignData={campaignData}
            onChange={onChange}
            setOpenCustomerUploadDrawer={setOpenCustomerUploadDrawer}
            openCustomerUploadDrawer={openCustomerUploadDrawer}
            setOpenCustomersDrawer={setOpenCustomersDrawer}
            openCustomersDrawer={openCustomersDrawer}
            addCustomerSuccess={addCustomerSuccess}
          />
          <CampaignMobilePreview
            campaignData={campaignData}
            fileData={fileData}
            error={error}
            fileUploaded={fileUploaded}
            openUploadModal={openUploadModal}
            uploadedFileDetails={uploadedFileDetails}
          />
        </div>
      )}
    </div>
  );
};
