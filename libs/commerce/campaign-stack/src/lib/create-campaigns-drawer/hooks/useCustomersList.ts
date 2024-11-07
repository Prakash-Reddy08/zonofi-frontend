import { useReactTableCell } from '@zonofi/seller-utilities';
import { customersList } from '../configs/customers';
import { SHARED_SVGS } from '@zonofi/shared';
import {
  getPaginationKey,
  getSearchKey,
  getWorkspace,
  useAppSelector,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useState } from 'react';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import { debounce } from 'lodash';

interface CustomersListHookProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
}

export const useCustomersList = (props: CustomersListHookProps) => {
  const { campaignData, onChange } = props;
  const { customersIds } = campaignData;
  const [FetchCustomerList, customersListResponse] =
    useLazyGetCustomerListQuery();
  const workspace = useAppSelector(getWorkspace);
  const pagination = useAppSelector(getPaginationKey);
  const searchKey = useAppSelector(getSearchKey);
  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);
  const checkboxData = {
    checkboxIcon:
      customersIds.length > 0
        ? customersIds.length === customersListResponse?.data?.customers?.length
          ? SHARED_SVGS.CheckBoxZonoBlue
          : SHARED_SVGS.Neutral
        : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {
      if (
        customersIds.length === customersListResponse.data?.customers?.length
      ) {
        onChange('customersIds', []);
      } else {
        const data = customersListResponse?.data?.customers?.map(
          (item) => item.id
        );
        onChange('customersIds', data);
      }
    },
  };

  const getStatus = (status: string) => {
    switch (status) {
      case 'N':
        return {
          text: 'Locked',
          bgColor: '#fdf3ec',
          fontColor: '#F08943',
        };
      default:
        return {
          text: 'Unlocked',
          bgColor: '#4F9E521A',
          fontColor: '#4F9E52',
        };
    }
  };
  const columns = useReactTableCell(
    customersList,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  const getCustomerList = () => {
    FetchCustomerList({
      workspaceId: workspace.id,
      pageNo: pageNo,
      pageSize: pageSize,
    });
  };

  const debounceSearch = useCallback(
    debounce((searchKey) => {
      FetchCustomerList({
        workspaceId: workspace.id,
        searchKey: searchKey,
      });
    }, 1000),
    [searchKey]
  );

  useEffect(() => {
    getCustomerList();
  }, [pageNo, pageSize]);

  useEffect(() => {
    if (searchKey !== '') {
      debounceSearch(searchKey);
    }

    if (searchKey?.length === 0) {
      getCustomerList();
    }

    return () => {
      debounceSearch.cancel();
    };
  }, [searchKey]);

  return {
    columns,
    customersListResponse,
    pageNo,
    pageSize,
    setPageNo,
    setPageSize,
    getStatus,
  };
};
