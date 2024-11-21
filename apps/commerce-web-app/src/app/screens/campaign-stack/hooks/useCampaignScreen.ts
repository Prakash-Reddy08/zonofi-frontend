import { useCallback, useEffect, useState } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { campaignConfig } from '../config/campaign';
import { KebabMenuCampaignProps } from '@zonofi/zo-components';
import { CFA_COMMERCE_APP_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import {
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
  useCreateCampaignMutation,
} from '@zonofi/seller-rtk-store';
import { debounce, isEmpty } from 'lodash';
import moment from 'moment';

export const useCampaingScreen = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const pagination = useAppSelector(getPaginationKey);
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const appliedSiftFilters = useAppSelector(
    getAppliedFiltersByScreen(SiftScreenEnum.CAMPAIGN_LIST_SCREEN)
  );
  const { calendarInputItem } = appliedFilters;
  const selectedDateFilters = calendarInputItem
    ? Object.values(calendarInputItem).reduce(
        (acc, curr) => acc.concat(curr),
        []
      )
    : [];
  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();
  const [openCalender, setOpenCalender] = useState(false);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);
  const [getCampaignList, campaignListResponse] = useGetAllCampaignsMutation();
  const [getCampaignFilters] = useLazyGetCampaignFiltersQuery();
  const activeSearchScreen = useAppSelector(getSearchActiveScreen);
  const columns = useReactTableCell(
    campaignConfig,
    () => {},
    '',
    () => {},
    ''
  );
  const [campaignId, setCampaignId] = useState<string>();
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format()),
    endDate: new Date(moment().endOf('day').format()),
  });
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const navigate = useNavigate();
  const shareUrll = (campaignId: string) => {
    const shareUrl = encodeURIComponent(
      `https://stage.app.zono.money/campaign/lp/${campaignId}?auto-redirect=wa`
    );
    if (navigator.share) {
      navigator
        .share({
          url: `https://stage.app.zono.money/campaign/lp/${campaignId}?auto-redirect=wa`,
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

  useEffect(() => {
    if (createCampaignResponse?.isSuccess) {
      navigate(`${CFA_COMMERCE_APP_ROUTES.CAMPAIGN_DETAILS}?id=${campaignId}`);
    }
  }, [createCampaignResponse]);

  const onClickPublish = async (
    campaignId: string,
    campaignName: string,
    campaignDescription: string,
    nowOrAll: 'sendNow' | 'sendAll'
  ) => {
    const formData = new FormData();

    formData.append('name', campaignName);
    formData.append('description', campaignDescription);
    //@ts-ignore
    formData.append(nowOrAll, true);

    formData.append('id', campaignId);

    await createCampaign({
      workspaceId,
      sellerWorkspaceId: workspaceId,
      body: formData,
    });
  };

  const kebabMenuOptions: KebabMenuCampaignProps = {
    options: [
      // {
      //   text: 'Edit',
      //   onClick: (campaignId) => {
      //     navigate(
      //       `${CFA_COMMERCE_APP_ROUTES.CAMPAIGN_DETAILS}?id=${campaignId}`
      //     );
      //   },
      //   icon: SHARED_SVGS.EditPencilIcon,
      // },
      {
        text: 'Resend ',
        onClick: (campaignId, campaignName, campaignDescription) => {
          setCampaignId(campaignId);
          onClickPublish(
            campaignId,
            campaignName,
            campaignDescription,
            'sendAll'
          );
        },
        icon: SHARED_SVGS.CheckIcon,
      },
      // {
      //   text: 'Copy Embedded Code',
      //   onClick: () => {},
      //   icon: SHARED_SVGS.Copy,
      // },
      // {
      //   text: 'Clone',
      //   onClick: () => {},
      //   icon: SHARED_SVGS.CloneIcon,
      // },
      // {
      //   text: 'Delete',
      //   onClick: () => {},
      //   icon: SHARED_SVGS.DeleteIcon,
      // },
      {
        text: 'Share',
        onClick: (campaignId: string) => {
          shareUrll(campaignId);
        },
        icon: SHARED_SVGS.ShareIcon,
      },
    ],
    optionsForNotPublished: [
      // {
      //   text: 'Edit',
      //   onClick: (campaignId) => {
      //     navigate(
      //       `${CFA_COMMERCE_APP_ROUTES.CAMPAIGN_DETAILS}?id=${campaignId}`
      //     );
      //   },
      //   icon: SHARED_SVGS.EditPencilIcon,
      // },
      {
        text: 'Publish ',
        onClick: (campaignId, campaignName, campaignDescription) => {
          setCampaignId(campaignId);
          onClickPublish(
            campaignId,
            campaignName,
            campaignDescription,
            'sendAll'
          );
        },

        icon: SHARED_SVGS.CheckIcon,
      },
      // {
      //   text: 'Copy Embedded Code',
      //   onClick: () => {},
      //   icon: SHARED_SVGS.Copy,
      // },
      // {
      //   text: 'Clone',
      //   onClick: () => {},
      //   icon: SHARED_SVGS.CloneIcon,
      // },
      // {
      //   text: 'Delete',
      //   onClick: () => {},
      //   icon: SHARED_SVGS.DeleteIcon,
      // },
      {
        text: 'Share',
        onClick: (campaignId: string) => {
          shareUrll(campaignId);
        },
        icon: SHARED_SVGS.CheckIcon,
      },
    ],
  };

  const getColor = (status: string) => {
    if (status === 'Not Published') {
      return {
        bgColor: '#fdf3ec',
        fontColor: '#F08943',
      };
    }

    return { bgColor: '#4F9E521A', fontColor: '#4F9E52' };
  };

  const getAllCampaignList = () => {
    const customerId = getSelectedIds(
      ListInputItemOptions.campaignCustomers
    )[0];
    const status = appliedSiftFilters?.campaignStatus;
    const startDate = selectedDateFilters?.[0]
      ? dateSelectionRange?.startDate
      : moment().subtract(30, 'days').toDate();
    const endDate = selectedDateFilters?.[0]
      ? dateSelectionRange?.endDate
      : moment().toDate();

    getCampaignList({
      sellerWorkspaceId: workspaceId,
      workspaceId: workspaceId,
      body: {
        status: status,
      },
      params: {
        pageNo: pageNo,
        pageSize: pageSize,
        ...(!isEmpty(selectedDateFilters)
          ? {
              startDate: moment(startDate).format().toString(),
              endDate: moment(endDate).endOf('day').format().toString(),
            }
          : {}),
        ...(customerId ? { customerId } : {}),
      },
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
    getAllCampaignList();
  }, [pageNo, pageSize, JSON.stringify(appliedSiftFilters)]);

  useEffect(() => {
    if (searchKey !== '') {
      debounceSearch(searchKey);
    }

    if (searchKey?.length === 0) {
      if (activeSearchScreen === 'campaignScreen') {
        getAllCampaignList();
      }
    }

    return () => {
      debounceSearch.cancel();
    };
  }, [searchKey]);

  useEffect(() => {
    dispatch(clearAppliedFilter);
  }, []);

  return {
    columns,
    openDrawer,
    kebabMenuOptions,
    campaignListResponse,
    pageSize,
    pageNo,
    openCalender,
    dateSelectionRange,
    setDateSelectionRange,
    setOpenCalender,
    getAllCampaignList,
    setPageNo,
    setPageSize,
    setOpenDrawer,
    getColor,
  };
};
