import React from 'react';
import { CampaignForm } from '../views/campaign-form';
import { ProductsList } from '../views/products';
import { CustomersList } from '../views/customers';

interface CampaignProps {
  currentStep: string;
}

export const Campaign: React.FC<CampaignProps> = ({ currentStep }) => {
  return (
    <div className="create-campaign-drawer-campaign-page">
      {currentStep === 'Details' && <CampaignForm />}
      {currentStep === 'Products' && <ProductsList />}
      {currentStep === 'Customers' && <CustomersList />}
    </div>
  );
};
