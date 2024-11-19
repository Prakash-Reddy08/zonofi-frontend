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
  dispatch,
  updateSearchKey,
  getSearchActiveScreen,
  CampaignMessageStatus,
  ListInputItemOptions,
  StringInputItemOptions,
  getAppliedFilters,
  getSelectedFilterIds,
  CampaignMessageEnum,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useState } from 'react';
import { debounce, isError } from 'lodash';
import { useSearchParams } from 'react-router-dom';
import { CustomSvg, SHARED_SVGS, TexWithTruncate } from '@zonofi/shared';
import { getFormattedAmount } from '@zonofi/common';
import React from 'react';
import { GetString } from '@zonofi/zo-components';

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
  const activeSearchScreen = useAppSelector(getSearchActiveScreen);
  const campaignId = params?.get('id') || '';
  const [filterTab, setFilterTab] = useState(0);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  const getCustomerList = (searchKey?: string) => {
    const status = getSelectedIds(ListInputItemOptions.messageStatus)?.join(
      ','
    );
    const Status = getSelectedIds(ListInputItemOptions.messageStatus)[0];
    fetchCampaignCustomer({
      id: campaignId,
      ...(searchKey ? { searchKey } : {}),
      workspaceId: workspace.id,
      pageNo: pageNo,
      pageSize,
      ...(Status ? { status } : {}),
      sellerWorkspaceId: workspace.id,
    });
  };

  const customerCode =
    appliedFilters?.stringInputItem &&
    appliedFilters?.stringInputItem[StringInputItemOptions.customerCode];

  const normalizeString = (str: string) => {
    return str
      .toLowerCase()
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const messageErrors = Object.values(CampaignMessageEnum)?.map((x) => ({
    id: x,
    text: normalizeString(x),
    imgUrl: SHARED_SVGS.ErrorIcon,
  }));

  const listInputItems = [
    {
      key: ListInputItemOptions.messageStatus,
      showDropdown: false,
      expanded: true,
      multiSelection: true,
      textWithImage: true,
      options: [
        {
          id: CampaignMessageStatus.IMPRESSIONS,
          text: 'Impressions',
          imgUrl: SHARED_SVGS.ViewIcon,
        },
        {
          id: CampaignMessageStatus.ENGAGED,
          text: 'Engaged',
          imgUrl: SHARED_SVGS.Click,
        },
        {
          id: CampaignMessageStatus.ORDERED,
          text: 'Ordered',
          imgUrl: SHARED_SVGS.OrderIcon_,
        },
      ],
      secondaryOptionsHeader: 'SENT',
      secondaryOptions: [
        {
          id: CampaignMessageStatus.SUCCESS,
          text: 'Success',
          imgUrl: SHARED_SVGS.RightBlue,
        },
        ...messageErrors,
      ],
    },
  ];

  const textInputsItems = [
    {
      key: StringInputItemOptions.customerCode,
      label: 'Customer Code',
      placeholderText: 'Enter series',
    },
    // {
    //   key: StringInputItemOptions.sellerName,
    //   label: 'Customer Name',
    //   placeholderText: 'Enter Firm',
    // },
  ];

  useEffect(() => {
    getCustomerList();
  }, [pageNo, pageSize, appliedFilters]);

  useEffect(() => {
    if (customerCode && customerCode?.length > 1) {
      getCustomerList(customerCode);
    }
  }, [customerCode]);

  useEffect(() => {
    if (
      searchKey &&
      searchKey?.length > 1 &&
      activeSearchScreen === 'campaignCustomers'
    ) {
      getCustomerList(searchKey);
    } else if (activeSearchScreen === 'campaignCustomers') {
      getCustomerList();
    }
  }, [searchKey]);

  useEffect(() => {
    if (removeCustomerFromCampaignResponse?.isSuccess) {
      getCustomerList();
    }
  }, [removeCustomerFromCampaignResponse]);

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

  const renderErrorIcon = () => (
    <img src={SHARED_SVGS?.ErrorIcon} style={{ height: 20, width: 20 }} />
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
        title:
          index + (campaignCustomersResponse?.data?.data?.startRecord || 1),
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
      sent:
        item?.metric?.MESSAGE_SENT || item?.metric?.MESSAGE_DELIVERED ? (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {renderTickIcon()}
            <GetString
              text={
                item?.metric?.MESSAGE_SENT?.description ||
                item?.metric?.MESSAGE_DELIVERED?.description
              }
              fontStyle="regular"
              fontSize="10px"
              fontColor="#8C8C8C"
            />
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {renderErrorIcon()}
            <TexWithTruncate
              title={
                item?.metric?.NUMBER_ERROR?.description ||
                item?.metric?.SETUP_ERROR?.description ||
                item?.metric?.RATE_LIMIT_HIT?.description ||
                item?.metric?.SYSTEM_ERROR?.description ||
                item?.metric?.SPAM_RATE_LIMIT_HIT?.description ||
                item?.metric?.TOO_MANY_REQUEST?.description ||
                item?.metric?.CATALOGUE_NOT_FOUND?.description ||
                item?.metric?.CATALOGUE_NOT_LINKED?.description ||
                item?.metric?.INVALID_HEADER?.description ||
                item?.metric?.INVALID_PARAM?.description ||
                item?.metric?.UNKNOWN_ERROR?.description ||
                item?.metric?.MISSING_PARAM?.description ||
                item?.metric?.INVALID_PARAM_VALUE?.description ||
                item?.metric?.TEMPLATE_ERROR?.description ||
                item?.metric?.TEMPLATE_PARAM_ERROR?.description ||
                item?.metric?.TEMPLATE_NOT_FOUND?.description ||
                item?.metric?.TEMPLATE_TEXT_TOO_LONG?.description ||
                item?.metric?.INCAPABLE_RECIPIENT?.description ||
                item?.metric?.INVALID_RECIPIENT?.description ||
                item?.metric?.RECIPIENT_BLOCKED?.description ||
                item?.metric?.UNSUPPORTED_MESSAGE?.description ||
                item?.metric?.INVALID_REQUEST?.description ||
                item?.metric?.INVALID_TEMPLATE_NAMESPACE?.description ||
                item?.metric?.MEDIA_DOWNLOAD_ERROR?.description ||
                item?.metric?.MEDIA_UPLOAD_ERROR?.description ||
                item?.metric?.MEDIA_UPLOAD_ERROR?.description ||
                item?.metric?.MESSAGE_EXPIRED?.description ||
                item?.metric?.MESSAGE_PENDING_TOO_LONG?.description ||
                item?.metric?.MESSAGE_TOO_LONG?.description ||
                item?.metric?.WEBHOOK_ERROR?.description ||
                item?.metric?.SECTION_COUNT_ERROR?.description ||
                item?.metric?.ROWS_COUNT_ERROR?.description ||
                item?.metric?.PRODUCT_COUNT_ERROR?.description ||
                item?.metric?.CATALOGUE_NOT_FOUND?.description ||
                item?.metric?.CATALOGUE_NOT_LINKED?.description ||
                item?.metric?.MISSING_PRODUCT?.description ||
                item?.metric?.PRODUCT_NOT_FOUND?.description ||
                item?.metric?.PRODUCT_COMPLIANCE_ERROR?.description ||
                item?.metric?.MISSING_COMPLIANCE?.description ||
                item?.metric?.CHAR_POLICY_VIOLATION?.description ||
                item?.metric?.RESTRICTED_BY_META?.description ||
                item?.metric?.CHAR_POLICY_VIOLATION?.description ||
                item?.metric?.REENGAGEMENT_ERROR?.description
              }
              truncateValue={36}
              color="#DD360C"
              fontSize={10}
            />
          </div>
        ),
      impressions: item?.metric?.MESSAGE_SEEN ? renderTickIcon() : '-',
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

  const handleKeyEnter = () => {};

  const customersData = {
    columns,
    pageNo,
    pageSize,
    setPageNo,
    setPageSize,
    startRecord: campaignCustomersResponse?.data?.data?.startRecord ?? 1,
    endRecord: campaignCustomersResponse?.data?.data?.endRecord ?? 20,
    totalRecords: campaignCustomersResponse?.data?.data?.totalItems ?? 0,
    isLoading: campaignCustomersResponse?.isLoading,
    isError: campaignCustomersResponse?.isError,
    onCancelSearch: () => dispatch(updateSearchKey('')),
    handleKeyEnter,
    columnData: getTableData(
      campaignCustomersResponse?.data?.data?.customers ?? []
    ),
    getCustomerList,
    selectedIds,
    setSelectedIds,
    customerIds:
      campaignCustomersResponse?.data?.data?.customers?.map(
        (x) => x?.inviteId
      ) ?? [],
    removeCustomer,
    listInputItems,
    textInputsItems,
    filterTab,
    setFilterTab,
    isSuccess: removeCustomerFromCampaignResponse?.isSuccess,
  };

  return {
    customersData,
  };
};
