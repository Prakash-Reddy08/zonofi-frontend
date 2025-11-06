import {
  ColumnConfig,
  CustomerData,
  DeleteStatusEnum,
  dispatch,
  getAppliedFilters,
  getSearchKey,
  getWorkspaceId,
  InputItem,
  ListInputItemOptions,
  StringInputItemOptions,
  TreeInput,
  TreeInputItemOptions,
  updateSearchKey,
  useAppSelector,
  useLazyDataFlushQuery,
  useLazyGetCustomerFilterQuery,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { Avatar, SHARED_SVGS, Tooltip } from '@zonofi/shared';
import React, { useState } from 'react';
import _ from 'lodash';
import { GetString } from '@zonofi/zo-components';
import { titleTruncate } from '@zonofi/common';
import { triggerToastMessage } from '../../trigger-toast-msg/triggr-toast-msg';

interface UseIndividualCustomersDeletionProps {
  type: DeleteStatusEnum;
}

export const useIndividualCustomersDeletion = ({
  type,
}: UseIndividualCustomersDeletionProps) => {
  const [pageNo, setPageNo] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  const [selectedList, setSelectedList] = useState<CustomerData[]>([]);

  const [deleteSelectedCustomer, deleteSelectedCustomerResponse] =
    useLazyDataFlushQuery();
  const [customerFilter] = useLazyGetCustomerFilterQuery();
  const [customerDetails, setCustomerDetails] = useState<CustomerData[]>([]);
  console.log(customerDetails, 'customerDetails');
  const [isLoading, setLoading] = useState<boolean>(false);
  const [FetchCustomerList, customersListResponse] =
    useLazyGetCustomerListQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [showSelect, setShowSelect] = useState<boolean>(false);

  const appliedFilters = useAppSelector(getAppliedFilters);
  const searchKeyText = useAppSelector(getSearchKey);

  const onboardingStatus =
    appliedFilters?.listInputItem &&
    appliedFilters?.listInputItem[
      ListInputItemOptions.onboardingStatus
    ]?.filter((x) => x.selected)?.[0]?.id;

  const customerCode =
    appliedFilters?.stringInputItem &&
    appliedFilters?.stringInputItem[StringInputItemOptions.customerCode];

  const mobileNumber =
    appliedFilters?.stringInputItem &&
    appliedFilters?.stringInputItem[StringInputItemOptions.mobileNumber];
  const selectedFilters =
    (appliedFilters?.listInputItem &&
      Object.entries(appliedFilters?.listInputItem)) ||
    [];
  const findStatus = selectedFilters.find((x) => x[0] === 'Status');
  const selectedStatus = !_.isUndefined(findStatus) ? findStatus[1] : [];

  const statusCode: InputItem[] =
    (appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[
        ListInputItemOptions.customerStatus
      ]?.filter((x) => x.selected)) ??
    [];
  let isActive;
  let statusArray: boolean[] = [];
  statusCode?.forEach((x) => {
    if (x.value === 'Unlocked') {
      statusArray = [...statusArray, true];
    } else if (x.value === 'Locked') {
      statusArray = [...statusArray, false];
    }
  });

  if (statusArray?.length > 0) {
    const regexPattern = new RegExp('true');
    isActive = regexPattern.test(statusArray.join('')) ? 1 : 0;
  }
  const formatAddress = (obj: any) => {
    let addr: any = {};
    try {
      addr = JSON.parse(obj.physicalAddress || '{}');
    } catch (e) {
      console.warn('Invalid physicalAddress JSON:', e);
    }

    const parts = [];
    if (addr?.address1) parts.push(addr?.address1);
    if (addr?.address2) parts.push(addr?.address2);
    if (obj?.cityName) parts.push(obj?.cityName);
    if (obj?.postalCode) {
      // take first 5 chars of postalCode
      parts?.push(obj?.postalCode?.toString().substring(0, 5));
    }

    return parts?.join(', ');
  };

  const buildData = async (clearSearch: boolean = false) => {
    let payloadObj: any = {
      workspaceId: workspaceId,
      includeCustomerGroupAssignments: 1,
      includeWorkspaceMembers: 1,
      includeTeamCustomersMapping: true,
      pageNo: pageNo,
      pageSize: pageSize,
      includeTeamCustomerCount: true,
    };

    const selectedCustomers: InputItem[] =
      (appliedFilters?.listInputItem &&
        appliedFilters?.listInputItem[ListInputItemOptions.customers]?.filter(
          (x) => x.selected
        )) ??
      [];

    const selectedRoutes: InputItem[] =
      (appliedFilters?.listInputItem &&
        appliedFilters?.listInputItem[ListInputItemOptions.groups]?.filter(
          (x) => x.selected
        )) ??
      [];
    const selectedDivisions: InputItem[] =
      (appliedFilters?.listInputItem &&
        appliedFilters?.listInputItem[ListInputItemOptions.divisions]?.filter(
          (x) => x.selected
        )) ??
      [];

    const selectedCFAList: InputItem[] =
      (appliedFilters?.listInputItem &&
        appliedFilters?.listInputItem[ListInputItemOptions.cfa]?.filter(
          (x) => x.selected
        )) ??
      [];

    const selectRoutes =
      (appliedFilters?.treeInputItem &&
        getSelectedPaths(
          appliedFilters?.treeInputItem[TreeInputItemOptions.threadRoutes] || []
        )) ||
      [];

    const selectDynamicSegments =
      (appliedFilters?.treeInputItem &&
        getSelectedPaths(
          appliedFilters?.treeInputItem[
            TreeInputItemOptions.threadDynamicSegments
          ] || []
        )) ||
      [];

    const selectedSegment =
      (appliedFilters?.treeInputItem &&
        getSelectedPaths(
          appliedFilters?.treeInputItem[TreeInputItemOptions.threadSegments] ||
            []
        )) ||
      [];
    const customerLifecycle =
      (appliedFilters?.treeInputItem &&
        getSelectedPaths(
          appliedFilters?.treeInputItem[
            TreeInputItemOptions.threadCustomerLifeCycleGroups
          ] || []
        )) ||
      [];

    if (customerCode && customerCode?.length > 0) {
      payloadObj = { ...payloadObj, customerCodes: customerCode };
    }
    if (mobileNumber && mobileNumber?.length > 0) {
      payloadObj = { ...payloadObj, mobileNumbers: mobileNumber };
    }

    if (selectedRoutes?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customerGroupIds: selectedRoutes.map((x) => x.id),
      };
    }
    if (customerLifecycle?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customerLifeCycleGroups: customerLifecycle,
      };
    }
    if (selectRoutes?.length > 0) {
      payloadObj = {
        ...payloadObj,
        routes: selectRoutes,
      };
    }
    if (selectDynamicSegments?.length > 0) {
      payloadObj = {
        ...payloadObj,
        dynamicSegments: selectDynamicSegments,
      };
    }
    if (selectedSegment?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customer_segment: selectedSegment,
      };
    }
    if (selectedCustomers?.length > 0) {
      payloadObj = {
        ...payloadObj,
        inviteIds: selectedCustomers.map((x) => x.id),
      };
    }
    if (selectedDivisions?.length > 0) {
      payloadObj = {
        ...payloadObj,
        divisionIds: selectedDivisions.map((x) => x.id),
      };
    }
    if (selectedCFAList?.length > 0) {
      payloadObj = {
        ...payloadObj,
        cfaIds: selectedCFAList.map((x) => x?.id),
      };
    }

    if (searchKeyText && searchKeyText?.length > 0 && !clearSearch) {
      payloadObj = { ...payloadObj, searchKey: searchKeyText };
    }
    if (statusArray?.length > 0) {
      payloadObj = { ...payloadObj, isActive };
    }

    if (onboardingStatus) {
      payloadObj = { ...payloadObj, onboardingStatus };
    }

    await FetchCustomerList(payloadObj);
  };

  const handleClearSelection = () => {
    dispatch(updateSearchKey(''));
    buildData(true);
  };

  const getCustomerData = () => {
    const filterCustomerDetails =
      type === DeleteStatusEnum.INDIVIDUALCUSTOMER && !showSelect
        ? customerDetails
        : selectedList;

    return filterCustomerDetails?.map((item, index) => {
      const address = formatAddress({
        physicalAddress: item?.physicalAddress,
        postalCode: item?.postalCode,
        cityName: item?.cityName,
      });
      const isLocked = item.isActive === 0;
      return {
        customerName: {
          title: (
            <div className="campaign-customer-list-avatar-name">
              <Avatar size={32} title={item.companyName} cfa={true} />
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}
              >
                <GetString text={item.companyName || 'NA'} fontColor="#000" />
                <GetString
                  text={`${item.name} | ${item.phone ? `+${item.phone}` : ''}`}
                  fontColor="#8C8C8C"
                  fontSize="12px"
                />
              </div>
            </div>
          ),

          image: (type === DeleteStatusEnum.INDIVIDUALCUSTOMER ||
            type === DeleteStatusEnum.INDIVIDUALPRODUCT) && (
            <img
              src={
                selectedList.some((sel) => sel.id === item.id)
                  ? SHARED_SVGS.CheckBoxBlueSVG
                  : SHARED_SVGS.UncheckedBox
              }
              alt=""
              width="15px"
              height="15px"
              style={{
                paddingRight: '12px',
                cursor: selectedList?.some((sel) => sel.id === item.id)
                  ? 'default'
                  : 'pointer',
              }}
              onClick={() => {
                const isSelected = selectedList.some(
                  (sel) => sel.id === item.id
                );

                if (isSelected) {
                  // Deselect this item
                  const newSelectedList = selectedList.filter(
                    (sel) => sel.id !== item.id
                  );
                  setSelectedList(newSelectedList);
                } else {
                  // Select this item
                  setSelectedList([...selectedList, item]);
                }
              }}
            />
          ),
        },

        customerAddress:
          address?.length > 39 ? (
            <Tooltip
              title={address}
              componentsProps={{
                tooltip: {
                  sx: {
                    fontSize: '12px',
                    padding: '5px 10px',
                  },
                },
              }}
            >
              <GetString text={titleTruncate(address ?? '', 40)} />
            </Tooltip>
          ) : (
            <GetString text={address} />
          ),
        customerStatus: (
          <div className="icon_section">
            <span
              title={isLocked ? 'Locked' : 'Unlocked'}
              className={`customer-status ${isLocked ? 'locked' : 'unlocked'}`}
            >
              <span className="customer-status-container">
                <img
                  src={
                    isLocked
                      ? SHARED_SVGS.LockIconNew
                      : SHARED_SVGS.UnLockIconNew
                  }
                  width={16}
                  height={16}
                  alt={isLocked ? 'Locked' : 'Unlocked'}
                />
                <span
                  className={`customer-status-container-text ${
                    isLocked ? 'locked' : 'unlocked'
                  } primary-font-regular`}
                >
                  {isLocked ? 'Locked' : 'Unlocked'}
                </span>
              </span>
            </span>
          </div>
        ),
      };
    });
  };

  const checkboxData = {
    checkboxIcon: (() => {
      const currentPageCustomers = customersListResponse?.data?.customers || [];

      if (!selectedList?.length) {
        return SHARED_SVGS.CheckBoxDefault;
      }

      // Count how many current page customers are selected
      const currentPageSelectedCount = currentPageCustomers.filter((cust) =>
        selectedList.some((sel) => sel.id === cust.id)
      ).length;

      if (currentPageSelectedCount === 0) {
        return SHARED_SVGS.CheckBoxDefault;
      }

      if (currentPageSelectedCount === currentPageCustomers.length) {
        return SHARED_SVGS.CheckBoxZonoBlue;
      }

      return SHARED_SVGS.Neutral;
    })(),
    handleCheckboxClick: () => {
      const currentPageCustomers = customersListResponse?.data?.customers || [];
      const allExist = currentPageCustomers.every((cust) =>
        selectedList?.some((sel) => sel.id === cust.id)
      );
      if (allExist) {
        // Deselect all customers on current page
        const newSelectedList = selectedList.filter(
          (sel) => !currentPageCustomers.some((cust) => cust.id === sel.id)
        );
        setSelectedList(newSelectedList);
      } else {
        // Select all customers on current page (avoid duplicates)
        const combinedList = [...selectedList, ...currentPageCustomers];
        const uniqueList = Array.from(
          new Map(combinedList.map((item) => [item.id, item])).values()
        );
        setSelectedList(uniqueList);
      }

      // const currentPageIds =
      //   customersListResponse?.data?.customers?.map((item) => item.id) || [];
      // if (currentPageIds?.every((id) => selectedIds?.includes(id))) {
      //   const newSelectedIds = selectedIds?.filter(
      //     (id) => !currentPageIds?.includes(id)
      //   );
      //   setSelectedIds(newSelectedIds ?? []);
      // } else {
      //   const newSelectedIds = Array.from(
      //     new Set([...selectedIds, ...currentPageIds])
      //   );
      //   setSelectedIds(newSelectedIds);
      // }
    },
  };

  React.useEffect(() => {
    if (deleteSelectedCustomerResponse?.isSuccess) {
      triggerToastMessage({
        message: `${selectedList?.length} Customers deleted scuccessfully`,
        type: 'success',
      });
      setSelectedList([]);
    } else if (deleteSelectedCustomerResponse?.isError) {
      triggerToastMessage({
        message: `Customers deletion failed`,
        type: 'error',
      });
    }
  }, [deleteSelectedCustomerResponse]);

  const onDeleteCustomers = async () => {
    const paramsPayload = {
      type: 'SELECTIVECUSTOMERS',
      sellerWorkspaceId: workspaceId,
    };
    deleteSelectedCustomer({
      body: {
        inviteIds: selectedList.map((item) => item.id) ?? [] ?? [],
      },
      params: paramsPayload,
    });
    dispatch(updateSearchKey(''));
  };
  const customerDeleteConfig: Record<any, ColumnConfig> = {
    customerName: {
      name: 'Firm Name',
      isCheckboxField:
        DeleteStatusEnum.INDIVIDUALCUSTOMER === type ? true : false,
      field: 'checkboxNavigate',
    },
    customerStatus: {
      name: 'Status',
    },
    customerAddress: {
      name: 'Address',
    },
  };
  const columns = useReactTableCell(
    customerDeleteConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  const onSearchSelectEnter = () => {
    console.log('enterSearch');
    buildData();
  };

  React.useEffect(() => {
    const params = {
      sellerWorkspaceId: workspaceId,
    };
    customerFilter(params);
  }, []);

  React.useEffect(() => {
    if (customersListResponse?.isSuccess) {
      setCustomerDetails(customersListResponse?.data?.customers || []);
    }
  }, [customersListResponse]);

  React.useEffect(() => {
    buildData();
  }, [pageNo, pageSize, Object.keys(appliedFilters)?.length && appliedFilters]);

  const customFilterList =
    type === DeleteStatusEnum.INDIVIDUALCUSTOMER
      ? {
          listInputItemOptions: [
            ListInputItemOptions.cfa,
            ListInputItemOptions.divisions,
            // ListInputItemOptions.groups,
            ListInputItemOptions.customerStatus,
          ],
          stringInputItemOptions: [
            StringInputItemOptions.customerCode,
            StringInputItemOptions.mobileNumber,
          ],
          treeInputItemOptions: [
            TreeInputItemOptions.threadRoutes,
            TreeInputItemOptions.threadSegments,
            TreeInputItemOptions.threadCustomerLifeCycleGroups,
            TreeInputItemOptions.threadDynamicSegments,
          ],
          //   sales: editIcon,
        }
      : {
          stringInputItemOptions: [StringInputItemOptions.skuCode],
          listInputItemOptions: [
            ListInputItemOptions.activeStatus,
            ListInputItemOptions.divisions,
            ListInputItemOptions.categories,
            ListInputItemOptions.ProductSegments,

            ListInputItemOptions.cfa,
          ],
          //   sales: salesView || cfaView,
        };
  return {
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    customFilterList,
    columns,
    customerDetails,
    isLoading,
    getCustomerData,
    selectedList,
    setSelectedList,
    onDeleteCustomers,
    onSearchSelectEnter,
    handleClearSelection,
    customersListResponse,
    showSelect,
    setShowSelect,
  };
};

export const getSelectedPaths = (
  data: TreeInput[],
  parentPath = ''
): string[] => {
  const results: string[] = [];

  data.forEach((item) => {
    const currentPath = parentPath ? `${parentPath}#${item.value}` : item.value;

    if (item.selected && (!item.TreeData || item.TreeData.length === 0)) {
      results.push(currentPath);
    }

    if (item.TreeData && item.TreeData.length > 0) {
      results.push(...getSelectedPaths(item.TreeData, currentPath));
    }
  });

  return results;
};
