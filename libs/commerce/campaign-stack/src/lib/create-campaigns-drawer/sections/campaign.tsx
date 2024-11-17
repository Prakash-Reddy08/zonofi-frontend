import React from 'react';
import { CampaignForm } from '../views/campaign-form';
import { ProductsList } from '../views/products';
import { CustomersList } from '../views/customers';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import { CampaignMobilePreview } from '../views/mobile-preview';

interface CampaignProps {
  currentStep: string;
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
  fileUploaded: boolean;
  setFileUploaded: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Campaign: React.FC<CampaignProps> = ({
  currentStep,
  campaignData,
  onChange,
  fileUploaded,
  setFileUploaded,
}) => {
  return (
    <div className="create-campaign-drawer-campaign-page">
      {currentStep === 'Details' && (
        <>
          <CampaignForm
            campaignData={campaignData}
            onChange={onChange}
            fileUploaded={fileUploaded}
            setFileUploaded={setFileUploaded}
          />
          <CampaignMobilePreview campaignData={campaignData} />
        </>
      )}
      {currentStep === 'Products' && (
        <ProductsList campaignData={campaignData} onChange={onChange} />
      )}
      {currentStep === 'Customers' && (
        <CustomersList campaignData={campaignData} onChange={onChange} />
      )}
    </div>
  );
};
