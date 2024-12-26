import { useState } from 'react';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import { isEmpty, isUndefined } from 'lodash';
import {
  CampaignActionType,
  isOpenDrawerProps,
} from '@zonofi/seller-rtk-store';
import { fileData } from './useCreateCampaign';
import _ from 'lodash';

interface FooterProps {
  campaignData: CampaignDataProps;
  currentStep: string;
  fileData: fileData;
  error: string;
  actionType: CampaignActionType;
}

export const useFooter = (props: FooterProps) => {
  const { campaignData, currentStep, fileData, error, actionType } = props;
  const {
    campaignName,
    campaignDescription,
    fileError,
    customersIds,
    productsIds,
    productView,
    uploadFile,
    startDate,
    endDate,
    startTime,
    endTime,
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
        return _.isEmpty(error);
      case 'Products':
        return !isEmpty(productsIds);
      case 'Customers':
        return !isEmpty(customersIds);
      case 'Preview':
        return (
          !(
            !_.isEmpty(campaignData?.startDate) &&
            _.isEmpty(campaignData?.endDate)
          ) &&
          !(
            !_.isEmpty(campaignData?.endDate) &&
            _.isEmpty(campaignData?.startDate)
          )
        );
      default:
        return true;
    }
  };

  const isSaveDisabled =
    actionType === CampaignActionType.CAMPAIGN_EDIT
      ? _.isEmpty(campaignData?.campaignName) ||
        _.isEmpty(campaignData?.campaignDescription) ||
        (_.isEmpty(fileData?.uri) &&
          _.isEmpty(campaignData.imageUri) &&
          campaignData.productView === 'LIST')
      : false;

  return {
    openAddProductDrawer,
    openAddCustomerDrawer,
    setOpenCustomerDrawer,
    setOpenAddProductDrawer,
    getPrimaryButtonStatus,
    isSaveDisabled,
  };
};
