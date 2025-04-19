import React from 'react';
import { CampaignForm } from '../views/campaign-form';
import { ProductsList } from '../views/products';
import { CustomersList } from '../views/customers';
import { CampaignDataProps } from '../CreateCampaigns';
import { CampaignMobilePreview } from '../views/mobile-preview';
import { fileData } from '../hooks/useCreateCampaign';
import { CampaignPreview } from '../views/campaign-preview';
import { CampaignActionType, CampaignCustomer } from '@zonofi/seller-rtk-store';
import { TemplatePreview } from '@zonofi/shared';
import { SelectProductList } from '../views/selectProductList';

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
  setOpenCustomersDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  openCustomersDrawer: boolean;
  addCustomerSuccess: () => void;
  setOpenProductsDrawer?: React.Dispatch<React.SetStateAction<boolean>>;
  openProductsDrawer?: boolean;
  setOpenProductUploadDrawer?: React.Dispatch<React.SetStateAction<boolean>>;
  openProductUploadDrawer?: boolean;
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
  openProductsDrawer,
  setOpenProductsDrawer,
  addCustomerSuccess,
  openProductUploadDrawer,
  setOpenProductUploadDrawer,
}) => {
  return (
    <div className="create-campaign-campaign-page">
      <div className="create-campaign-title">
        {
          currentStep === 'Details'
            ? 'Campaign Details'
            : currentStep === 'Products'
            ? 'Select Products'
            : currentStep === 'Customers' && 'Select Customers'
          // // : currentStep === 'Preview'
          // // ? _.isEmpty(campaignData.startDate)
          // //   ? 'Publish Now'
          // //   : 'Save & Schedule'
          // : 'Publish Now'}
        }
      </div>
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
            uploadedFileDetails={uploadedFileDetails}
          />
        </div>
      )}
      {currentStep === 'Products' && (
        <div className="create-campaign-campaign-page-product">
          {/* <ProductsList campaignData={campaignData} onChange={onChange} /> */}
          <SelectProductList
            openProductsDrawer={openProductsDrawer}
            setOpenProductsDrawer={setOpenProductsDrawer}
            openProductUploadDrawer={openProductUploadDrawer}
            setOpenProductUploadDrawer={setOpenProductUploadDrawer}
            campaignData={campaignData}
            onChange={onChange}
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
