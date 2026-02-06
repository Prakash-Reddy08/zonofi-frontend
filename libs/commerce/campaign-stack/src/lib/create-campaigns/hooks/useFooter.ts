import { useMemo, useState, useEffect } from 'react';
import { isEmpty, isUndefined } from 'lodash';
import {
  CampaignActionType,
  isOpenDrawerProps,
  CampaignDataProps,
  AdSource,
  useLazyListMessageBotsQuery,
  getWorkspaceId,
  useAppSelector,
  useLazyCloneMessageBotsQuery,
  getToken,
  getRefreshToken,
} from '@zonofi/seller-rtk-store';
import { fileData } from './useCreateCampaign';
import _ from 'lodash';
import { getConfigValue } from '@zonofi/common';

interface FooterProps {
  campaignData: CampaignDataProps;
  currentStep: string;
  fileData: fileData;
  error: string;
  actionType: CampaignActionType;
  isJourneyFlow?: boolean;
  onChange: (key: string, val: any) => void;
  journeyId?: string;
  setCurrentStep?: React.Dispatch<React.SetStateAction<string>>;
}

export const useFooter = (props: FooterProps) => {
  const {
    campaignData,
    currentStep,
    fileData,
    error,
    actionType,
    isJourneyFlow,
    onChange,
    journeyId,
    setCurrentStep,
  } = props;
  const { customersIds, productsIds } = campaignData;
  const [cloneMessageBot, cloneMessageBotResponse] =
    useLazyCloneMessageBotsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const token = useAppSelector(getToken);
  const refreshToken = useAppSelector(getRefreshToken);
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

  const primaryButtonStatus = useMemo(() => {
    console.log('campaignData', campaignData);
    switch (currentStep) {
      case 'Templates':
        return isJourneyFlow ? !_.isEmpty(campaignData?.botLibraryId) : true;
      case 'Details':
        return (
          _.isEmpty(error) &&
          (((!_.isEmpty(fileData?.uri) || !_.isEmpty(campaignData.imageUri)) &&
            campaignData?.productView === 'LIST') ||
            campaignData?.productView === 'GALLERY' ||
            ((!_.isEmpty(fileData?.uri) || !_.isEmpty(campaignData.imageUri)) &&
              campaignData.productView === 'CUSTOM' &&
              (campaignData.headerDetails?.campaignHeaderFormat === 'IMAGE' ||
                campaignData.headerDetails?.campaignHeaderFormat === 'VIDEO' ||
                campaignData.headerDetails?.campaignHeaderFormat ===
                  'DOCUMENT')) ||
            (campaignData.productView === 'CUSTOM' &&
              campaignData.headerDetails?.campaignHeaderFormat === 'TEXT' &&
              !_.isEmpty(campaignData.headerDetails?.headerText)) ||
            _.isEmpty(campaignData.headerDetails?.campaignHeaderFormat)) &&
          !_.isEmpty(campaignData?.campaignName) &&
          (campaignData?.productView === 'CUSTOM' ||
            campaignData?.messages?.every((x) => !_.isEmpty(x?.value)))
        );
      case 'Products':
        return !_.isEmpty(productsIds);
      case 'Audience':
        return campaignData?.audienceType === 'static'
          ? !_.isEmpty(customersIds)
          : campaignData?.audienceType === 'dynamic_rule' ||
              campaignData?.audienceType === 'dynamic_algo'
            ? campaignData?.selectedTab === 0 || campaignData?.selectedTab === 1
              ? !_.isEmpty(campaignData?.dynamicSegmentIds)
              : campaignData?.selectedTab === 2
                ? !_.isEmpty(campaignData?.customerSegmentIds)
                : campaignData?.selectedTab === 3
                  ? !_.isEmpty(campaignData?.routeIds)
                  : !_.isEmpty(campaignData?.lifecycleIds)
            : campaignData?.adSource === AdSource.INDIAMART ||
                campaignData?.audienceType === 'events'
              ? true
              : !_.isEmpty(campaignData?.AddId);
      case 'Settings':
        return (
          (!campaignData?.scheduleEnable ||
            (!_.isEmpty(campaignData?.startDate) &&
              !_.isEmpty(campaignData?.startTime))) &&
          (!campaignData?.campaignFrequencyEnable ||
            (!_.isEmpty(campaignData?.campaignFrequency?.startDate) &&
              !_.isEmpty(campaignData?.campaignFrequency?.startTime) &&
              !_.isEmpty(campaignData?.campaignFrequency?.repeatFrequency) &&
              !_.isEmpty(campaignData?.campaignFrequency?.repeatType) &&
              !_.isEmpty(campaignData?.campaignFrequency?.endDate))) &&
          (!campaignData?.teamMemberEnable ||
            !_.isEmpty(campaignData?.teamMembers)) &&
          (!campaignData?.botEnable ||
            !_.isEmpty(campaignData?.selectedBot?.botId))
        );
      default:
        return true;
    }
  }, [currentStep, campaignData, error, fileData, productsIds, customersIds]);

  const isSaveDisabled =
    actionType === CampaignActionType.CAMPAIGN_EDIT
      ? _.isEmpty(campaignData?.campaignName) ||
        (campaignData?.scheduleEnable &&
          (_.isEmpty(campaignData?.startDate) ||
            _.isEmpty(campaignData?.startTime))) ||
        (campaignData?.campaignFrequencyEnable &&
          (_.isEmpty(campaignData?.campaignFrequency?.startDate) ||
            _.isEmpty(campaignData?.campaignFrequency?.startTime) ||
            _.isEmpty(campaignData?.campaignFrequency?.repeatFrequency) ||
            _.isEmpty(campaignData?.campaignFrequency?.repeatType) ||
            _.isEmpty(campaignData?.campaignFrequency?.endDate))) ||
        campaignData?.messages?.some((x) => _.isEmpty(x?.value)) ||
        (campaignData?.botEnable &&
          _.isEmpty(campaignData?.selectedBot?.botId)) ||
        (campaignData?.whatsAddEnabled &&
        campaignData?.adSource !== AdSource.INDIAMART
          ? _.isEmpty(campaignData?.AddId)
          : false) ||
        (_.isEmpty(fileData?.uri) &&
          _.isEmpty(campaignData.imageUri) &&
          campaignData.productView === 'LIST') ||
        (_.isEmpty(fileData?.uri) &&
          _.isEmpty(campaignData.imageUri) &&
          campaignData.productView === 'CUSTOM' &&
          (campaignData.headerDetails?.campaignHeaderFormat === 'IMAGE' ||
            campaignData.headerDetails?.campaignHeaderFormat === 'VIDEO' ||
            campaignData.headerDetails?.campaignHeaderFormat === 'DOCUMENT')) ||
        (campaignData.productView === 'CUSTOM' &&
          campaignData.headerDetails?.campaignHeaderFormat === 'TEXT' &&
          _.isEmpty(campaignData.headerDetails?.headerText))
      : false;

  useEffect(() => {
    if (cloneMessageBotResponse?.isSuccess) {
      onChange('botLibraryId', '');
      onChange('selectedBot', {
        botName: cloneMessageBotResponse?.data?.bot?.name ?? '',
        status:
          cloneMessageBotResponse?.data?.bot?.settings?.general
            ?.isBrandingEnabled,
        triggers: '',
        botId: cloneMessageBotResponse?.data?.bot?.id ?? '',
      });
      setCurrentStep && setCurrentStep('Designer');
      const path = `https://botbuilder${
        getConfigValue('APP_ENV') === 'PROD' ? '' : '-qa'
      }.zotok.ai/typebots/${cloneMessageBotResponse?.data?.bot?.id}/edit?token=${token}&refreshToken=${refreshToken}&workspaceId=${workspaceId}&library=true&title=${campaignData?.campaignName}&journeyId=${journeyId}`;
      window.location.href = path;
    }
  }, [cloneMessageBotResponse]);

  const cloneBotAPI = (id: string) => {
    cloneMessageBot({
      templateId: id,
      params: {
        sellerWorkspaceId: workspaceId,
        workspaceId: workspaceId,
      },
    });
  };

  return {
    openAddProductDrawer,
    openAddCustomerDrawer,
    setOpenCustomerDrawer,
    setOpenAddProductDrawer,
    primaryButtonStatus,
    isSaveDisabled,
    cloneBotAPI,
  };
};
