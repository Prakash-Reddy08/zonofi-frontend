import React, { useContext, useState, useEffect, useMemo } from 'react';
import './customer-screen.scss';
import {
  CustomerSearchCard,
  CustomersData,
  CustomerAddDrawerV2,
  DownloadCustomersDrawer,
  CustomerAttributesDrawer,
  CreateCustomerDropdown,
  CustomerDetailsDrawer,
} from '@zonofi/commerce-customers-stack';
import { StyleSheet, View } from 'react-native';
import {
  AppliedSmartFilterView,
  BulkUploadSuccessModal,
  CustomerSegmentDrawer,
  CustomHeader,
  HeaderFeatures,
  IndividualProductCustomerDeletionFooter,
  MultiToast,
  SearchSelectCustomersDrawer,
  Toast,
  triggerToastMessage,
} from '@zonofi/seller-design-system';
import { ToastType } from '@zonofi/commerce-design-system';
import {
  getAppliedFilters,
  clearAppliedFilter,
  getConfigByTableKey,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getSearchActiveScreen,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerListQuery,
  useLazyGetCustomerListSearchQuery,
  dispatch,
  updateCreateReturnFromHome,
  updateHeaderVisible,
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
  SiftScreenEnum,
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
  updateTourItemsThroughNormalFlow,
  useGetIsUserPermitted,
  DeleteStatusEnum,
  useLazyDataFlushQuery,
  clearCustomerContacts,
  clearAppliedFiltersByScreen,
} from '@zonofi/seller-rtk-store';
import {
  AddActionModal,
  CFA_COMMERCE_APP_ROUTES,
  EmptyViewNew,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';
import { useLocation, useNavigate } from 'react-router-dom';
import { SearchAndAddProductsHeader } from '@zonofi/commerce-orders-stack';
import { isEmpty } from 'lodash';
import { AssignTeamMemberToCustomer } from '@zonofi/commerce-customers-stack';
import { CfaSelectionModal, getSelectedPaths } from '@zonofi/commerce-common';
import { getConfigValue } from '@zonofi/common';
import {
  useNavigationService,
  useUserViewPreferenceUtils,
} from '@zonofi/seller-utilities';
import _ from 'lodash';
import { fetchEventSource } from '@microsoft/fetch-event-source';
import { ZoAvatar, ZoButton } from '@zonofi/zo-components';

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

const Customers: React.FC = () => {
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
  const [isLoading, setIsLoading] = useState(false);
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
  const activeSearchScreen = useAppSelector(getSearchActiveScreen);
  const pricipalWorkspaceDetails = useAppSelector(getPrincipalWorkspaceDetails);
  const loggedInUser = useGetLoggedInUserType();
  const cfaView = ['cfa', 'sales'].includes(loggedInUser);

  const [openSelectionModal, setOpenSelectionModal] = useState(false);
  const navigateFunctions = useNavigationService();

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
  const [removeCustomers, setRemoveCustomers] = useState(false);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [selectedAction, setSelectedAction] = useState('');
  const [customerContact, setCustomerContact] = useState(false);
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
  const [deleteSelectedCustomer, deleteSelectedCustomerResponse] =
    useLazyDataFlushQuery();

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
  useEffect(() => {
    if (!isCustomerDetailsDrawerOpen) {
      dispatch(clearCustomerContacts());
    }
  }, [isCustomerDetailsDrawerOpen]);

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
    if (!isOpenDrawer?.open && !isCustomerDetailsDrawerOpen) {
      dispatch(clearCustomerContacts());
    }
  }, [isOpenDrawer]);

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

  React.useEffect(() => {
    if (
      activeSearchScreen === 'customersScreen' &&
      searchText.length === 0 &&
      // !getUserViewPreferenceResponse?.isUninitialized &&
      // !getUserViewPreferenceResponse?.isFetching &&
      response?.data?.totalCount !== totalCount &&
      !customerContact
    ) {
      setIsSearchShow(false);
      buildData();
    }
  }, [
    activeSearchScreen,
    searchText,
    // getUserViewPreferenceResponse,
    response?.data?.totalCount,
    totalCount,
  ]);

  React.useEffect(() => {
    updatePreferences({
      pageNo: 1,
    });
  }, [appliedFilters]);
  React.useEffect(() => {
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
  React.useEffect(() => {
    if (deleteSelectedCustomerResponse?.isSuccess) {
      triggerToastMessage({
        message: `${selectedRows?.length} Customers deleted scuccessfully`,
        type: 'success',
      });
      setSelectedRows([]);
    } else if (deleteSelectedCustomerResponse?.isError) {
      triggerToastMessage({
        message: `Customers deletion failed`,
        type: 'error',
      });
      setSelectedAction('');
      setRemoveCustomers(false);
    }
  }, [deleteSelectedCustomerResponse]);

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

  const payloadFn = (sortBy?: SortBy, isDownload?: boolean) => {
    let payloadObj: any = isDownload
      ? {
          sellerWorkspaceId: workspaceId,
        }
      : {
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

    const selectedCFAList: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.cfa]?.filter(
        (x) => x.selected
      );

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

    if (customerCode?.length > 0) {
      payloadObj = { ...payloadObj, customerCodes: customerCode };
    }
    if (mobileNumber?.length > 0) {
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

    if (searchText?.length > 0 && activeSearchScreen === 'customersScreen') {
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

    return payloadObj;
  };

  const buildData = async (sortBy?: SortBy) => {
    setIsLoading(true);
    const getCustomerPayloadObj = payloadFn(sortBy);
    const response = await getCustomerList(getCustomerPayloadObj);

    if (response) {
      // setSearchText('');
      setIsLoading(false);
      setStartRecord(response.data?.startRecord);
      setEndRecord(response.data?.endRecord);
      setTotalCount(response.data?.totalCount);
    }
  };

  const onDeleteCustomers = async () => {
    const paramsPayload = {
      type: 'SELECTIVECUSTOMERS',
      sellerWorkspaceId: workspaceId,
    };
    deleteSelectedCustomer({
      body: {
        inviteIds: selectedRows.map((item) => item.id) ?? [] ?? [],
      },
      params: paramsPayload,
    });
    dispatch(updateSearchKey(''));
  };

  const getCustomerSearchList = async (eventType) => {
    setIsLoading(true);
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
        setStartRecord(x.data?.startRecord);
        setEndRecord(x.data?.endRecord);
        setTotalCount(x.data?.totalCount);
      });
    }
    setIsLoading(false);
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

  React.useEffect(() => {
    if (activeSearchScreen !== 'customersScreen') return;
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
  }, [searchText, activeSearchScreen]);

  const renderSearchCard = (item: CustomerData, searchKey: string) => {
    return (
      <CustomerSearchCard
        companyName={item?.companyName ?? '-'}
        customerCode={item?.distributorCode}
        mobile={item?.phone ?? '-'}
        status={item?.status ?? '-'}
        cityName={item?.cityName ?? '-'}
        isActive={item?.isActive === 1 ? true : false}
        setSelectedId={setSelectedId}
        setIsCustomerDetailsDrawerOpen={setIsCustomerDetailsDrawerOpen}
        customerId={item?.id}
        showViewDetail={true}
      />
    );
  };

  useEffect(() => {
    if (isSearchShow && customerSearchEnterListRes?.isSuccess) {
      setListData(
        customerSearchEnterListRes?.data?.customers?.map((x) => ({
          ...x,
          inviteId: x?.id,
          city: x?.cityName,
        }))
      );
    } else if (response.isSuccess) {
      setListData(
        response?.data?.customers?.map((x) => ({
          ...x,
          inviteId: x?.id,
          city: x?.cityName,
        }))
      );
    }
  }, [response, customerSearchEnterListRes, isSearchShow]);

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
          isCheckboxField:
            bulkInvite || assignSegments || removeSegments || removeCustomers,
        },
      };
      setUpdatedColumnConfig(updatedConfig);
    }
  }, [bulkInvite, assignSegments, removeSegments, removeCustomers]);

  const goToUploadOrder = () => {
    setPopup(false);
    setCreateCustomerPopup(false);
    return navigateFunctions.navigateToUploadCustomers();
  };

  const goToBulkLedgerUpload = () => {
    return navigateFunctions.navigateToUploadLedgers();
  };

  const downloadCustomerList = () => {
    const downloadPayload = payloadFn(undefined, true);
    downloadCustomerListAPI({
      workspaceId: workspaceId,
      body: downloadPayload,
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
      tabWidth: 135,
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
    const textStyle = {
      ...theme.fontConfig.regular,
      fontSize: 16,
      color: theme.text.primary,
    };

    return (
      <div style={styles.addActionSubHeaderContainer}>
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
    const downloadPayload = payloadFn(undefined, true);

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

    downloadCustomerListAPI({
      workspaceId: workspaceId,
      body: downloadPayload,
    });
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

  React.useEffect(() => {
    if (
      !getUserViewPreferenceResponse.isUninitialized &&
      !getUserViewPreferenceResponse?.isFetching &&
      !customerContact
    ) {
      setIsSearchShow(false);
      buildData();
    }
  }, [getUserViewPreferenceResponse, pageNo, appliedFilters, pageSize]);

  useEffect(() => {
    if (userViewPreference) {
      const selectedColumns = [
        ...(userViewPreference?.additionalColumns || []),
      ];

      const existingColumnsData = Object.entries(selectedConfig)
        .filter(([key, value]) => value.isAdditional)
        .map(([key, value]) => {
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
    const shouldCall =
      response?.isSuccess ||
      (isSearchShow && customerSearchEnterListRes?.isSuccess);

    if (shouldCall) {
      getCustomerOutstanding();
    }
  }, [
    response?.isSuccess,
    customerSearchEnterListRes?.isSuccess,
    isSearchShow,
  ]);

  useEffect(() => {
    if (!isTourActive)
      updateTourItemsThroughNormalFlow(false, tourDataFromFirebase, 1);
  }, [tourDataFromFirebase, isTourActive]);

  const leftContent: HeaderFeatures[] =
    selectedAction ||
    isCfaReturnsToManualOrUploadReturnFlow ||
    isCfaOrdersToManualOrderFlow ||
    isLedgerFlow
      ? ['heading']
      : ['newTabs'];

  return (
    <>
      {isCfaOrdersToManualOrderFlow ? (
        <SearchAndAddProductsHeader
          goBack={() => navigate(-1)}
          goBackText={'Search and Add Products'}
        />
      ) : isCfaReturnsToManualOrUploadReturnFlow ? (
        <SearchAndAddProductsHeader
          goBack={() => navigate(-1)}
          goBackText={'Create Return'}
        />
      ) : null}
      <LinearGradient
        colors={[
          theme.table.linearGradient.primary,
          theme.table.linearGradient.secondary,
        ]}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 1.0, x: 0.0 }}
        style={{
          flex: 1,
          margin: 8,
          marginTop:
            isCfaOrdersToManualOrderFlow ||
            isCfaReturnsToManualOrUploadReturnFlow
              ? 0
              : 8,
          position: 'relative',
          borderRadius: 6,
          borderWidth: 1,
          borderStyle: 'solid',
          borderColor: '#D9D9D9',
        }}
      >
        <div
          style={{
            paddingRight: '12px',
            paddingLeft: '12px',
            boxSizing: 'border-box',
          }}
        >
          <CustomHeader
            left={leftContent}
            right={customHeaderRightOptions}
            heading={{
              text:
                selectedAction ||
                (isCfaReturnsToManualOrUploadReturnFlow
                  ? 'Find customer & create return'
                  : isCfaOrdersToManualOrderFlow
                    ? 'Find Customer & add to cart'
                    : isLedgerFlow
                      ? 'Select Customer & Go to Ledger'
                      : ''),
            }}
            tabs={{
              setSelectedTab: (e) => {
                setSelectedTab(e);
              },
              selectedTab: selectedTab,
              tabContent: tabs,
              tabButtonContainerStyles: {
                paddingLeft: 0,
                marginLeft: 0,
                paddingBottom: 0,
              },
              tabTextStyle: {
                fontSize: '16px',
                lineHeight: '22px',
              },
              tabButtonStyle: {
                minWidth: '195px',
                height: '58px',
              },
              tabHeight: 58,
              changeHoverState: true,
            }}
            pagination={{
              startRecord: startRecord,
              endRecord: endRecord,
              totalRecords: totalCount,
              setPageNo: (number) => {
                updatePreferences({ pageNo: number });
              },
              pageNo: pageNo,
              lastPage: Math.ceil(totalCount / pageSize),
              pageSize: pageSize,
              setPageSize: onSelectPage,
            }}
            filter={{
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
              sales: editIcon,
            }}
            columnsFilter={{
              columns: additionalColumns,
              setColumns: (val) => {
                updateCustomColumns(val.key);
              },
            }}
            search={{
              handleKeyEnter: handleKeyEnter,
              renderSearchCard: () => null,
              searchData: customerSearchListRes?.data?.customers ?? [],
              showSearchCard: false,
              isLoading: customerSearchListRes?.isLoading,
              showEnterIcon: true,
              searchActiveScreen: 'customersScreen',
              placeholderText:
                'Search by Customer Name, Customer Code, Mobile Number',
            }}
            download={{
              onClick: () => setIsOpenDownloads(true),
            }}
            SiftScreenType={SiftScreenEnum.CUSTOMER_SCREEN}
            extraJSXElements={
              loggedInUser !== 'distributor' &&
              !isLedgerFlow &&
              isUserPermittedToCreateCustomers
                ? [
                    <CreateCustomerDropdown
                      popup={popup}
                      setPopup={setPopup}
                      setFormEdited={setFormEdited}
                      setIsOpenDrawer={setIsOpenDrawer}
                      setSelectedAction={setSelectedAction}
                      selectedAction={selectedAction}
                      openCustomFieldsDrawer={openCustomFieldsDrawer}
                      goToUploadOrder={goToUploadOrder}
                      goToSyncCustomers={goToSyncCustomers}
                      goToUploadCustomersHistory={goToUploadCustomersHistory}
                      downloadCustomerList={downloadCustomerList}
                      setAssignSegments={setAssignSegments}
                      setBulkInvite={setBulkInvite}
                      setRemoveSegments={setRemoveSegments}
                      setRemoveCustomers={setRemoveCustomers}
                      isOpenDrawer={isOpenDrawer}
                      onClickDownloadHistory={() => {
                        setIsOpenDownloads(true);
                      }}
                      navigateToBeatPlans={goToBeatPlans}
                    />,
                  ]
                : loggedInUser !== 'distributor'
                  ? []
                  : []
            }
          />
          {!customerContact && (
            <AppliedSmartFilterView
              extraJSXElements={{
                left:
                  customerSearchListRes?.data?.customers?.length === 0
                    ? null
                    : [filterDownloadProduct()],
              }}
            />
          )}
        </div>
        {response?.isUninitialized ||
        response?.isFetching ||
        response?.isLoading ||
        getUserViewPreferenceResponse?.isUninitialized ||
        getUserViewPreferenceResponse?.isFetching ? (
          <View
            // @ts-ignore
            style={{ height: '83vh', zIndex: -1 }}
          >
            <TableSkeleton
              // columnCount={Object?.keys(columnConfig)?.length}
              columnCount={5}
            />
          </View>
        ) : listData?.length === 0 ? (
          searchText.length !== 0 ? (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoSearchResultsImage}
              heading={'No Search Results Found'}
              text={
                'We couldn’t find any customers matching your search. Try a different keyword.'
              }
              textContainerStyles={{
                width: '320px',
              }}
            />
          ) : !isEmpty(
              Object.entries(appliedFilters).filter(
                ([key]) => key !== 'sortField'
              )
            ) ? (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoFilteredResults}
              heading={'No Filter Results Found'}
              text={'Adjust the filters to view relevant customers.'}
              button={
                <ZoButton
                  onClick={() => {
                    dispatch(clearAppliedFilter());
                  }}
                  label={'Clear Filter'}
                  className="clear-filter-btn primary-font-semibold"
                />
              }
            />
          ) : (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoCustomersImage}
              text={'No customers added yet, would you like to add now?'}
              button={
                <ZoButton
                  onClick={() => {
                    setIsOpenDrawer({ open: true, type: 'new' });
                  }}
                  label={'Add Customer'}
                  startIcon={
                    <img src={SHARED_SVGS.IconPlus} width={20} height={20} />
                  }
                  style={{
                    width: '150px',
                    color: '#ffffff',
                    fontSize: '14px',
                  }}
                />
              }
            />
          )
        ) : (
          <div
            style={{
              zIndex: -1,
              flex: 1,
              maxHeight: '91vh',
              display: 'flex',
              flexDirection: 'column',
            }}
            className="customer-screen-list-view"
            id="tour-customer-step-1"
          >
            <CustomersData
              customersList={listData}
              buildData={buildData}
              pageNo={pageNo}
              pageSize={pageSize}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              //@ts-ignore
              columnConfig={updatedColumnConfig}
              customerOutstandingResponse={customerOutstandingResponse?.data}
              navigate={navigate}
              bulkInvite={bulkInvite}
              setBulkInvite={setBulkInvite}
              setAssignSegments={setAssignSegments}
              setRemoveSegments={setRemoveSegments}
              setRemoveCustomers={setRemoveCustomers}
              removeCustomers={removeCustomers}
              assignSegments={assignSegments}
              removeSegments={removeSegments}
              isCfaOrdersToManualOrderFlow={isCfaOrdersToManualOrderFlow}
              isLedgerFlow={isLedgerFlow}
              isCfaReturnsToManualOrUploadReturnFlow={
                isCfaReturnsToManualOrUploadReturnFlow
              }
              setSelectedId={setSelectedId}
              setIsCustomerDetailsDrawerOpen={setIsCustomerDetailsDrawerOpen}
              setOpenSelectionModal={setOpenSelectionModal}
              setCreateReturnType={setCreateReturnType}
              onClickEdit={onClickEdit}
              assignActionHandler={onPressAssignAction}
              refreshCustomerScreen={() => {
                buildData();
                setSelectedAction('');
                setAssignSegments(false);
                setRemoveSegments(false);
                setRemoveCustomers(false);
              }}
              setSelectedAction={setSelectedAction}
              selectedRows={selectedRows}
              setSelectedRows={setSelectedRows}
              setCustomerContact={setCustomerContact}
            />
          </div>
        )}
      </LinearGradient>
      <AddActionModal
        isOpen={openAddActionModal}
        headerText={'Assign team members'}
        subHeader={<AddActionSubHeader />}
        onClose={() => {
          setOpenAddActionModal(false);
          setAssignedTeamMembers({
            customerId: '',
            actionType: 'Remove',
            name: '',
            memberList: [],
          });
        }}
      >
        <AssignTeamMemberToCustomer
          customerId={assignedTeamMembers.customerId}
          actionType={assignedTeamMembers.actionType}
          memberList={assignedTeamMembers.memberList}
          toggleAssignedTeamMemberToCustomerAction={
            toggleAssignedTeamMemberAction
          }
          isOpen={openAddActionModal}
          customerDetailsData={getCustomerDetailsResponse?.data}
          handlePostAction={buildData}
        />
      </AddActionModal>
      <CustomerSegmentDrawer
        isOpen={segmentDrawerType !== null}
        tab={tab}
        onClose={() => {
          setSegmentDrawerType(null);
          setIsCustomerDetailsDrawerOpen(true);
        }}
        type={segmentDrawerType}
        selectedCustomers={[{ id: selectedId }]}
        selectedRoutes={[]}
        selectedLifecycles={[]}
        selectedSegments={[]}
      />
      <CustomerDetailsDrawer
        open={isCustomerDetailsDrawerOpen}
        closeDrawer={() => setIsCustomerDetailsDrawerOpen(false)}
        selectedId={selectedId}
        customerCode={selectedCustomerCode}
        setIsCustomerDetailsDrawerOpen={setIsCustomerDetailsDrawerOpen}
        setSegmentDrawerType={setSegmentDrawerType}
        setTab={setTab}
        onClickEdit={onClickEdit}
        assignActionHandler={onPressAssignAction}
      />
      <DownloadCustomersDrawer
        isOpen={isOpenDownloads}
        onClose={() => setIsOpenDownloads(false)}
      />
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
        extraComponents={toastMsg.extraComponents}
      />
      <CfaSelectionModal
        open={openSelectionModal}
        onClose={() => [
          setOpenSelectionModal(false),
          dispatch(updateCreateReturnFromHome(false)),
        ]}
        onSubmit={() => {
          if (createReturnType === 'manual') {
            navigateFunctions.navigateToCustomerCreateManualReturn();
          } else if (createReturnType === 'upload') {
            navigateFunctions.navigateToCustomerCreateUploadReturn();
          }
          dispatch(updateHeaderVisible(false));
          setOpenSelectionModal(false);
        }}
      />

      <CustomerAddDrawerV2
        getCustomers={buildData}
        isOpenDrawer={isOpenDrawer}
        setIsOpenDrawer={setIsOpenDrawer}
        setFormEdited={setFormEdited}
        setIsCustomerDetailsDrawerOpen={setIsCustomerDetailsDrawerOpen}
        customerDetailsResponse={getCustomerDetailsResponse?.data}
        customerDetailsError={getCustomerDetailsResponse?.isError}
        getCustomerDetailsIsLoading={getCustomerDetailsResponse?.isFetching}
        setIsOpenDeatilsDrawer={function (val: boolean): void {}}
        editOpenedFromList={false}
        openCustomFieldsDrawer={() => setIsCustomFieldsDrawerOpen(true)}
      />

      {isCustomFieldsDrawerOpen && (
        <CustomerAttributesDrawer
          drawerOpen={isCustomFieldsDrawerOpen}
          onCloseDrawer={() => {
            closeCustomFieldsDrawer();
          }}
        />
      )}
      {actionToastData.visibility && (
        <MultiToast
          toastsInfoList={[
            {
              open: actionToastData.visibility,
              onClose: () => dispatch(updateActionToastDataVisibility(false)),
              toastType: actionToastData.type,
              title: actionToastData.title,
              description: actionToastData.description,
              showButton: false,
            },
          ]}
        />
      )}
      {removeCustomers && selectedRows?.length > 0 && (
        <IndividualProductCustomerDeletionFooter
          selectedIds={selectedRows ?? []}
          setSelectedIds={() => setSelectedRows([])}
          updatePreview={() => {}}
          type={DeleteStatusEnum.PREVIEWCUSTOMER}
          deleteCustomers={() => {
            onDeleteCustomers();
          }}
          close={true}
          closeAction={() => {
            setSelectedRows([]);
          }}
        />
      )}
      {showBulkUploadSuccessModal && (
        <BulkUploadSuccessModal
          entityType="customers"
          path="Customers"
          actionMenuText="action menu"
          uploadHistoryText="Bulk Upload History"
          onClose={() => {
            setShowBulkUploadSuccessModal(false);
          }}
          onViewStatus={() => {
            navigate(PRINCIPAL_COMMERCE_APP_ROUTES.CUSTOMERS_UPLOAD_HISTORY);
          }}
        />
      )}
      {customerContact && (
        <SearchSelectCustomersDrawer
          drawerOpen={customerContact}
          onClose={() => {
            setCustomerContact(false);

            dispatch(
              clearAppliedFiltersByScreen({
                screen: SiftScreenEnum.CUSTOEMER_CONTACT_SELECTION,
              })
            );
            dispatch(clearAppliedFilter());
            buildData();
          }}
          setSuccessModal={() => {}}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  listItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    cursor: 'pointer',
    alignItems: 'center',
    gap: 4,
    flexDirection: 'row',
    display: 'flex',
  },
  listText: {
    paddingLeft: 8,
    fontSize: 16,
  },
  addActionSubHeaderContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  buttonStyle: {
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 38,
    width: 135,
    borderWidth: 1.2,
    borderRadius: 4,
    borderStyle: 'solid',
  },
});

export const CustomersScreen = Customers;
