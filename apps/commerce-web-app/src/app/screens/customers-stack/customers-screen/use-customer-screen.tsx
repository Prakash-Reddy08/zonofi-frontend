import React, { useContext, useState, useEffect, useMemo } from 'react';
import './customer-screen.scss';
import { HeaderFeatures } from '@zonofi/seller-design-system';
import { ToastType } from '@zonofi/commerce-design-system';
import {
  CFA_COMMERCE_APP_ROUTES,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import { useLocation, useNavigate } from 'react-router-dom';
import { isEmpty } from 'lodash';
import { getConfigValue } from '@zonofi/common';
import {
  useGetIsUserPermitted,
  useUserViewPreferenceUtils,
} from '@zonofi/seller-utilities';
import _ from 'lodash';
import { fetchEventSource } from '@microsoft/fetch-event-source';
import { ZoAvatar } from '@zonofi/zo-components';
import { updateTourItemsThroughNormalFlow } from '@zonofi/seller-tour-stack';
import {
  getAppliedFilters,
  clearAppliedFilter,
  getConfigByTableKey,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerListQuery,
  useLazyGetCustomerListSearchQuery,
  dispatch,
  getNavigateFunctions,
  updateSearchKey,
  updateSearchActive,
  CustomerData,
  useLazySearchCustomerQuery,
  AssignedTeamMember as MemberList,
  useGetLoggedInUserType,
  InputItem,
  ListInputItemOptions,
  StringInputItemOptions,
  isOpenDrawerProps,
  useInitiateCustomerListDownloadMutation,
  showToast,
  ErrorVariants,
  getSelectedFilterIds,
  getToken,
  DownloadCustomerListRequest,
  DownloadGeneratedCustomerListResponse,
  ColumnConfig,
  getUserId,
  getActionToastData,
  updateActionToastDataVisibility,
  useLazyGetCustomerFilterQuery,
  TreeInputItemOptions,
  getActiveTourTooltipIndex,
  getIsTourActive,
  useGetCustomerOutstandingMutation,
  ScreenNameEnums,
  ColumnKey,
  updateMultipleColumnsState,
  getTourDataFromFirbase,
  TreeInput,
} from '@zonofi/seller-rtk-store';

interface SortBy {
  sortBy: string;
  sortDirection: string;
}

interface AssignedTeamMember {
  customerId: string;
  actionType: 'Remove' | 'Assign';
  name: string;
  memberList: MemberList[];
  customerCode?: string;
}

interface TostMsg {
  toast: boolean;
  toastType: ToastType;
  msg: string;
  title: string;
  extraComponents?: JSX.Element | null;
}

export const useCustomerScreen = () => {
  const [selectedRows, setSelectedRows] = useState<CustomerData[]>([]);
  const [selectedTab, setSelectedTab] = useState(0);
  const {
    userViewPreference,
    updatePreferences,
    getPreferences,
    getUserViewPreferenceResponse,
    pageNo,
  } = useUserViewPreferenceUtils(ScreenNameEnums.CUSTOMER_LIST);
  const location = useLocation();

  const parentPath = location.state && location.state.parentPath;
  const [showBulkUploadSuccessModal, setShowBulkUploadSuccessModal] =
    useState(false);
  const navigate = useNavigate();
  const currentTheme = useContext(ThemeContext);
  const actionToastData = useAppSelector(getActionToastData);
  const { theme } = currentTheme;
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [isCustomerDetailsDrawerOpen, setIsCustomerDetailsDrawerOpen] =
    useState(false);
  const [selectedId, setSelectedId] = useState('');
  const userId = useAppSelector(getUserId);

  const [endRecord, setEndRecord] = useState(0);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const [getCustomerList, response] = useLazyGetCustomerListQuery();
  const [formEdited, setFormEdited] = useState(false);
  const [getCustomerDetails, getCustomerDetailsResponse] =
    useLazySearchCustomerQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchText = useAppSelector(getSearchKey);
  const pricipalWorkspaceDetails = useAppSelector(getPrincipalWorkspaceDetails);
  const loggedInUser = useGetLoggedInUserType();
  const cfaView = ['cfa', 'sales'].includes(loggedInUser);

  const [openSelectionModal, setOpenSelectionModal] = useState(false);
  const navigateFunctions = useAppSelector(getNavigateFunctions);

  const editIcon = pricipalWorkspaceDetails?.type === 'S';
  const [fetchCustomerSearchList, customerSearchListRes] =
    useLazyGetCustomerListSearchQuery();
  const [customerFilter] = useLazyGetCustomerFilterQuery();
  const [fetchCustomerSearchEnterList, customerSearchEnterListRes] =
    useLazyGetCustomerListSearchQuery();
  const [isEmptyView, setIsEmptyView] = useState(false);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [sortBy, setSortBy] = useState('');
  const [updatedColumnConfig, setUpdatedColumnConfig] =
    useState<Record<any, ColumnConfig>>();
  const [bulkInvite, setBulkInvite] = useState(false);
  const [assignSegments, setAssignSegments] = useState(false);
  const [removeSegments, setRemoveSegments] = useState(false);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [selectedAction, setSelectedAction] = useState('');
  const [segmentDrawerType, setSegmentDrawerType] = useState<
    null | 'remove' | 'assign'
  >(null);
  const [tab, setTab] = useState(0);
  const [isSettingsHover, setIsSettingsHover] = useState<boolean>(false);

  const columnConfig = useAppSelector(getConfigByTableKey('customers'));
  const cfaColumnConfig = useAppSelector(getConfigByTableKey('cfaCustomers'));
  const cfaSelectCustomerConfig = useAppSelector(
    getConfigByTableKey('cfaSelectCustomer')
  );

  const currentTourStepIndex = useAppSelector(getActiveTourTooltipIndex);
  const isTourActive = useAppSelector(getIsTourActive);
  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);

  const accessToken = useAppSelector(getToken);
  const isCfaOrdersToManualOrderFlow =
    parentPath && parentPath === '/admin/orders';

  const isCfaReturnsToManualOrUploadReturnFlow =
    parentPath && parentPath === '/admin/returns';

  const [createReturnType, setCreateReturnType] = useState(
    isCfaReturnsToManualOrUploadReturnFlow
      ? location.pathname.includes('manual')
        ? 'manual'
        : 'upload'
      : ''
  );

  const [isOpenDrawer, setIsOpenDrawer] = useState<isOpenDrawerProps>({
    open: false,
    type: 'new',
  });
  const [isCustomFieldsDrawerOpen, setIsCustomFieldsDrawerOpen] =
    useState<boolean>(false);

  const [listData, setListData] = useState<any[]>([]);

  const isLedgerFlow = location.pathname.includes('ledgers/customers');

  /* ... assigned team members to customer related props   START ...*/
  const [openAddActionModal, setOpenAddActionModal] = React.useState(false);

  const [getCustomerOutstandingAPI, customerOutstandingResponse] =
    useGetCustomerOutstandingMutation();

  const additionalColumns = Object.keys(updatedColumnConfig || columnConfig)
    .filter((key) => (updatedColumnConfig || columnConfig)[key].isAdditional)
    .map((filteredKey) => ({
      ...(updatedColumnConfig || columnConfig)[filteredKey],
      key: filteredKey,
    }));

  const [assignedTeamMembers, setAssignedTeamMembers] =
    useState<AssignedTeamMember>({
      customerId: '',
      actionType: 'Remove',
      name: '',
      memberList: [],
    });

  const onPressAssignAction = (assignedMember: AssignedTeamMember) => {
    setAssignedTeamMembers({
      customerId: assignedMember.customerId,
      actionType: assignedMember.actionType,
      name: assignedMember?.name ?? '',
      memberList: assignedMember.memberList,
    });
    getCustomerDetails({
      workspaceId: workspaceId,
      inviteId: assignedMember.customerId?.toString(),
      customerCode: assignedMember?.customerCode,
      includeInactive: true,
      includeCFA: true,
      includeTeamMembers: true,
    });

    setOpenAddActionModal(true);
  };

  const [isOpenDownloads, setIsOpenDownloads] = useState(false);
  const [popup, setPopup] = useState<boolean>(false);
  const [createCustomerPopup, setCreateCustomerPopup] = useState(false);
  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
    extraComponents: null,
  });

  const [downloadCustomerListAPI, downloadCustomerListAPIResponse] =
    useInitiateCustomerListDownloadMutation();
  const { pageSize, additionalColumns: selectedAdditionalColumns } =
    useMemo(() => {
      const { pageNo, pageSize, additionalColumns } = userViewPreference;
      return {
        pageNo: pageNo || 1,
        pageSize: pageSize || 20,
        additionalColumns: additionalColumns || [],
      };
    }, [userViewPreference]);

  const updateCustomColumns = (customColumns: ColumnKey) => {
    let newColumns = [...selectedAdditionalColumns];
    if (newColumns.includes(customColumns)) {
      newColumns = newColumns.filter((column) => column !== customColumns);
    } else {
      newColumns.push(customColumns);
    }
    updatePreferences({
      additionalColumns: newColumns,
    });
  };

  const traverseTreeData = (data: TreeInput[]): string[] => {
    const selectedIds: string[] = [];

    data.forEach((item) => {
      if (item.selected && (!item.TreeData || item.TreeData?.length === 0)) {
        selectedIds.push(item.id);
      }
      if (item.TreeData && item.TreeData?.length > 0) {
        selectedIds.push(...traverseTreeData(item.TreeData));
      }
    });
    return selectedIds;
  };

  const toggleAssignedTeamMemberAction = () => {
    setAssignedTeamMembers((prev) => ({
      ...prev,
      actionType: prev.actionType === 'Remove' ? 'Assign' : 'Remove',
    }));
  };
  /* ... assigned team members to customer related END...*/
  const onSelectPage = (pageSize: number) => {
    console.log('calledUpdatePreferences');
    updatePreferences({ pageSize, pageNo: 1 });
  };

  const openCustomFieldsDrawer = () => {
    setIsCustomFieldsDrawerOpen(true);
    setPopup(false);
  };

  const closeCustomFieldsDrawer = () => {
    setIsCustomFieldsDrawerOpen(false);
  };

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

  const buildData = async (sortBy?: SortBy) => {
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
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.customers]?.filter(
        (x) => x.selected
      );

    const selectedRoutes: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.groups]?.filter(
        (x) => x.selected
      );
    const selectedDivisions: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.divisions]?.filter(
        (x) => x.selected
      );

    const selectRoutes =
      (appliedFilters?.treeInputItem &&
        traverseTreeData(
          appliedFilters?.treeInputItem[TreeInputItemOptions.threadRoutes] || []
        )) ||
      [];

    const selectedSegment =
      (appliedFilters?.treeInputItem &&
        traverseTreeData(
          appliedFilters?.treeInputItem[TreeInputItemOptions.threadSegments] ||
            []
        )) ||
      [];

    if (customerCode?.length > 0) {
      payloadObj = { ...payloadObj, customerCode: customerCode };
    }

    if (selectedRoutes?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customerGroupIds: selectedRoutes.map((x) => x.id),
      };
    }
    if (selectRoutes?.length > 0 || selectedSegment?.length > 0) {
      payloadObj = {
        ...payloadObj,
        routes: selectRoutes,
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

    if (mobileNumber?.length > 0) {
      payloadObj = { ...payloadObj, searchKey: mobileNumber };
    }
    if (searchText?.length > 0) {
      payloadObj = { ...payloadObj, searchKey: searchText };
    }
    if (statusArray?.length > 0) {
      payloadObj = { ...payloadObj, isActive };
    }

    if (onboardingStatus) {
      payloadObj = { ...payloadObj, onboardingStatus };
    }
    if (sortBy) {
      payloadObj = {
        ...payloadObj,
        sortBy: sortBy?.sortBy,
        sortDirection: sortBy?.sortDirection,
      };
    }
    if (cfaView) {
      payloadObj = {
        ...payloadObj,
        includeOrderCount: 1,
      };
    }
    const response = await getCustomerList(payloadObj);

    if (response) {
      // setSearchText('');

      setStartRecord(response.data?.startRecord);
      setEndRecord(response.data?.endRecord);
      setTotalCount(response.data?.totalCount);
    }
    if (
      (selectedCustomers?.length > 0 ||
        selectedRoutes?.length > 0 ||
        selectedDivisions?.length > 0 ||
        statusCode?.length > 0 ||
        onboardingStatus?.length > 0 ||
        customerCode?.length > 0 ||
        mobileNumber?.length > 0) &&
      response.data.customers.length === 0
    ) {
      setIsEmptyView(true);
    }
  };

  const getCustomerSearchList = async (eventType) => {
    const payloadObj = {
      workspaceId: workspaceId,
      includeCustomerGroupAssignments: 1,
      includeWorkspaceMembers: 1,
      ...(eventType === 'keyEnter' && cfaView ? { includeOrderCount: 1 } : {}),
      searchKey: searchText,
      includeTeamCustomersMapping: true,
    };
    if (eventType === 'searchTerm') {
      await fetchCustomerSearchList(payloadObj);
    } else {
      const res = fetchCustomerSearchEnterList(payloadObj);
      res.then((x) => {
        x.data?.customers && setIsSearchShow(true);
      });
    }
  };

  const getCustomerOutstanding = () => {
    const customerIdList = !isSearchShow
      ? response?.data?.customers?.map((customer) => customer?.id) || []
      : customerSearchEnterListRes?.data?.customers?.map(
          (customer) => customer?.id
        ) || [];
    if (!_.isEmpty(customerIdList)) {
      console.log(
        'calling getCustomerOutstandingAPI with customerIdList',
        customerIdList
      );
      const payload = {
        params: { sellerWorkspaceId: workspaceId },
        body: { customerIds: customerIdList, sellerworkspaceid: workspaceId },
      };
      console.log('payload : ', payload);
      getCustomerOutstandingAPI(payload);
    }
  };

  const handleKeyEnter = () => {
    updatePreferences({ pageNo: 1 });
    getCustomerSearchList('keyEnter');
  };

  const trimMobileNum = (customerData) =>
    customerData?.map((customer) => ({
      ...customer,
      phone: '+91 ' + customer?.phone?.slice(3, customer.phone.length),
    }));

  const selectedCustomerCode = useMemo(() => {
    return listData?.find((x) => x?.id === selectedId)?.distributorCode;
  }, [listData, selectedId]);

  const customersColumnConfig = useMemo(() => {
    const { customerName, ...rest } = columnConfig;
    return rest;
  }, [columnConfig]);

  let selectedConfig = customersColumnConfig;
  if (
    (cfaView || isLedgerFlow) &&
    (isCfaOrdersToManualOrderFlow ||
      isCfaReturnsToManualOrUploadReturnFlow ||
      isLedgerFlow)
  ) {
    selectedConfig = cfaSelectCustomerConfig;
  } else if (cfaView) {
    selectedConfig = cfaColumnConfig;
  } else if (loggedInUser === 'principal' && isCfaOrdersToManualOrderFlow) {
    selectedConfig = cfaSelectCustomerConfig;
  }

  const goToUploadOrder = () => {
    setPopup(false);
    setCreateCustomerPopup(false);
    return navigateFunctions.navigateToUploadCustomers();
  };

  const downloadCustomerList = () => {
    downloadCustomerListAPI({
      workspaceId: workspaceId,
      body: {},
    });
    setPopup(false);
  };

  const goToUploadCustomersHistory = () => {
    return navigateFunctions.navigateToUploadCustomersHistory();
  };

  const goToSyncCustomers = () => {
    return navigateFunctions.navigateToSyncCustomers();
  };

  const goToSegments = () => {
    return navigateFunctions.navigateToSegments();
  };

  const goToGroupSegments = () => {
    navigateFunctions.navigateToGroupSegments();
  };

  const goToBeatPlans = () => {
    navigateFunctions.navigateToBeatPlans();
  };

  const tabs = [
    {
      tabName: 'Customers',
      tabIcon: SHARED_SVGS.CustomersTabIconComponent,
      tabWidth: 145,
    },
    {
      tabName: 'Groups',
      tabIcon: SHARED_SVGS.GroupTabIconComponent,
      tabWidth: 110,
    },
    {
      tabName: 'Dynamic Segments',
      tabIcon: SHARED_SVGS.dynamicSegment,
      tabWidth: 195,
    },
  ];

  const onClickEdit = (selectedCustomerId: any, customerCode: string) => {
    setIsOpenDrawer({
      open: true,
      type: 'edit',
    });
    getCustomerDetails({
      workspaceId: workspaceId,
      inviteId: selectedCustomerId?.toString(),
      customerCode: customerCode,
      includeInactive: true,
      includeCFA: true,
      includeAttributes: true,
    });
    setSelectedId(selectedCustomerId?.toString());
  };

  const AddActionSubHeader = () => {
    const firstText =
      assignedTeamMembers.actionType === 'Assign'
        ? 'to customer'
        : 'from customer';

    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div
          style={{
            fontSize: '16px',
            ...theme.fontConfig.regular,
            fontWeight: 400,
          }}
        >
          {firstText}
        </div>
        {/* <Avatar size={24} cfa={true} title={assignedTeamMembers.name} /> */}
        <ZoAvatar title={assignedTeamMembers.name} />
        <div
          style={{
            fontSize: '16px',
            ...theme.fontConfig.regular,
            fontWeight: 400,
          }}
        >
          {assignedTeamMembers.name}
        </div>
      </div>
    );
  };

  const isUserPermittedToCreateCustomers = useGetIsUserPermitted([
    'customer_write',
  ]);

  const isCustomersPage = location.pathname.includes(
    CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST
  );

  const leftContent: HeaderFeatures[] =
    selectedAction ||
    isCfaReturnsToManualOrUploadReturnFlow ||
    isCfaOrdersToManualOrderFlow ||
    isLedgerFlow
      ? ['heading']
      : ['newTabs'];

  let customHeaderRightOptions: HeaderFeatures[] = [
    'search',
    'columns',
    'filter',
    'customComponent',
    'break',
    'other',
    'break',
    'pagination',
  ];

  customHeaderRightOptions =
    loggedInUser === 'principal' && isCustomersPage
      ? customHeaderRightOptions
      : customHeaderRightOptions?.filter((item) => item !== 'download');

  const selectedFilters =
    (appliedFilters?.listInputItem &&
      Object.entries(appliedFilters?.listInputItem)) ||
    [];
  const findStatus = selectedFilters.find((x) => x[0] === 'Status');
  const selectedStatus = !_.isUndefined(findStatus) ? findStatus[1] : [];

  const statusCode: InputItem[] =
    appliedFilters?.listInputItem &&
    appliedFilters?.listInputItem[ListInputItemOptions.customerStatus]?.filter(
      (x) => x.selected
    );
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

  const onClickFilteredDownload = () => {
    let payload: DownloadCustomerListRequest = {
      workspaceId: workspaceId,
      body: {},
    };
    if (getSelectedIds(ListInputItemOptions.divisions)?.length !== 0) {
      payload = {
        ...payload,
        body: {
          ...payload?.body,
          divisionIds: getSelectedIds(ListInputItemOptions.divisions),
        },
      };
    }
    if (onboardingStatus) {
      payload = {
        ...payload,
        body: {
          ...payload?.body,
          onboardingStatus,
        },
      };
    }
    if (
      selectedStatus
        ?.filter((x) => x.selected)
        .map((x) => x.id)
        .toString()?.length !== 0
    ) {
      payload = {
        ...payload,
        body: {
          ...payload?.body,
          statusFilter: selectedStatus
            ?.filter((x) => x.selected)
            .map((x) => x.id)
            .toString(),
          ...(statusArray?.length > 0 ? { isActive } : {}),
        },
      };
    }
    payload = {
      ...payload,
      body: {
        ...payload?.body,
        ...(customerCode?.length > 0 ? { customerCode } : {}),
        ...(mobileNumber?.length > 0 ? { mobileNumber } : {}),
      },
    };

    downloadCustomerListAPI(payload);
  };

  const filterDownloadProduct = () => {
    return (
      <span
        onClick={() => onClickFilteredDownload()}
        style={{
          fontSize: 12,
          color: '#33A7E8',
          cursor: 'pointer',
          ...theme.fontConfig.semiBold,
        }}
      >
        Download Customers
      </span>
    );
  };

  useEffect(() => {
    if (
      !getUserViewPreferenceResponse.isUninitialized &&
      !getUserViewPreferenceResponse?.isFetching
    ) {
      buildData();
    }
  }, [getUserViewPreferenceResponse, pageNo, appliedFilters, pageSize]);

  useEffect(() => {
    if (userViewPreference) {
      const selectedColumns = [
        ...(userViewPreference?.additionalColumns || []),
      ];

      const existingColumnsData = Object.entries(selectedConfig)
        .filter(([, value]) => value.isAdditional)
        .map(([key]) => {
          return {
            key,
          };
        });
      const columnsData = existingColumnsData.map((column) => {
        return {
          toggleColumn: column.key as ColumnKey,
          isVisible: selectedColumns.includes(column.key as ColumnKey),
        };
      });
      dispatch(
        updateMultipleColumnsState({
          key:
            (cfaView || isLedgerFlow) &&
            (isCfaOrdersToManualOrderFlow ||
              isCfaReturnsToManualOrUploadReturnFlow ||
              isLedgerFlow)
              ? 'cfaSelectCustomer'
              : cfaView
              ? 'cfaCustomers'
              : loggedInUser === 'principal' && isCfaOrdersToManualOrderFlow
              ? 'cfaSelectCustomer'
              : 'customers',
          toggleColumns: columnsData,
        })
      );
    }
  }, [userViewPreference]);

  useEffect(() => {
    setUpdatedColumnConfig(selectedConfig);
  }, [selectedConfig]);

  useEffect(() => {
    if (
      (cfaView || isLedgerFlow) &&
      (isCfaOrdersToManualOrderFlow ||
        isCfaReturnsToManualOrUploadReturnFlow ||
        isLedgerFlow)
    ) {
      return;
    } else if (cfaView) {
      return;
    } else if (loggedInUser === 'principal' && isCfaOrdersToManualOrderFlow) {
      return;
    } else {
      const updatedConfig = {
        ...selectedConfig,
        checkBox: {
          ...selectedConfig?.checkBox,
          isCheckboxField: bulkInvite || assignSegments || removeSegments,
        },
      };
      setUpdatedColumnConfig(updatedConfig);
    }
  }, [bulkInvite, assignSegments, removeSegments]);

  useEffect(() => {
    if (isSearchShow && customerSearchEnterListRes?.isSuccess) {
      setListData(
        trimMobileNum(
          customerSearchEnterListRes?.data?.customers?.map((x) => ({
            ...x,
            inviteId: x?.id,
            city: x?.cityName,
          }))
        )
      );
    } else if (response.isSuccess) {
      setListData(
        trimMobileNum(
          response?.data?.customers?.map((x) => ({
            ...x,
            inviteId: x?.id,
            city: x?.cityName,
          }))
        )
      );
    }
  }, [response, customerSearchEnterListRes, isSearchShow]);

  useEffect(() => {
    let timeout;
    if (searchText?.length > 2) {
      setShowSearchCard(true);
      timeout = setTimeout(() => {
        getCustomerSearchList('searchTerm');
      }, 400);
    }
    return () => {
      if (timeout) clearTimeout(timeout);
    };
  }, [searchText]);

  useEffect(() => {
    if (isTourActive) {
      if (![2, 3, 5]?.includes(currentTourStepIndex)) {
        setIsCustomerDetailsDrawerOpen(false);
      }
      if (![4, 5, 8, 9, 10]?.includes(currentTourStepIndex)) {
        setIsOpenDrawer({ open: false, type: 'new' });
      }
    }
  }, [currentTourStepIndex, isTourActive]);

  useEffect(() => {
    if (
      (response?.isSuccess && response?.data?.customers) ||
      (isSearchShow &&
        customerSearchEnterListRes?.isSuccess &&
        customerSearchEnterListRes?.data?.customers)
    ) {
      console.log('calling getCustomerOutstanding');
      getCustomerOutstanding();
    }
  }, [response, customerSearchEnterListRes, isSearchShow]);

  useEffect(() => {
    console.log('customerOutstandingResponse', customerOutstandingResponse);
  }, [customerOutstandingResponse]);

  useEffect(() => {
    if (!isTourActive)
      updateTourItemsThroughNormalFlow(false, tourDataFromFirebase, 1);
  }, [tourDataFromFirebase, isTourActive]);

  useEffect(() => {
    if (location.state) {
      setShowBulkUploadSuccessModal(
        location?.state?.showBulkUploadSuccessModal || false
      );
    }
  }, [location.state]);

  useEffect(() => {
    switch (selectedTab) {
      case 1:
        goToGroupSegments();
        break;
      case 2:
        goToSegments();
        break;
    }
    dispatch(updateActionToastDataVisibility(false));
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
  }, [selectedTab]);

  useEffect(() => {
    getPreferences();
  }, []);

  useEffect(() => {
    if (downloadCustomerListAPIResponse?.isSuccess) {
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: downloadCustomerListAPIResponse?.data?.message,
        title: 'Customer download has been initiated!',
      });
      setTimeout(() => {
        setToastMsg({
          toast: false,
          toastType: ToastType.WARNING,
          title: '',
          msg: '',
        });
      }, 3000);
    } else if (
      downloadCustomerListAPIResponse?.isError &&
      downloadCustomerListAPIResponse?.error
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          message: (downloadCustomerListAPIResponse?.error as any)?.error,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [downloadCustomerListAPIResponse]);

  useEffect(() => {
    if (
      searchText.length === 0 &&
      !getUserViewPreferenceResponse?.isUninitialized &&
      !getUserViewPreferenceResponse?.isFetching
    ) {
      setIsSearchShow(false);
      buildData();
    }
  }, [searchText, getUserViewPreferenceResponse]);

  useEffect(() => {
    updatePreferences({
      pageNo: 1,
    });
  }, [appliedFilters]);

  useEffect(() => {
    if (response.data?.customers?.length > 0) {
      setIsEmptyView(false);
      if (
        !isEmpty(response.data?.customers) &&
        assignedTeamMembers.customerId
      ) {
        setAssignedTeamMembers((prev) => ({
          ...prev,
          memberList:
            response.data?.customers?.find(
              (customer) => customer.id === prev.customerId
            )?.teamCustomers ?? [],
        }));
      }
    }
  }, [response]);

  useEffect(() => {
    const params = {
      sellerWorkspaceId: workspaceId,
    };
    customerFilter(params);

    return () => {
      console.log('customerUseEffect');
      dispatch(clearAppliedFilter());
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
    };
  }, []);

  useEffect(() => {
    let ctrl = new AbortController();
    const fetchData = async () => {
      try {
        await fetchEventSource(
          getConfigValue('API_ENDPOINT') +
            'communication-v2/api/sse/listen?sellerWorkspaceId=' +
            workspaceId +
            '&userId=' +
            userId,
          {
            headers: {
              Accept: 'text/event-stream',
              Authorization: 'Bearer ' + accessToken,
            },
            signal: ctrl.signal,
            onopen: async (res) => {
              console.log('connection established');
              console.log('res: ', res);
              const contentType = res.headers.get('content-type');
              console.log('contentType: ', contentType);
              if (!contentType && !contentType?.includes('text/event-stream')) {
                console.log('Content type is not event stream');
                console.log('aborting connection');
                ctrl.abort();
              }
            },
            onmessage(event) {
              console.log('received event');
              console.log('event: ', event);
              if (event?.data !== '') {
                const eventResponse: DownloadGeneratedCustomerListResponse =
                  JSON.parse(event?.data);
                const eventData = eventResponse?.data;
                console.log('eventData: ', eventData?.signedUrl?.signedURL);
                setToastMsg({
                  toast: true,
                  toastType: ToastType.SUCCESS,
                  msg: '',
                  title: 'Customer list file is ready to download!',
                  extraComponents: (
                    <div
                      style={{
                        display: 'flex',
                        gap: 12,
                      }}
                    >
                      <span
                        style={{
                          cursor: 'pointer',
                          color: '#33a7e8',
                          fontSize: 13,
                          ...theme.fontConfig.regular,
                        }}
                        onClick={() => setIsOpenDownloads(true)}
                      >
                        View Downloads
                      </span>
                      {/* <span
                        style={{
                          cursor: 'pointer',
                          color: '#33a7e8',
                          fontSize: 13,
                          ...theme.fontConfig.regular,
                        }}
                        onClick={() => {
                          downloadProductsListFile({
                            workspaceId,
                            key: eventData?.signedUrl?.signedURL,
                          });
                        }}
                      >
                        {downloadProductsListFileResponse?.isFetching
                          ? 'Downloading...'
                          : 'Download File'}
                      </span> */}
                    </div>
                  ),
                });
              }
            },
            onclose() {
              console.log('Connection closed by the server');
              console.log('aborting connection');
              ctrl.abort();
              // New instance of ctrl will discard the earlier connection completely
              ctrl = new AbortController();
            },
            onerror(err) {
              console.log('onerror triggered');
              console.log('err', err);
              throw new Error(err);
            },
          }
        );
      } catch (error) {
        console.log('error: ', error);
        console.log('aborting connection');
        ctrl.abort();
        // New instance of ctrl will discard the earlier connection completely
        ctrl = new AbortController();
        // fetchData();
      }
    };

    if (
      (loggedInUser === 'cfa' || loggedInUser === 'principal') &&
      downloadCustomerListAPIResponse?.isSuccess &&
      downloadCustomerListAPIResponse?.data?.message
    ) {
      fetchData();
    }

    return () => {
      console.log('aborting connection');
      ctrl.abort();
    };
  }, [downloadCustomerListAPIResponse]);

  return {
    isCfaOrdersToManualOrderFlow,
    isCfaReturnsToManualOrUploadReturnFlow,
    isLedgerFlow,
    theme,
    leftContent,
    customHeaderRightOptions,
    selectedAction,
    selectedTab,
    setSelectedTab,
    tabs,
    startRecord,
    endRecord,
    totalCount,
    pageNo,
    pageSize,
    updatePreferences,
    onSelectPage,
    editIcon,
    additionalColumns,
    updateCustomColumns,
    handleKeyEnter,
    customerSearchListRes,
    loggedInUser,
    isUserPermittedToCreateCustomers,
    popup,
    setPopup,
    setFormEdited,
    setIsOpenDrawer,
    setSelectedAction,
    openCustomFieldsDrawer,
    goToUploadOrder,
    goToSyncCustomers,
    goToUploadCustomersHistory,
    downloadCustomerList,
    setAssignSegments,
    setBulkInvite,
    setRemoveSegments,
    goToBeatPlans,
    appliedFilters,
    searchText,
    listData,
    filterDownloadProduct,
    response,
    getUserViewPreferenceResponse,
    buildData,
    setSortBy,
    sortDirection,
    setSortDirection,
    updatedColumnConfig,
    customerOutstandingResponse,
    navigate,
    bulkInvite,
    assignSegments,
    removeSegments,
    setSelectedId,
    setIsCustomerDetailsDrawerOpen,
    setOpenSelectionModal,
    setCreateReturnType,
    onClickEdit,
    onPressAssignAction,
    selectedRows,
    setSelectedRows,
    openAddActionModal,
    setOpenAddActionModal,
    assignedTeamMembers,
    setAssignedTeamMembers,
    getCustomerDetailsResponse,
    segmentDrawerType,
    tab,
    setSegmentDrawerType,
    selectedId,
    isCustomerDetailsDrawerOpen,
    selectedCustomerCode,
    isOpenDownloads,
    setIsOpenDownloads,
    toastMsg,
    setToastMsg,
    openSelectionModal,
    createReturnType,
    navigateFunctions,
    isOpenDrawer,
    isCustomFieldsDrawerOpen,
    setIsCustomFieldsDrawerOpen,
    closeCustomFieldsDrawer,
    actionToastData,
    showBulkUploadSuccessModal,
    setShowBulkUploadSuccessModal,
    AddActionSubHeader,
    toggleAssignedTeamMemberAction,
    setTab,
  };
};
