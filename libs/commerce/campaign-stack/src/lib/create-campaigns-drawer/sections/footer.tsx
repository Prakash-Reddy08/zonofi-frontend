import { ThemeContext } from '@zonofi/shared';
import { DualButton } from '@zonofi/ui-components';
import React, { useContext } from 'react';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import { isEmpty } from 'lodash';

interface CampaignFooterProps {
  campaignData: CampaignDataProps;
  currentStep: string;
  onClick: () => void;
  onClickPublish: () => void;
}

export const CampaignFooter: React.FC<CampaignFooterProps> = ({
  campaignData,
  currentStep,
  onClick,
  onClickPublish,
}) => {
  const {
    campaignName,
    campaignDescription,
    fileError,
    customersIds,
    productsIds,
    uploadFile,
  } = campaignData;
  const getPrimaryButtonStatus = () => {
    switch (currentStep) {
      case 'Details':
        return (
          !fileError &&
          isEmpty(uploadFile) &&
          campaignName &&
          campaignDescription
        );
      case 'Products':
        return !isEmpty(productsIds);
      case 'Customers':
        return !isEmpty(customersIds);
    }
  };
  return (
    <div className="create-campaign-drawer-footer">
      <span></span>
      <DualButton
        primary={{
          text:
            currentStep === 'Details'
              ? 'Select Prodcuts'
              : currentStep === 'Products'
              ? 'Select Customers'
              : 'Publish Now',
          onClick: () =>
            currentStep === 'Customers' ? onClickPublish() : onClick(),
          disabled: !getPrimaryButtonStatus(),
          backgroundColor: !getPrimaryButtonStatus() ? '#7EC8F1' :''
        }}
        secondary={
          currentStep === 'Customers'
            ? {
                text: 'Publish Later',
                onClick: () => {},
              }
            : undefined
        }
      />
    </div>
  );
};
