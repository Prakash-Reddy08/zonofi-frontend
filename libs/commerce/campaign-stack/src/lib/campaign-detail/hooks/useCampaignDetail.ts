import {
  dispatch,
  EpochScreenType,
  getWorkspace,
  updateEpochTimeWithScreen,
  useAppSelector,
  getEpochRangeWithScreen,
  useLazyGetCampaignDetailsQuery,
  CampaignActionType,
  useCreateCampaignMutation,
  getWorkspaceId,
  usePublishCampaignMutation,
  clearAppliedFilter,
  updateCalendarInputItem,
  updateShowChecklistCompletionModal,
  getActiveTourTooltipIndex,
  getIsTourActive,
  useDeleteCampaignMutation,
  RepeatTypeEnum,
  TriggerFinders,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { CFA_COMMERCE_APP_ROUTES } from '@zonofi/shared';
import dayjs from 'dayjs';

export interface PublishCampaignPayload {
  sendAll: boolean;
  customerIds?: string[];
  varient?: string;
  customerGroupIds?: string[];
  segmentIds?: string[];
}
export interface DetailsDrawerData {
  openCustomersDrawer?: boolean;
  openCustomerUploadDrawer?: boolean;
  openProductsDrawer?: boolean;
}

export const useCampaignDetail = ({
  removalSuccess,
}: {
  removalSuccess: boolean;
}) => {
  const workspace = useAppSelector(getWorkspace);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [popup, setPopup] = useState(false);
  const [openCustomerStatsDrawer, setOpenCustomerStatsDrawer] =
    useState<boolean>(false);
  const [selectedBlockId, setSelectedBlockId] = useState<string | undefined>();
  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.CAMPAIGN_DETAIL)
  );
  const [searchParams] = useSearchParams();
  const journeyId = searchParams.get('journeyId');
  const isTourActive = useAppSelector(getIsTourActive);
  const currentTourStepIndex = useAppSelector(getActiveTourTooltipIndex);
  const [getCampaign, getCampaignDetailsResponse] =
    useLazyGetCampaignDetailsQuery();
  const [openCampaignDrawer, setOpenCampaignDrawer] = useState<boolean>(false);
  const [openAudienceDrawer, setOpenAudienceDrawer] = useState<boolean>(false);
  const [actionType, setActionType] = useState<CampaignActionType>(
    CampaignActionType.CREATE_CAMPAIGN
  );
  const [deleteCampaign, deleteCampaignResponse] = useDeleteCampaignMutation();
  const [isDetailsUpdated, setIsDetailsUpdated] = useState(false);
  const [isScheduled, setIsScheduled] = useState(false);
  const [selectedTab, setSelectedTab] = useState('Customers Stats');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState('');
  const [recentAddedCustomerIds, setRecentAddedCustomerIds] = useState<
    string[]
  >([]);
  const [recentAddedProductIds, setRecentAddedProductIds] = useState<string[]>(
    []
  );

  const [detailsDrawerData, setDetailsDrawerData] = useState<DetailsDrawerData>(
    {
      openCustomersDrawer: false,
      openCustomerUploadDrawer: false,
      openProductsDrawer: false,
    }
  );

  const navigate = useNavigate();
  const [successModal, setSuccessModal] = useState(false);
  const [selectedVarient, setSelectedVarient] = useState('');
  const [warningModal, setWarningModal] = useState({
    open: false,
    heading: '',
    description: '',
    onClick: () => {},
  });
  const [publishCampaign, publishCampaignResponse] =
    usePublishCampaignMutation();

  const campaignDetails = {
    isLoading: getCampaignDetailsResponse?.isLoading,
    data: getCampaignDetailsResponse?.data?.data,
  };

  const location = useLocation();

  const campaignId = location?.pathname?.split('/')?.at(-1) || '';

  const tabs = [
    // {
    //   tabName: 'Analytics',
    //   tabIcon: SHARED_SVGS.GraphIcon,
    // },
    {
      tabName: 'Customers Stats',
      tabIcon: SHARED_SVGS.dynamicSegment,
    },
    ...(campaignDetails?.data?.isCTWAEnabled ||
    !_.isNull(campaignDetails?.data?.adSource) ||
    !_.isNull(campaignDetails?.data?.eventTriggers)
      ? []
      : [
          {
            tabName: 'Audience',
            tabIcon: SHARED_SVGS.CustomersIcon,
          },
        ]),
    ...(!journeyId
      ? [
          {
            tabName: 'Products',
            tabIcon: SHARED_SVGS.ProductIcon,
          },
        ]
      : []),
  ];

  const setDateSelectionRange = (val: { startDate: Date; endDate: Date }) => {
    dispatch(
      updateEpochTimeWithScreen({
        startDate: val?.startDate,
        endDate: val?.endDate,
        screen: EpochScreenType.CAMPAIGN_DETAIL,
      })
    );
  };

  const deleteCampaignItem = () => {
    deleteCampaign({
      workspaceId: workspaceId,
      campaignId,
    });
  };

  useEffect(() => {
    if (deleteCampaignResponse?.isSuccess) {
      navigate(CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST);
    }
  }, [deleteCampaignResponse]);

  const getCampaignDetails = () => {
    getCampaign({
      workspaceId,
      campaignId,
      sellerWorkspaceId: workspace.id,
    });
  };

  useEffect(() => {
    if (publishCampaignResponse?.isSuccess) {
      if (selectedVarient === 'customer') {
        setRecentAddedCustomerIds([]);
      } else if (selectedVarient === 'product') {
        setRecentAddedProductIds([]);
      } else if (selectedVarient === 'details') {
        setIsDetailsUpdated(false);
      }
      setSuccessModal(true);
      isTourActive &&
        currentTourStepIndex === 11 &&
        dispatch(updateShowChecklistCompletionModal(4));
      getCampaignDetails();
    }
  }, [publishCampaignResponse, removalSuccess]);

  useEffect(() => {
    getCampaignDetails();
    dispatch(clearAppliedFilter());
    dispatch(
      updateCalendarInputItem({
        value: '',
        key: '',
      })
    );
  }, []);

  const onClickPublish = (data: PublishCampaignPayload) => {
    const { sendAll, customerIds, varient, customerGroupIds, segmentIds } =
      data;
    publishCampaign({
      workspaceId,
      sellerWorkspaceId: workspaceId,
      body: {
        campaignId,
        ...(customerIds && !_.isEmpty(customerIds) ? { customerIds } : {}),
        ...(customerGroupIds && !_.isEmpty(customerGroupIds)
          ? { customerGroupIds }
          : {}),
        ...(segmentIds && !_.isEmpty(segmentIds)
          ? { dynamicSegmentId: segmentIds }
          : {}),
        ...(sendAll ? { sendAll: true } : {}),
      },
    });
    varient && setSelectedVarient(varient);
  };

  const getCampaignFrequencyText = () => {
    const campaignFrequency =
      getCampaignDetailsResponse?.data?.data?.schedules?.[0];
    const datePart = dayjs(
      campaignFrequency?.startDate,
      'DD/MM/YYYY HH:mm:ss'
    )?.format('DD/MM/YYYY');
    const timePart = dayjs(campaignFrequency?.startDate, 'HH:mm:ss')?.format(
      'HH:mm:ss'
    );
    const dateTimeString = `${datePart} ${
      timePart === 'Invalid Date' ? '00:00:00' : timePart
    }`;

    const startDate = dayjs(dateTimeString, 'DD/MM/YYYY HH:mm:ss')?.format(
      'DD/MM/YYYY hh:mm A'
    );
    switch (campaignFrequency?.repeatType) {
      case RepeatTypeEnum.DAY:
        return campaignFrequency?.repeatFrequency === 1
          ? `Recurring every day starting ${startDate}`
          : `Recurring every ${campaignFrequency?.repeatFrequency} days starting ${startDate}
        `;
      case RepeatTypeEnum.WEEK:
        return campaignFrequency?.repeatFrequency === 1 ||
          _.isNull(campaignFrequency?.repeatFrequency)
          ? `Recurring every ${campaignFrequency?.weekDays
              .split('')
              .map(
                (char) => TriggerFinders[char as keyof typeof TriggerFinders]
              )
              .join(', ')} starting ${startDate}`
          : `
         Recurring every 3 weeks on ${campaignFrequency?.weekDays
           .split('')
           .map((char) => TriggerFinders[char as keyof typeof TriggerFinders])
           .join(', ')} starting ${startDate}`;
      case RepeatTypeEnum.MONTH:
        return campaignFrequency?.triggerOnDay
          ? campaignFrequency?.repeatFrequency === 1 ||
            _.isNull(campaignFrequency?.repeatFrequency)
            ? `Recurring every month on day ${campaignFrequency?.triggerOnDay} starting ${startDate}`
            : `Recurring every ${campaignFrequency?.repeatFrequency} months on day ${campaignFrequency?.triggerOnDay} starting ${startDate}`
          : campaignFrequency?.repeatFrequency === 1 ||
              _.isNull(campaignFrequency?.repeatFrequency)
            ? `Recurring every month on ${campaignFrequency?.triggerOnWeekDay} ${campaignFrequency?.weekDays} starting ${startDate}
          `
            : `Recurring every ${campaignFrequency?.repeatFrequency} months on ${campaignFrequency?.triggerOnWeekDay} ${campaignFrequency?.weekDays} starting ${startDate}`;
      default:
        return '';
    }
  };

  return {
    popup,
    startDate,
    endDate,
    campaginDetails: campaignDetails,
    setPopup,
    setDateSelectionRange,
    openCampaignDrawer,
    setOpenCampaignDrawer,
    actionType,
    setActionType,
    selectedTab,
    setSelectedTab,
    tabs,
    recentAddedCustomerIds,
    setRecentAddedCustomerIds,
    recentAddedProductIds,
    setRecentAddedProductIds,
    onClickPublish,
    successModal,
    setSuccessModal,
    warningModal,
    setWarningModal,
    campaignId,
    getCampaignDetails,
    setIsDetailsUpdated,
    isDetailsUpdated,
    isScheduled,
    setIsScheduled,
    selectedStatusFilter,
    setSelectedStatusFilter,
    deleteCampaignItem,
    openAudienceDrawer,
    setOpenAudienceDrawer,
    detailsDrawerData,
    setDetailsDrawerData,
    openCustomerStatsDrawer,
    setOpenCustomerStatsDrawer,
    selectedBlockId,
    setSelectedBlockId,
    getCampaignFrequencyText,
  };
};
