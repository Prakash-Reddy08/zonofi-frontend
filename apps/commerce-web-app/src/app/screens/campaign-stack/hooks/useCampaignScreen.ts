import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  useReactTableCell,
  useUserViewPreferenceUtils,
} from '@zonofi/seller-utilities';
import { campaignConfig } from '../config/campaign';
import { KebabMenuCampaignProps } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  useGetIsUserPermitted,
  ListInputItemOptions,
  SiftScreenEnum,
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
  getAppliedFiltersByScreen,
  getPaginationKey,
  getSearchActiveScreen,
  getSearchKey,
  getSelectedFilterIds,
  getWorkspaceId,
  useAppSelector,
  useGetAllCampaignsMutation,
  useLazyGetCampaignFiltersQuery,
  usePublishCampaignMutation,
  getEpochRangeWithScreen,
  EpochScreenType,
  CampaignActionType,
  useGetRevenueReportMutation,
  useGetCampaignReportMutation,
  getAllConnectedWabaAccounts,
  useLazyGetConnectedUsersDataApiQuery,
  ScreenNameEnums,
  getIsTourActive,
  getActiveTourTooltipIndex,
  getActiveChecklistItemIndex,
  getTourDataFromFirbase,
  updateActiveTourTooltipIndex,
  useDeleteCampaignMutation,
  getUserPermissions,
  updateTourItemsThroughNormalFlow,
  updateTourProgress,
  CampaignItem,
  StringInputItemOptions,
  useCreateCampaignMutation,
} from '@zonofi/seller-rtk-store';
import { debounce } from 'lodash';
import moment from 'moment';
import _ from 'lodash';
import { getConfigValue } from '@zonofi/common';

export const useCampaingScreen = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const pagination = useAppSelector(getPaginationKey);
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [campaignName, setCampaignName] = useState('');
  const [campaignDescription, setCampaignDescription] = useState('');
  const {
    userViewPreference,
    updatePreferences,
    getPreferences,
    getUserViewPreferenceResponse,
    pageNo,
  } = useUserViewPreferenceUtils(ScreenNameEnums.CAMPAIGN_LIST);
  const userPermissions = useAppSelector(getUserPermissions);

  const [params] = useSearchParams();

  const appliedSiftFilters = useAppSelector(
    getAppliedFiltersByScreen(SiftScreenEnum.CAMPAIGN_LIST_SCREEN)
  );
  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();
  const [getConnectedWabaWahaAccounts] = useLazyGetConnectedUsersDataApiQuery();
  const connectedWabaAccounts = useAppSelector(getAllConnectedWabaAccounts);
  const [publishNow, setPublishNow] = useState(false);
  const [overAllCampaignReport, overAllCampaignReportResponse] =
    useGetCampaignReportMutation();
  const [campaignReportDayWise, campaignReportDayWiseResponse] =
    useGetCampaignReportMutation();

  const botName =
    appliedFilters?.stringInputItem &&
    appliedFilters?.stringInputItem[StringInputItemOptions.botName];

  const { calendarInputItem } = appliedFilters;
  const selectedDateFilters = calendarInputItem
    ? Object.values(calendarInputItem).reduce(
        (acc, curr) => acc.concat(curr),
        []
      )
    : [];
  const dateSelectionRange = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.CAMPAIGN_LIST)
  );
  const { pageSize, dateRange } = useMemo(() => {
    const { pageNo, pageSize, dateRange } = userViewPreference;
    return {
      pageNo: pageNo || 1,
      pageSize: pageSize || 10,
      dateRange: {
        startDate: dateRange?.startDate
          ? new Date(dateRange?.startDate)
          : dateSelectionRange?.startDate,
        endDate: dateRange?.endDate
          ? new Date(dateRange?.endDate)
          : dateSelectionRange?.endDate,
      },
    };
  }, [userViewPreference, dateSelectionRange]);

  const campaignRevenuDateSelectionRange = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.CAMPAIGN_REVENUE)
  );

  const revenuBreakdownDateSelectionRange = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.REVENUE_BREAKDOWN)
  );

  const campaignDayWiseReportSelectionRange = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.CAMPAIGN_DAY_WISE)
  );

  const isTourActive = useAppSelector(getIsTourActive);
  const activeTourStepIndex = useAppSelector(getActiveTourTooltipIndex);
  const activeChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);
  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);

  const [publishCampaign, publishCampaignResponse] =
    usePublishCampaignMutation();
  const [openCalender, setOpenCalender] = useState(false);
  const [openCreateCampaign, setOpenCreateCampaign] = useState(false);
  const [viewCampaignGraph, setViewCampaignGraph] = useState<boolean>(false);
  const [getCampaignList, campaignListResponse] = useGetAllCampaignsMutation();
  const [getCampaignFilters] = useLazyGetCampaignFiltersQuery();
  const activeSearchScreen = useAppSelector(getSearchActiveScreen);
  const [successModal, setSuccessModal] = useState(false);
  const [getRevenueReport, revenueReportResponse] =
    useGetRevenueReportMutation();
  const [actionType, setActionType] = useState<CampaignActionType>(
    CampaignActionType.TEMPLATE_VIEW
  );

  const [selectedDraftCampaign, setSelectedDraftCampaign] =
    useState<CampaignItem>();

  const [warningModal, setWarningModal] = useState({
    open: false,
    heading: '',
    description: '',
    onClick: () => {},
    varient: '',
  });

  const [deleteCampaign, deleteCampaignResponse] = useDeleteCampaignMutation();

  const columns = useReactTableCell(
    campaignConfig,
    () => {},
    '',
    () => {},
    ''
  );
  const [campaignId, setCampaignId] = useState<string>();
  const [botId, setBotId] = useState<string>('');
  // const [dateSelectionRange, setDateSelectionRange] = useState({
  //   startDate: new Date(moment().subtract(30, 'days').format()),
  //   endDate: new Date(moment().endOf('day').format()),
  // });
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const navigate = useNavigate();

  const getBaseUrl = () => {
    return getConfigValue('BUYER_APP');
  };

  const shareUrll = (campaignId: string, name: string) => {
    const baseUrl = getBaseUrl();
    const wabaNumber = connectedWabaAccounts?.find(
      (x) => x.isDefault
    )?.whatsappPhoneNo;
    const shareUrl = encodeURIComponent(
      `${baseUrl}/campaign/lp/${campaignId}?auto-redirect=wa&name=${name}&wabaNumber=${wabaNumber}`
    );
    if (navigator.share) {
      navigator
        .share({
          url: `${baseUrl}/campaign/lp/${campaignId}?auto-redirect=wa&name=${name}&wabaNumber=${wabaNumber}`,
          title: 'Sharing Cool things',
          text: 'Check out my really cool website.',
        })
        .then(() => console.log('Shared successfully!'))
        .catch((error) => console.error('Sharing failed:', error));
    } else {
      const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`;
      window.open(
        facebookShareUrl,
        '_blank',
        'width=600,height=400,noopener=yes,noreferrer=yes'
      );
    }
  };

  const isUserPermittedToPublishCampaign = useGetIsUserPermitted([
    'campaign_publish',
  ]);

  useEffect(() => {
    if (publishCampaignResponse?.isSuccess) {
      setPublishNow((prev) => true);
      setSuccessModal(true);
    }
  }, [publishCampaignResponse]);

  const onClickPublish = (campaignId: string) => {
    publishCampaign({
      workspaceId,
      sellerWorkspaceId: workspaceId,
      body: {
        campaignId,
        sendAll: true,
      },
    });
  };

  useEffect(() => {
    if (deleteCampaignResponse?.isSuccess) {
      getAllCampaignList();
    }
  }, [deleteCampaignResponse]);

  useEffect(() => {
    if (connectedWabaAccounts.length === 0) {
      getConnectedWabaWahaAccounts({ sellerWorkspaceId: workspaceId });
    }
  }, []);

  const deleteCampaignItem = (campaignId: string) => {
    deleteCampaign({
      workspaceId: workspaceId,
      campaignId: campaignId,
    });
  };

  // useEffect(() => {
  //   finService.trackEvent('campaign-list-view');
  // }.[])

  const kebabMenuOptions = (customersCount: number): KebabMenuCampaignProps => {
    return {
      options: [
        ...(isUserPermittedToPublishCampaign && customersCount > 0
          ? [
              {
                text: 'Resend ',
                onClick: (campaignId, name) => {
                  if (isTourActive) {
                    if (activeTourStepIndex === 10) {
                      dispatch(
                        updateActiveTourTooltipIndex(activeTourStepIndex + 1)
                      );
                      const checklistItemId = tourDataFromFirebase?.find(
                        (item) => item?.order === activeChecklistItemIndex
                      )?.id;
                      checklistItemId && updateTourProgress(checklistItemId);
                    }
                  } else {
                    updateTourItemsThroughNormalFlow(
                      false,
                      tourDataFromFirebase,
                      9
                    );
                  }
                  setCampaignId(campaignId);
                  onClickPublish(campaignId);
                },
                icon: SHARED_SVGS.ResendIcon,
              },
            ]
          : []),
        {
          text: 'Share',
          onClick: (campaignId: string, name: string) => {
            shareUrll(campaignId, name);
          },
          icon: SHARED_SVGS.ShareIcon,
        },
        {
          text: 'Delete',

          onClick: (campaignId: string, name: string) => {
            setWarningModal({
              open: true,
              heading: `Delete Campaign`,
              description: `Are you sure you want to delete ${name} campaign`,

              onClick: () => {
                deleteCampaignItem(campaignId);
              },
              varient: 'delete',
            });
          },
          icon: SHARED_SVGS.DeleteIconNew,
        },
      ],
      optionsForNotPublished: [
        ...(isUserPermittedToPublishCampaign && customersCount > 0
          ? [
              {
                text: 'Publish ',
                onClick: (campaignId, name) => {
                  if (isTourActive) {
                    if (activeTourStepIndex === 10) {
                      dispatch(
                        updateActiveTourTooltipIndex(activeTourStepIndex + 1)
                      );
                      const checklistItemId = tourDataFromFirebase?.find(
                        (item) => item?.order === activeChecklistItemIndex
                      )?.id;
                      checklistItemId && updateTourProgress(checklistItemId);
                    }
                  } else {
                    updateTourItemsThroughNormalFlow(
                      false,
                      tourDataFromFirebase,
                      9
                    );
                  }
                  setCampaignId(campaignId);
                  onClickPublish(campaignId);
                },

                icon: SHARED_SVGS.RightBlack,
              },
            ]
          : []),
        {
          text: 'Share',
          onClick: (campaignId: string, name: string) => {
            shareUrll(campaignId, name);
          },
          icon: SHARED_SVGS.ShareIcon,
        },
        {
          text: 'Delete',

          onClick: (campaignId: string, name: string) => {
            setWarningModal({
              open: true,
              heading: `Delete Campaign`,
              description: `Are you sure you want to delete ${name} campaign`,

              onClick: () => {
                deleteCampaignItem(campaignId);
              },
              varient: 'delete',
            });
          },
          icon: SHARED_SVGS.DeleteIconNew,
        },
      ],
    };
  };

  const getColor = (status: string) => {
    if (status === 'Not Published') {
      return {
        bgColor: '#dfe0e0',
        fontColor: '#000',
      };
    } else if (status === 'Active') {
      return {
        bgColor: '#F4ECFF',
        fontColor: '#8C3CFF',
      };
    } else if (status === 'Scheduled') {
      return {
        bgColor: '#E6F0FF',
        fontColor: '#0067FF',
      };
    } else if (status === 'Expired') {
      return {
        bgColor: '#FCEBE7',
        fontColor: '#BC2E0A',
      };
    } else {
      return { bgColor: '#CCEFE0', fontColor: '#135439' };
    }
  };

  const getAllCampaignList = () => {
    const customerId = getSelectedIds(
      ListInputItemOptions.campaignCustomers
    )[0];
    const status = appliedSiftFilters?.campaignStatus;
    const imagePreview = appliedSiftFilters?.imagePreview;
    const selectedBot = appliedSiftFilters?.botTypeList;
    const audienceType = appliedSiftFilters?.audienceType;
    const adSource = appliedSiftFilters?.adSource;
    getCampaignList({
      sellerWorkspaceId: workspaceId,
      workspaceId: workspaceId,
      body: {
        ...(status ? { status } : {}),
        ...(imagePreview
          ? { imagePreview }
          : { imagePreview: ['LIST', 'GALLERY', 'CUSTOM'] }),
        ...(audienceType ? { audienceType } : {}),
        ...(adSource ? { adSource: adSource?.[0] } : {}),
        ...(selectedBot ? { bot: selectedBot } : {}),
        ...(botName && !_.isEmpty(botName) ? { botSearchKey: botName } : {}),
      },
      params: {
        pageNo: pageNo,
        pageSize: pageSize,

        startDate: `${moment(dateRange?.startDate).format(
          'YYYY-MM-DD'
        )} 00:00:00`,
        endDate: `${moment(dateRange?.endDate).format('YYYY-MM-DD')} 23:59:59`,

        ...(customerId ? { customerId } : {}),
      },
    });
  };

  const createJourneyCampaign = () => {
    const formData = new FormData();
    formData.append('name', campaignName);
    formData.append('description', campaignDescription);
    //@ts-ignore
    formData.append('sendNow', false);
    formData.append('imagePreview', 'CUSTOM');
    createCampaign({
      workspaceId: workspaceId,
      sellerWorkspaceId: workspaceId,
      body: formData,
    });
  };

  const debounceSearch = useCallback(
    debounce((searchKey) => {
      if (activeSearchScreen === 'campaignScreen') {
        getCampaignList({
          workspaceId: workspaceId,
          sellerWorkspaceId: workspaceId,
          body: {
            status: [],
          },
          params: {
            searchKeyword: searchKey,
          },
        });
      }
    }, 1000),
    [searchKey]
  );

  useEffect(() => {
    getCampaignFilters({
      workspaceId: workspaceId,
      sellerWorkspaceId: workspaceId,
      pageNo: 1,
      pageSize: 40,
    });
  }, []);

  useEffect(() => {
    getRevenueReport({
      sellerWorkspaceId: workspaceId,
      startDate: `${moment(campaignRevenuDateSelectionRange?.startDate).format(
        'YYYY-MM-DD'
      )} 00:00:00`,
      endDate: `${moment(campaignRevenuDateSelectionRange?.endDate).format(
        'YYYY-MM-DD'
      )} 23:59:59`,
    });
  }, [campaignRevenuDateSelectionRange]);

  useEffect(() => {
    overAllCampaignReport({
      sellerWorkspaceId: workspaceId,
      startDate: `${moment(revenuBreakdownDateSelectionRange?.startDate).format(
        'YYYY-MM-DD'
      )} 00:00:00`,
      endDate: `${moment(revenuBreakdownDateSelectionRange?.endDate).format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      groupBy: 'overall',
    });
  }, [revenuBreakdownDateSelectionRange]);

  useEffect(() => {
    campaignReportDayWise({
      sellerWorkspaceId: workspaceId,
      startDate: `${moment(
        campaignDayWiseReportSelectionRange?.startDate
      ).format('YYYY-MM-DD')} 00:00:00`,
      endDate: `${moment(campaignDayWiseReportSelectionRange?.endDate).format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      groupBy: 'dateRange',
    });
  }, [campaignDayWiseReportSelectionRange]);

  useEffect(() => {
    if (
      getUserViewPreferenceResponse?.isFetching ||
      getUserViewPreferenceResponse?.isUninitialized
    )
      return;
    getAllCampaignList();
  }, [
    pageNo,
    pageSize,
    JSON.stringify(appliedSiftFilters),
    userViewPreference,
    getUserViewPreferenceResponse,
    appliedFilters?.stringInputItem,
  ]);

  useEffect(() => {
    if (createCampaignResponse?.isSuccess && createCampaignResponse?.data) {
      const campaignId = createCampaignResponse?.data?.id;
      setOpenCreateCampaign(true);
      navigate(`/admin/campaigns?journeyId=${campaignId}&step=Templates`);
    }
  }, [createCampaignResponse]);

  useEffect(() => {
    const step = params?.get('step');
    const journeyId = params?.get('journeyId');
    if (step && journeyId) {
      setOpenCreateCampaign(true);
    }
  }, []);

  useEffect(() => {
    getPreferences();
  }, []);
  useEffect(() => {
    if (searchKey !== '') {
      debounceSearch(searchKey);
    }

    if (searchKey?.length === 0) {
      getAllCampaignList();
    }

    return () => {
      debounceSearch.cancel();
    };
  }, [searchKey]);

  useEffect(() => {
    dispatch(clearAppliedFilter);
  }, []);

  const isUserPermittedToCreateCampaign = useGetIsUserPermitted([
    'campaign_write',
  ]);

  const formatDateRange = (dateRange: string) => {
    const [start, end] = dateRange.split(' - ');
    return `${moment(start).format('D MMM')}`;
  };

  const revenueReportData = {
    isLoading: revenueReportResponse?.isLoading,
    data: revenueReportResponse?.data?.data?.map((x) => ({
      name: x?.dateRange ? formatDateRange(x?.dateRange) : '-',
      revenue: x?.orderValue ?? 0,
    })),
  };

  const revenueBreakdownData = {
    isLoading: overAllCampaignReportResponse?.isLoading,
    totalOrderValue:
      overAllCampaignReportResponse?.data?.data?.[0]?.totalOrderValue ?? 0,
    data: [
      {
        name: 'Self Service',
        value:
          overAllCampaignReportResponse?.data?.data?.[0]?.orderSources
            ?.customer ||
          overAllCampaignReportResponse?.data?.data?.[0]?.orderSources?.agent
            ? overAllCampaignReportResponse?.data?.data?.[0]?.orderSources
                ?.customer?.value +
              overAllCampaignReportResponse?.data?.data?.[0]?.orderSources
                ?.agent?.value
            : 0,
      },
      {
        name: 'Field Force',
        value: overAllCampaignReportResponse?.data?.data?.[0]?.orderSources
          ?.sales?.value
          ? overAllCampaignReportResponse?.data?.data?.[0]?.orderSources?.sales
              ?.value
          : 0,
      },
      {
        name: 'Campaign',
        value: overAllCampaignReportResponse?.data?.data?.[0]?.orderSources
          ?.campaign?.value
          ? overAllCampaignReportResponse?.data?.data?.[0]?.orderSources
              ?.campaign?.value
          : 0,
      },
    ],
  };

  const campaignDayWiseReport = {
    isLoading: campaignReportDayWiseResponse?.isLoading,
    isDataEmpty: _.isUndefined(campaignReportDayWiseResponse?.data?.data),
    data: campaignReportDayWiseResponse?.data?.data?.map((x) => {
      const totalRevenue =
        (x?.orderSources?.agent?.value ?? 0) +
        (x?.orderSources?.customer?.value ?? 0) +
        (x?.orderSources?.sales?.value ?? 0) +
        (x?.orderSources?.campaign?.value ?? 0);
      return {
        date: x?.dateRange ? formatDateRange(x?.dateRange) : '-',
        fieldTeam: x?.orderSources?.sales?.value
          ? x?.orderSources?.sales?.value
          : 0,
        selfService:
          x?.orderSources?.agent?.value || x?.orderSources?.customer?.value
            ? (x?.orderSources?.agent?.value ?? 0) +
              (x?.orderSources?.customer?.value ?? 0)
            : 0,
        campaign: x?.orderSources?.campaign?.value
          ? x?.orderSources?.campaign?.value
          : 0,
        totalRevenue: totalRevenue,
      };
    }),
  };

  return {
    columns,
    kebabMenuOptions,
    campaignListResponse,
    pageSize,
    pageNo,
    openCalender,
    dateRange,
    setOpenCalender,
    getAllCampaignList,
    openCreateCampaign,
    setOpenCreateCampaign,
    getColor,
    isUserPermittedToCreateCampaign,
    successModal,
    setSuccessModal,
    campaignId,
    actionType,
    setActionType,
    revenueReportData,
    revenueBreakdownData,
    campaignDayWiseReport,
    publishNow,
    setPublishNow,
    searchKey,
    setCampaignId,
    updatePreferences,
    warningModal,
    setWarningModal,
    setViewCampaignGraph,
    viewCampaignGraph,
    selectedDraftCampaign,
    setSelectedDraftCampaign,
    campaignName,
    setCampaignName,
    campaignDescription,
    setCampaignDescription,
    createJourneyCampaign,
    botId,
    setBotId,
  };
};
