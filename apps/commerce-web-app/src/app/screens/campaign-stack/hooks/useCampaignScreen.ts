import { useCallback, useEffect, useState } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { campaignConfig } from '../config/campaign';
import { KebabMenuProps } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';

import {
  getAppliedFilters,
  getPaginationKey,
  getSearchKey,
  getWorkspace,
  useAppSelector,
  useLazyGetAllCampaignsQuery,
} from '@zonofi/seller-rtk-store';
import { debounce, isEmpty } from 'lodash';
import moment from 'moment';

export const useCampaingScreen = () => {
  const workspace = useAppSelector(getWorkspace);
  const pagination = useAppSelector(getPaginationKey);
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];
  const [openCalender, setOpenCalender] = useState(false);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);
  const [getCampaignList, campaignListResponse] = useLazyGetAllCampaignsQuery();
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

  const kebabMenuOptions: KebabMenuProps = {
    options: [
      {
        text: 'Edit',
        onClick: () => {},
        icon: SHARED_SVGS.EditPencilIcon,
      },
      {
        text: 'Publish ',
        onClick: () => {},
        icon: SHARED_SVGS.CheckIcon,
      },
      {
        text: 'Copy Embedded Code',
        onClick: () => {},
        icon: SHARED_SVGS.Copy,
      },
      {
        text: 'Clone',
        onClick: () => {},
        icon: SHARED_SVGS.CloneIcon,
      },
      {
        text: 'Delete',
        onClick: () => {},
        icon: SHARED_SVGS.DeleteIcon,
      },
      {
        text: 'Share',
        onClick: () => {},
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
    getCampaignList({
      sellerWorkspaceId: workspace.id,
      workspaceId: workspace.id,
      params: {
        pageNo: pageNo,
        pageSize: pageSize,
        startDate: !isEmpty(selectedDateFilters)
          ? moment(dateSelectionRange.startDate).format('YYYY-MM-DD')
          : '',
        endDate: !isEmpty(selectedDateFilters)
          ? moment(dateSelectionRange.endDate).format('YYYY-MM-DD')
          : '',
      },
    });
  };

  const debounceSearch = useCallback(
    debounce((searchKey) => {
      getCampaignList({
        workspaceId: workspace.id,
        sellerWorkspaceId: workspace.id,
        params: {
          searchKeyword: searchKey,
        },
      });
    }, 1000),
    [searchKey]
  );

  useEffect(() => {
    getAllCampaignList();
  }, [pageNo, pageSize, dateSelectionRange]);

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
