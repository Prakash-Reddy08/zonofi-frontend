import {
  useGetIsUserPermitted,
  useReactTableCell,
} from '@zonofi/seller-utilities';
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
  MultiToastType,
  updateActionToastData,
  actionToastContent,
  ColumnKey,
  ColumnConfig,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useMemo, useState } from 'react';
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
    const stats = getSelectedIds(ListInputItemOptions.messageStatus)?.join(',');
    fetchCampaignCustomer({
      id: campaignId,
      ...(searchKey ? { searchKey } : {}),
      workspaceId: workspace.id,
      pageNo: pageNo,
      pageSize,
      ...(stats ? { stats } : {}),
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

  const listInputItems = useMemo(() => {
    let messages =
      campaignCustomersResponse?.data?.data?.filter?.[0]?.options
        ?.map((x) => {
          return {
            id: x?.name,
            text: normalizeString(x?.name),
            imgUrl: SHARED_SVGS.ErrorIcon,
          };
        })
        ?.filter(
          (x) =>
            !(x?.id === CampaignMessageEnum.MESSAGE_SEEN) &&
            !(x?.id === CampaignMessageEnum.MESSAGE_DELIVERED) &&
            !(x?.id === CampaignMessageEnum.MESSAGE_SENT)
        ) ?? [];
    if (
      campaignCustomersResponse?.data?.data?.filter?.[0]?.options?.some(
        (x) =>
          x?.name === CampaignMessageEnum.MESSAGE_SEEN ||
          x?.name === CampaignMessageEnum.MESSAGE_DELIVERED ||
          x?.name === CampaignMessageEnum.MESSAGE_SENT
      )
    ) {
      messages = [
        ...messages,
        {
          id: CampaignMessageEnum.MESSAGE_DELIVERED,
          text: 'Success',
          imgUrl: SHARED_SVGS.RightBlue,
        },
      ];
    }

    return [
      {
        key: ListInputItemOptions.messageStatus,
        showDropdown: false,
        expanded: true,
        multiSelection: true,
        textWithImage: true,
        options: [
          {
            id: CampaignMessageEnum.MESSAGE_SEEN,
            text: 'Impressions',
            imgUrl: SHARED_SVGS.ViewIcon,
          },
          {
            id: CampaignMessageEnum.engaged,
            text: 'Engaged',
            imgUrl: SHARED_SVGS.Click,
          },
          {
            id: CampaignMessageEnum.ordered,
            text: 'Ordered',
            imgUrl: SHARED_SVGS.OrderIcon_,
          },
        ],
        secondaryOptionsHeader: 'SENT',
        secondaryOptions: messages,
      },
    ];
  }, [campaignCustomersResponse]);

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
    if (activeSearchScreen === 'campaignCustomers') {
      getCustomerList(searchKey);
    } else if (
      activeSearchScreen === 'campaignCustomers' ||
      searchKey?.length === 0
    ) {
      getCustomerList();
    }
  }, [searchKey]);

  useEffect(() => {
    if (removeCustomerFromCampaignResponse?.isSuccess) {
      const actionToastContentData = actionToastContent({
        actionPerformed: 'deleted',
        entity: 'customers',
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description: actionToastContentData.description,
          type: MultiToastType.SUCCESS,
        })
      );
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
        title: (
          index + (campaignCustomersResponse?.data?.data?.startRecord || 1)
        )?.toString(),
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
            <CustomSvg
              svg={SHARED_SVGS.RightIcon}
              colors={{
                fill: '#2ABB7F',
              }}
              height={20}
              width={20}
            />
            <GetString
              text={
                item?.metric?.MESSAGE_SENT?.description ||
                item?.metric?.MESSAGE_DELIVERED?.description
              }
              fontStyle="regular"
              fontSize="10px"
              fontColor="#2ABB7F"
            />
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {renderErrorIcon()}
            <TexWithTruncate
              title={
                (item?.metric?.NUMBER_ERROR &&
                  normalizeString(CampaignMessageEnum.NUMBER_ERROR)) ||
                (item?.metric?.SETUP_ERROR &&
                  normalizeString(CampaignMessageEnum.SETUP_ERROR)) ||
                (item?.metric?.RATE_LIMIT_HIT &&
                  normalizeString(CampaignMessageEnum.RATE_LIMIT_HIT)) ||
                (item?.metric?.SYSTEM_ERROR &&
                  normalizeString(CampaignMessageEnum.SYSTEM_ERROR)) ||
                (item?.metric?.SPAM_RATE_LIMIT_HIT &&
                  normalizeString(CampaignMessageEnum.SPAM_RATE_LIMIT_HIT)) ||
                (item?.metric?.TOO_MANY_REQUEST &&
                  normalizeString(CampaignMessageEnum.TOO_MANY_REQUEST)) ||
                (item?.metric?.CATALOGUE_NOT_FOUND &&
                  normalizeString(CampaignMessageEnum.CATALOGUE_NOT_FOUND)) ||
                (item?.metric?.CATALOGUE_NOT_LINKED &&
                  normalizeString(CampaignMessageEnum.CATALOGUE_NOT_LINKED)) ||
                (item?.metric?.INVALID_HEADER &&
                  normalizeString(CampaignMessageEnum.INVALID_HEADER)) ||
                (item?.metric?.INVALID_PARAM &&
                  normalizeString(CampaignMessageEnum.INVALID_PARAM)) ||
                (item?.metric?.UNKNOWN_ERROR &&
                  normalizeString(CampaignMessageEnum.UNKNOWN_ERROR)) ||
                (item?.metric?.MISSING_PARAM &&
                  normalizeString(CampaignMessageEnum.MISSING_PARAM)) ||
                (item?.metric?.INVALID_PARAM_VALUE &&
                  normalizeString(CampaignMessageEnum.INVALID_PARAM_VALUE)) ||
                (item?.metric?.TEMPLATE_ERROR &&
                  normalizeString(CampaignMessageEnum.TEMPLATE_ERROR)) ||
                (item?.metric?.TEMPLATE_PARAM_ERROR &&
                  normalizeString(CampaignMessageEnum.TEMPLATE_PARAM_ERROR)) ||
                (item?.metric?.TEMPLATE_NOT_FOUND &&
                  normalizeString(CampaignMessageEnum.TEMPLATE_NOT_FOUND)) ||
                (item?.metric?.TEMPLATE_TEXT_TOO_LONG &&
                  normalizeString(
                    CampaignMessageEnum.TEMPLATE_TEXT_TOO_LONG
                  )) ||
                (item?.metric?.INCAPABLE_RECIPIENT &&
                  normalizeString(CampaignMessageEnum.INCAPABLE_RECIPIENT)) ||
                (item?.metric?.INVALID_RECIPIENT &&
                  normalizeString(CampaignMessageEnum.INVALID_RECIPIENT)) ||
                (item?.metric?.RECIPIENT_BLOCKED &&
                  normalizeString(CampaignMessageEnum.RECIPIENT_BLOCKED)) ||
                (item?.metric?.UNSUPPORTED_MESSAGE &&
                  normalizeString(CampaignMessageEnum.UNSUPPORTED_MESSAGE)) ||
                (item?.metric?.INVALID_REQUEST &&
                  normalizeString(CampaignMessageEnum.INVALID_REQUEST)) ||
                (item?.metric?.INVALID_TEMPLATE_NAMESPACE &&
                  normalizeString(
                    CampaignMessageEnum.INVALID_TEMPLATE_NAMESPACE
                  )) ||
                (item?.metric?.MEDIA_DOWNLOAD_ERROR &&
                  normalizeString(CampaignMessageEnum.MEDIA_DOWNLOAD_ERROR)) ||
                (item?.metric?.MEDIA_UPLOAD_ERROR &&
                  normalizeString(CampaignMessageEnum.MEDIA_UPLOAD_ERROR)) ||
                (item?.metric?.MEDIA_UPLOAD_ERROR &&
                  normalizeString(CampaignMessageEnum.MEDIA_UPLOAD_ERROR)) ||
                (item?.metric?.MESSAGE_EXPIRED &&
                  normalizeString(CampaignMessageEnum.MESSAGE_EXPIRED)) ||
                (item?.metric?.MESSAGE_PENDING_TOO_LONG &&
                  normalizeString(
                    CampaignMessageEnum.MESSAGE_PENDING_TOO_LONG
                  )) ||
                (item?.metric?.MESSAGE_TOO_LONG &&
                  normalizeString(CampaignMessageEnum.MESSAGE_TOO_LONG)) ||
                (item?.metric?.WEBHOOK_ERROR &&
                  normalizeString(CampaignMessageEnum.WEBHOOK_ERROR)) ||
                (item?.metric?.SECTION_COUNT_ERROR &&
                  normalizeString(CampaignMessageEnum.SECTION_COUNT_ERROR)) ||
                (item?.metric?.ROWS_COUNT_ERROR &&
                  normalizeString(CampaignMessageEnum.ROWS_COUNT_ERROR)) ||
                (item?.metric?.PRODUCT_COUNT_ERROR &&
                  normalizeString(CampaignMessageEnum.PRODUCT_COUNT_ERROR)) ||
                (item?.metric?.CATALOGUE_NOT_FOUND &&
                  normalizeString(CampaignMessageEnum.CATALOGUE_NOT_FOUND)) ||
                (item?.metric?.CATALOGUE_NOT_LINKED &&
                  normalizeString(CampaignMessageEnum.CATALOGUE_NOT_LINKED)) ||
                (item?.metric?.MISSING_PRODUCT &&
                  normalizeString(CampaignMessageEnum.MISSING_PRODUCT)) ||
                (item?.metric?.PRODUCT_NOT_FOUND &&
                  normalizeString(CampaignMessageEnum.PRODUCT_NOT_FOUND)) ||
                (item?.metric?.PRODUCT_COMPLIANCE_ERROR &&
                  normalizeString(
                    CampaignMessageEnum.PRODUCT_COMPLIANCE_ERROR
                  )) ||
                (item?.metric?.MISSING_COMPLIANCE &&
                  normalizeString(CampaignMessageEnum.MISSING_COMPLIANCE)) ||
                (item?.metric?.CHAR_POLICY_VIOLATION &&
                  normalizeString(CampaignMessageEnum.CHAR_POLICY_VIOLATION)) ||
                (item?.metric?.RESTRICTED_BY_META &&
                  normalizeString(CampaignMessageEnum.RESTRICTED_BY_META)) ||
                (item?.metric?.CHAR_POLICY_VIOLATION &&
                  normalizeString(CampaignMessageEnum.CHAR_POLICY_VIOLATION)) ||
                (item?.metric?.REENGAGEMENT_ERROR &&
                  normalizeString(CampaignMessageEnum.REENGAGEMENT_ERROR)) ||
                ''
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

  const isUserPermittedToEditCampaign = useGetIsUserPermitted([
    'campaign_write',
  ]);

  const getFilteredCustomersList = () => {
    const filteredList = { ...customersList };
    if (!isUserPermittedToEditCampaign) {
      delete filteredList.actions;
    }
    return filteredList;
  };

  const columns = useReactTableCell(
    getFilteredCustomersList() as Record<ColumnKey, ColumnConfig>,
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
