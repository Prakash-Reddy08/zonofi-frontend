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
}

export const Campaign: React.FC<CampaignProps> = ({
  currentStep,
  campaignData,
  onChange,
}) => {
  return (
    <div className="create-campaign-drawer-campaign-page">
      {currentStep === 'Details' && (
        <>
          <CampaignForm campaignData={campaignData} onChange={onChange} />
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
