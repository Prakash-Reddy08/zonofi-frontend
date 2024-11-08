import { useState } from 'react';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import { isEmpty, isUndefined } from 'lodash';
import { isOpenDrawerProps } from '@zonofi/seller-rtk-store';

interface FooterProps {
  campaignData: CampaignDataProps;
  currentStep: string;
}

export const useFooter = (props: FooterProps) => {
  const { campaignData, currentStep } = props;
  const {
    campaignName,
    campaignDescription,
    fileError,
    customersIds,
    productsIds,
    uploadFile,
  } = campaignData;
  const [openAddProductDrawer, setOpenAddProductDrawer] =
    useState<isOpenDrawerProps>({
      open: false,
      type: 'new',
    });
  const [openAddCustomerDrawer, setOpenCustomerDrawer] =
    useState<isOpenDrawerProps>({
      open: false,
      type: 'new',
    });

  const getPrimaryButtonStatus = () => {
    switch (currentStep) {
      case 'Details':
        return (
          !fileError &&
          !isUndefined(uploadFile) &&
          (campaignName &&
          campaignDescription)
        );
      case 'Products':
        return !isEmpty(productsIds);
      case 'Customers':
        return !isEmpty(customersIds);
    }
  };

  return {
    openAddProductDrawer,
    openAddCustomerDrawer,
    setOpenCustomerDrawer,
    setOpenAddProductDrawer,
    getPrimaryButtonStatus,
  };
};
