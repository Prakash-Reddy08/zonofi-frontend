import { useReactTableCell } from '@zonofi/seller-utilities';
import { customersList } from '../configs/customers';
import {
  getPaginationKey,
  getSearchKey,
  getWorkspace,
  useAppSelector,
  useLazyGetCampaignCustomersQuery,
  CampaignCustomer,
  useRemoveCustomerFromCampaignMutation,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useState } from 'react';
import { debounce } from 'lodash';
import { useSearchParams } from 'react-router-dom';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { getFormattedAmount } from '@zonofi/common';
import React from 'react';

interface CustomersListProps {
  setWarningModal: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      heading: string;
      description: string;
      onClick: () => void;
    }>
  >;
}

export const useCustomersList = (props: CustomersListProps) => {
  const { setWarningModal } = props;
  const workspace = useAppSelector(getWorkspace);
  const pagination = useAppSelector(getPaginationKey);
  const searchKey = useAppSelector(getSearchKey);
  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [fetchCampaignCustomer, campaignCustomersResponse] =
    useLazyGetCampaignCustomersQuery();
  const [removeCustomerFromCampaign, removeCustomerFromCampaignResponse] =
    useRemoveCustomerFromCampaignMutation();
  const [params] = useSearchParams();

  const campaignId = params?.get('id') || '';

  const getCustomerList = () => {
    fetchCampaignCustomer({
      id: campaignId,
      workspaceId: workspace.id,
      pageNo: pageNo,
      pageSize,
      sellerWorkspaceId: workspace.id,
    });
  };

  const debounceSearch = useCallback(
    debounce((searchKey) => {
      //TODO
    }, 1000),
    [searchKey]
  );

  useEffect(() => {
    getCustomerList();
  }, [pageNo, pageSize]);

  useEffect(() => {
    if (removeCustomerFromCampaignResponse?.isSuccess) {
      getCustomerList();
    }
  }, [removeCustomerFromCampaignResponse]);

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

  const removeCustomer = (customerIds: string[]) => {
    removeCustomerFromCampaign({
      campaignId,
      sellerWorkspaceId: workspace.id,
      customerIds,
    });
  };

  const renderTickIcon = () => (
    <img src={SHARED_SVGS?.RightBlack} style={{ height: 20, width: 20 }} />
  );

  const selectedData =
    campaignCustomersResponse?.data?.data?.customers?.map((x) => x?.inviteId) ??
    [];

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? selectedData?.every((x) => selectedIds?.includes(x))
          ? SHARED_SVGS.CheckBoxBlueSVG
          : SHARED_SVGS.Neutral
        : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {
      if (selectedData?.every((x) => selectedIds?.includes(x))) {
        setSelectedIds(selectedIds?.filter((x) => !selectedData?.includes(x)));
      } else {
        selectedData && setSelectedIds([...selectedIds, ...selectedData]);
      }
    },
  };
  const getTableData = (data: CampaignCustomer[]) => {
    return data?.map((item, index) => ({
      sNo: {
        title: index,
        image: (
          <div
            onClick={() => {
              if (selectedIds?.includes(item?.inviteId)) {
                setSelectedIds(
                  selectedIds?.filter((x) => x !== item?.inviteId)
                );
              } else {
                setSelectedIds([...selectedIds, item?.inviteId]);
              }
            }}
            style={{
              paddingRight: 20,
              paddingLeft: 5,
              cursor: 'pointer',
            }}
          >
            <img
              src={
                selectedIds?.includes(item?.inviteId)
                  ? SHARED_SVGS.CheckBoxBlueSVG
                  : SHARED_SVGS.CheckBoxDefault
              }
              style={{
                height: 15,
                width: 15,
              }}
              alt=""
            />
          </div>
        ),
        isHyperLink: false,
        navigate: () => {},
        textOverflowLimit: 20,
      },
      customerCode: item?.customerCode ?? '-',
      customerName: {
        companyName: item?.firmName ?? '-',
        name: `${item?.firstName ?? '-'} • ${item?.phoneNumber ?? '-'}`,
        profilePic: '',
        status: '',
        isHyperLink: false,
        onClick: () => {},
        textStyle: { color: '#32A7E8' },
        textOverflowLimit: 25,
      },
      sent: item?.metric?.sent ? renderTickIcon() : '-',
      impressions: item?.metric?.impression ? renderTickIcon() : '-',
      engaged: item?.metric?.engaged ? renderTickIcon() : '-',
      ordered: item?.metric?.ordered ? renderTickIcon() : '-',
      roi: item?.totalReturn ? getFormattedAmount(item?.totalReturn) : '-',
      actions: (
        <div
          style={{ cursor: 'pointer' }}
          onClick={() => {
            setWarningModal({
              open: true,
              heading: `Delete Customer`,
              description: `${item?.firmName} customer will be removed from the campaign`,
              onClick: () => {
                removeCustomer([item?.inviteId]);
              },
            });
          }}
        >
          <CustomSvg
            svg={SHARED_SVGS?.DeleteIconComponent}
            colors={{
              fill: '#DD360C',
            }}
            height={20}
            width={20}
          />
        </div>
      ),
    }));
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

  const customersData = {
    columns,
    pageNo,
    pageSize,
    setPageNo,
    setPageSize,
    startRecord: campaignCustomersResponse?.data?.data?.startRecord,
    endRecord: campaignCustomersResponse?.data?.data?.endRecord,
    totalRecords: campaignCustomersResponse?.data?.data?.totalItems,
    columnData: getTableData(
      campaignCustomersResponse?.data?.data?.customers ?? []
    ),
    getCustomerList,
    selectedIds,
    setSelectedIds,
    customerIds: campaignCustomersResponse?.data?.data?.customers?.map(
      (x) => x?.inviteId
    ),
    removeCustomer,
  };

  return {
    customersData,
  };
};
