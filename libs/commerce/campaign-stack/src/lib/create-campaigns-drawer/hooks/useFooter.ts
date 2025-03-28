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
  const { customersIds, productsIds } = campaignData;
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
          ((!_.isEmpty(fileData?.uri) &&
            (campaignData?.productView === 'LIST' ||
              campaignData?.productView === 'CUSTOM')) ||
            campaignData?.productView === 'GALLERY') &&
          ((campaignData?.whatsAddEnabled &&
            !_.isEmpty(campaignData?.postId) &&
            !_.isEmpty(campaignData?.AddId)) ||
            campaignData?.whatsAddEnabled === false) &&
          !_.isEmpty(campaignData?.campaignName) &&
          (campaignData?.productView === 'CUSTOM' || campaignData?.messages?.every((x) => !_.isEmpty(x?.value)))
        );
      case 'Products':
        return !isEmpty(productsIds);
      case 'Customers':
        return !isEmpty(customersIds);
      case 'Preview':
        return (
          !campaignData?.scheduleEnable ||
          (!_.isEmpty(campaignData?.startDate) &&
            !_.isEmpty(campaignData?.startTime) &&
            _.isEmpty(campaignData?.dateError))
        );
      default:
        return true;
    }
  };

  const isSaveDisabled =
    actionType === CampaignActionType.CAMPAIGN_EDIT
      ? _.isEmpty(campaignData?.campaignName) ||
        _.isEmpty(campaignData?.campaignDescription) ||
        (campaignData?.scheduleEnable &&
          (_.isEmpty(campaignData?.startDate) ||
            _.isEmpty(campaignData?.startTime))) ||
        campaignData?.messages?.some((x) => _.isEmpty(x?.value)) ||
        (campaignData?.whatsAddEnabled
          ? _.isEmpty(campaignData?.postId) || _.isEmpty(campaignData?.AddId)
          : false) ||
        ((_.isEmpty(fileData?.uri) &&
          _.isEmpty(campaignData.imageUri) &&
          campaignData.productView === 'LIST') &&  
          (
            _.isEmpty(fileData?.uri) &&
          _.isEmpty(campaignData.imageUri) &&
            campaignData.productView === 'CUSTOM' &&
          campaignData.headerDetails?.campaignHeaderFormat ===
            'IMAGE'
          )
        )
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
