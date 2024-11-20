import { useCallback, useEffect, useState } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { campaignConfig } from '../config/campaign';
import { KebabMenuCampaignProps, KebabMenuProps } from '@zonofi/zo-components';
import { CFA_COMMERCE_APP_ROUTES, SHARED_SVGS } from '@zonofi/shared';

import {
  ListInputItemOptions,
  getAppliedFilters,
  getPaginationKey,
  getSearchActiveScreen,
  getSearchKey,
  getSelectedFilterIds,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllCampaignsQuery,
  useLazyGetCampaignFiltersQuery,
} from '@zonofi/seller-rtk-store';
import { debounce, isEmpty } from 'lodash';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';

export const useCampaingScreen = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const pagination = useAppSelector(getPaginationKey);
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];
  const navigate = useNavigate();
  const [openCalender, setOpenCalender] = useState(false);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);
  const [getCampaignList, campaignListResponse] = useLazyGetAllCampaignsQuery();
  const [getCampaignFilters] = useLazyGetCampaignFiltersQuery();
  const activeSearchScreen = useAppSelector(getSearchActiveScreen);
  const columns = useReactTableCell(
    campaignConfig,
    () => {},
    '',
    () => {},
    ''
  );
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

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
        onClick: (campaignId) => {
          // onPublish()
          // navigate(
          //   `${CFA_COMMERCE_APP_ROUTES.CAMPAIGN_DETAILS}?id=${campaignId}`
          // )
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
        onClick: (campaignId) => {
          // onPublish()
          // navigate(
          //   `${CFA_COMMERCE_APP_ROUTES.CAMPAIGN_DETAILS}?id=${campaignId}`
          // )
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
    const status = getSelectedIds(ListInputItemOptions.campaignStatus)[0];
    getCampaignList({
      sellerWorkspaceId: workspaceId,
      workspaceId: workspaceId,
      params: {
        pageNo: pageNo,
        pageSize: pageSize,
        ...(status ? { status } : {}),
        startDate: !isEmpty(selectedDateFilters)
          ? moment(dateSelectionRange.startDate).format('YYYY-MM-DD')
          : '',
        endDate: !isEmpty(selectedDateFilters)
          ? moment(dateSelectionRange.endDate).format('YYYY-MM-DD')
          : '',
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
  });

  useEffect(() => {
    getAllCampaignList();
  }, [pageNo, pageSize, dateSelectionRange, appliedFilters]);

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
