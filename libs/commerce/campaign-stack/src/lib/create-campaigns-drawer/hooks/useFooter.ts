import { useState } from 'react';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import { isEmpty, isUndefined } from 'lodash';
import { isOpenDrawerProps } from '@zonofi/seller-rtk-store';
import { fileData } from './useCreateCampaign';
import _ from 'lodash';

interface FooterProps {
  campaignData: CampaignDataProps;
  currentStep: string;
  fileData: fileData;
  error: string;
}

export const useFooter = (props: FooterProps) => {
  const { campaignData, currentStep, fileData, error } = props;
  const {
    campaignName,
    campaignDescription,
    fileError,
    customersIds,
    productsIds,
    productView,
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
          _.isEmpty(error) &&
          ((!_.isEmpty(fileData?.uri) && productView === 'LIST') ||
            productView === 'GALLERY') &&
          campaignName &&
          campaignDescription
        );
      case 'Products':
        return !isEmpty(productsIds);
      case 'Customers':
        return !isEmpty(customersIds);
    }
  };

  const isSaveDisabled =
  _.isEmpty(campaignData?.campaignName) ||
  _.isEmpty(campaignData?.campaignDescription) ||
  (_.isEmpty(fileData?.uri) && campaignData.productView === 'LIST')
  return {
    openAddProductDrawer,
    openAddCustomerDrawer,
    setOpenCustomerDrawer,
    setOpenAddProductDrawer,
    getPrimaryButtonStatus,
    isSaveDisabled
  };
};
