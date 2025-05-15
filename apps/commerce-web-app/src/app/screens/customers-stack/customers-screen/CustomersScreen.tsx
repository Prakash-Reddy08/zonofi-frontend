import React, { useContext, useState, useEffect, useMemo } from 'react';
import {
  CustomerSearchCard,
  CustomersData,
  CustomerDetailsDrawer,
  CustomerAddDrawerV2,
  DownloadCustomersDrawer,
  CustomerAttributesDrawer,
} from '@zonofi/commerce-customers-stack';
import { StyleSheet, View, Text } from 'react-native';
import {
  AppliedSmartFilterView,
  BulkUploadSuccessModal,
  CustomerSegmentDrawer,
  CustomHeader,
  HeaderFeatures,
  MultiToast,
  Toast,
} from '@zonofi/seller-design-system';
import {
  EmptyView,
  PNGS,
  SVGS,
  ToastType,
} from '@zonofi/commerce-design-system';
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
  useLazyGetFilterDivisionsQuery,
  dispatch,
  updateCreateReturnFromHome,
  getNavigateFunctions,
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
  CustomerActions,
  getUserId,
  SiftScreenEnum,
  getActionToastData,
  updateActionToastDataVisibility,
  useLazyGetCustomerFilterQuery,
  TreeInputItemOptions,
  updateIsSidebarStateChanged,
  updateChecklistItemCompleted,
  updateChecklistSidebarCompletionStatus,
  getShowChecklistSidebar,
  updateActiveChecklistTaskItem,
} from '@zonofi/seller-rtk-store';
import {
  ALL_ROUTES,
  AddActionModal,
  Avatar,
  CFA_COMMERCE_APP_ROUTES,
  CustomPopUp,
  CustomSvg,
  EmptyViewNew,
  Environment,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
  Tooltip,
  colors,
  Hoverable,
} from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';
import { useLocation, useNavigate } from 'react-router-dom';
import { SearchAndAddProductsHeader } from '@zonofi/commerce-orders-stack';
import { get, isEmpty } from 'lodash';
import { AssignTeamMemberToCustomer } from '@zonofi/commerce-customers-stack';
import Icon from 'react-native-easy-icon';
import { CfaSelectionModal } from '@zonofi/commerce-common';
import { getConfigValue } from '@zonofi/common';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import _ from 'lodash';
import { fetchEventSource } from '@microsoft/fetch-event-source';
import { Button } from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import usertour from 'usertour.js';
import { ZoButton } from '@zonofi/zo-components';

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

  const location = useLocation();

  const locationStates = location.state as any;
  const parentPath = location.state && location.state.parentPath;
  const [showBulkUploadSuccessModal, setShowBulkUploadSuccessModal] =
    useState(false);
  const navigate = useNavigate();
  const currentTheme = useContext(ThemeContext);
  const actionToastData = useAppSelector(getActionToastData);
  const { theme } = currentTheme;
  const [pageNo, setPageNo] = useState(1);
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
  const [pageSize, setPageSize] = useState(20);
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
  const [divisionFetch, divisonsResponse] = useLazyGetFilterDivisionsQuery();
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

  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;
  const isChecklistSidebarRendering = useAppSelector(getShowChecklistSidebar);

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

  const isLedgerFlow = location.pathname.includes('ledgers/customers');

  /* ... assigned team members to customer related props   START ...*/
  const [openAddActionModal, setOpenAddActionModal] = React.useState(false);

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
  const [popup, setPopup] = useState(false);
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

  // useEffect(() => {
  //   let changedChecklistItems = {};
  //   const reviewCustomerListChecklistData = JSON.parse(
  //     localStorage.getItem('cachedChecklistItemsSidebar')
  //   )?.[userId]?.map((item) => {
  //     changedChecklistItems =
  //       item?.name === 'Review Customer List'
  //         ? { ...changedChecklistItems, ...item }
  //         : {};
  //     return item?.name === 'Review Customer List'
  //       ? { ...item, isCompleted: true }
  //       : item;
  //   });

  //   console.log(
  //     'review customer list checklist data : ',
  //     reviewCustomerListChecklistData
  //   );
  //   if (reviewCustomerListChecklistData) {
  //     console.log('Setting review customer list task as completed : ');
  //     localStorage.setItem(
  //       'cachedChecklistItemsSidebar',
  //       JSON.stringify({ [userId]: reviewCustomerListChecklistData })
  //     );
  //     dispatch(updateIsSidebarStateChanged(true));
  //     dispatch(updateChecklistItemCompleted(changedChecklistItems));
  //   }
  // }, []);

  useEffect(() => {
    isChecklistSidebarRendering &&
      (() => {
        dispatch(updateChecklistItemCompleted('Review Customer List'));
        // setTimeout(
        //   () =>
        //     dispatch(updateActiveChecklistTaskItem('View and Edit Customers')),
        //   5000
        // );
      })();
  }, [location]);

  const navigateBackToHome = () => {
    isChecklistSidebarRendering && navigate(ALL_ROUTES.HOME_PAGE.path);
  };

  useEffect(() => {
    (window as any).setIsCustomerDetailsDrawerOpen =
      setIsCustomerDetailsDrawerOpen;
    (window as any).navigateBackToHome = navigateBackToHome;
  }, []);

  useEffect(() => {
    if (location.state) {
      setShowBulkUploadSuccessModal(
        location?.state?.showBulkUploadSuccessModal || false
      );
    }
  }, [location.state]);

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
  const getCustDivisions = () => {
    divisionFetch({
      workspaceId: workspaceId,
      pageNo: pageNo,
      dispatchFilter: true,
    });
  };
  const flattenSelectedTreeData = (treeData, parentId = null) => {
    const selectedItems = [];

    for (const item of treeData) {
      if (item.selected) {
        selectedItems.push({
          ...item,
          parentId,
        });
      }

      // If the item has nested TreeData, recurse into it
      if (item.TreeData) {
        selectedItems.push(...flattenSelectedTreeData(item.TreeData, item.id));
      }
    }

    return selectedItems;
  };

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const openCustomFieldsDrawer = () => {
    setIsCustomFieldsDrawerOpen(true);
  };

  const closeCustomFieldsDrawer = () => {
    setIsCustomFieldsDrawerOpen(false);
  };

  React.useEffect(() => {
    if (searchText.length === 0) {
      setIsSearchShow(false);
      buildData();
    }
  }, [searchText]);

  React.useEffect(() => {
    buildData();
  }, [pageNo, pageSize, Object.keys(appliedFilters)?.length && appliedFilters]);

  React.useEffect(() => {
    setPageNo(1);
  }, [Object.keys(appliedFilters)?.length && appliedFilters]);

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
    getCustDivisions();
    const params = {
      sellerWorkspaceId: workspaceId,
    };
    customerFilter(params);

    return () => {
      dispatch(clearAppliedFilter());
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
    };
  }, []);

  const getOnBoardingStatus = () => {
    const onBoardingStatus: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[
        ListInputItemOptions.onboardingStatus
      ]?.filter((x) => x.selected);

    const status = onBoardingStatus?.map((x) => {
      if (x.value === 'Not Invited') {
        return 'N';
      } else if (x.value === 'Invited') {
        return 'P';
      } else if (x.value === 'Accepted') {
        return 'A';
      } else if (x.value === 'New Entry') {
        return 'M';
      }
      return '';
    });

    return status;
  };

  const customerCode =
    appliedFilters?.stringInputItem &&
    appliedFilters?.stringInputItem[StringInputItemOptions.customerCode];

  const mobileNumber =
    appliedFilters?.stringInputItem &&
    appliedFilters?.stringInputItem[StringInputItemOptions.mobileNumber];

  const buildData = async (sortBy?: SortBy) => {
    setIsLoading(true);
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

    const selectRoutes: any =
      appliedFilters?.treeInputItem &&
      appliedFilters?.treeInputItem[TreeInputItemOptions.threadRoutes].flatMap(
        (route) => {
          const topLevelSelection = route.selected ? [route] : [];

          const treeDataSelection = route?.TreeData
            ? flattenSelectedTreeData(route.TreeData, route.id)
            : [];

          return [...topLevelSelection, ...treeDataSelection];
        }
      );
    const selectedSegement: any =
      appliedFilters?.treeInputItem &&
      appliedFilters?.treeInputItem[
        TreeInputItemOptions.threadSegments
      ].flatMap((segment) => {
        // Check if the segment itself is selected at the top level
        const topLevelSelection = segment.selected ? [segment] : [];

        // Check if TreeData exists and flatten selected items recursively
        const treeDataSelection = segment.TreeData
          ? flattenSelectedTreeData(segment.TreeData, segment.id)
          : [];

        // Combine top-level selections and flattened TreeData selections
        return [...topLevelSelection, ...treeDataSelection];
      });

    if (customerCode?.length > 0) {
      payloadObj = { ...payloadObj, customerCode: customerCode };
    }

    if (selectedRoutes?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customerGroupIds: selectedRoutes.map((x) => x.id),
      };
    }
    if (selectRoutes?.length > 0 || selectedSegement?.length > 0) {
      const routesIds = selectRoutes?.map((x) => x.id);
      const segmentIds = selectedSegement?.map((x) => x.id);

      payloadObj = {
        ...payloadObj,
        routes: routesIds,
        customer_segment: segmentIds,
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

    const onboardingStatus = getOnBoardingStatus();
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
      setIsLoading(false);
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

  const getCustomerSearchList = (eventType) => {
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
      fetchCustomerSearchList(payloadObj);
    } else {
      const res = fetchCustomerSearchEnterList(payloadObj);
      res.then((x) => {
        x.data?.customers && setIsSearchShow(true);
      });
    }
    setIsLoading(false);
  };

  const handleKeyEnter = () => {
    setPageNo(1);
    getCustomerSearchList('keyEnter');
  };

  React.useEffect(() => {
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

  const trimMobileNum = (customerData) =>
    customerData.map((customer) => ({
      ...customer,
      phone: '+91 ' + customer.phone?.slice(3, customer.phone.length),
    }));
  let listData = [];
  if (isSearchShow && customerSearchEnterListRes?.isSuccess) {
    listData = trimMobileNum(customerSearchEnterListRes?.data?.customers);
  } else if (response.isSuccess) {
    listData = trimMobileNum(response?.data?.customers);
  }
  const selectedCustomerCode = useMemo(() => {
    return listData?.find((x) => x?.id === selectedId)?.distributorCode;
  }, [listData, selectedId]);
  const customersColumnConfig = useMemo(() => {
    if (isZonoDigital) {
      const { customerName, ...rest } = columnConfig;
      return rest;
    } else {
      const { customerSelection, ...rest } = columnConfig;
      return rest;
    }
  }, [isZonoDigital]);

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
          isCheckboxField: bulkInvite || assignSegments || removeSegments,
        },
      };
      setUpdatedColumnConfig(updatedConfig);
    }
  }, [bulkInvite, assignSegments, removeSegments]);

  const goToUploadOrder = () => {
    setPopup(false);
    setCreateCustomerPopup(false);
    return navigateFunctions.navigateToUploadCustomers();
  };

  const goToBulkLedgerUpload = () => {
    return navigateFunctions.navigateToUploadLedgers();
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

  // useEffect(() => {
  //   const currentChecklistSidebarStatusLocal = localStorage.getItem(
  //     'cachedChecklistItemsSidebar'
  //   );
  //   try {
  //     const currentChecklistSidebarStatus = currentChecklistSidebarStatusLocal
  //       ? JSON.parse(currentChecklistSidebarStatusLocal)
  //       : {};
  //     if (!_.isEmpty(currentChecklistSidebarStatus)) {
  //       const updatedCurrentChecklistSidebarStatus =
  //         currentChecklistSidebarStatus[userId]?.map((item) => {
  //           return item?.name === 'Review Customer List'
  //             ? { ...item, isCompleted: true }
  //             : item;
  //         });
  //       console.log(
  //         'Updating sidebar review customer list status : ',
  //         updatedCurrentChecklistSidebarStatus
  //       );
  //       localStorage.setItem(
  //         'cachedChecklistItemsSidebar',
  //         JSON.stringify({ [userId]: updatedCurrentChecklistSidebarStatus })
  //       );
  //       dispatch(
  //         updateChecklistSidebarCompletionStatus({
  //           [userId]: updatedCurrentChecklistSidebarStatus,
  //         })
  //       );
  //     }
  //   } catch (e) {
  //     console.error('Error setting the local state: ', e);
  //   }
  // }, []);

  const goToSyncCustomers = () => {
    return navigateFunctions.navigateToSyncCustomers();
  };
  const CreateCustomerDropdown = () => {
    return (
      <Hoverable>
        {(hovered) => (
          <CustomPopUp
            open={popup}
            disabled={assignSegments || removeSegments}
            onOpen={() => {
              setPopup(true);
              setFormEdited(false);
            }}
            onClose={() => {
              setFormEdited(true);

              setPopup(false);
            }}
            icon={
              <Button
                variant="outlined"
                startIcon={
                  <img
                    src={SHARED_SVGS.AddCircleIconBlue}
                    width={18}
                    height={18}
                    alt=""
                  />
                }
                endIcon={
                  <img
                    src={SHARED_SVGS.ArrowDownBlue}
                    alt=""
                    style={{
                      transition: 'transform 0.3s ease',
                      transform: popup ? 'rotate(180deg)' : 'rotate(0deg)',
                    }}
                  />
                }
                sx={{
                  // borderColor: '#78c4ef',
                  color: '#33A7E8',
                  textTransform: 'none',
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  backgroundColor: hovered || popup ? '#e8f4fb' : '#e8f4fb',
                  borderColor: hovered || popup ? '#78c4ef' : 'transparent',
                  '&:hover': {
                    backgroundColor: '#e0f2fe',
                    borderColor: '#33A7E8',
                  },
                  fontSize: {
                    xs: 14, // Default for extra small screens
                    sm: 14, // Small screens
                    md: 14, // Medium screens
                    lg: 14, // Large screens (up to 1440px)
                    xl: 16, // Extra large screens (1441px and above)
                  },
                }}
                className="usertour-qa-test-selector"
              >
                <span>Add Customer</span>
              </Button>
            }
            iconStyles={{
              padding: 4,
              // marginHorizontal: 2,
              // marginVertical: 4,
              fontFamily: theme.fontConfig.bold.fontFamily,
              color: colors.steelBlue.color,
              cursor: 'pointer',
              flexDirection: 'row',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              borderRadius: 4,
              backgroundColor: 'inherit',
            }}
            event="click"
            arrow={false}
            position={['bottom right', 'bottom right']}
            content={
              <View
                style={{
                  backgroundColor: theme.dropDown.background,
                  borderWidth: 1,
                  borderColor: colors.chineseWhite.primary,
                  borderRadius: 6,
                  borderStyle: 'solid',
                  paddingTop: 8,
                  paddingBottom: 8,
                }}
              >
                <Hoverable>
                  {(hovered) => (
                    <div
                      onClick={() => {
                        setIsOpenDrawer({ open: true, type: 'new' });
                        setPopup(false);
                        setSelectedAction(
                          selectedAction === CustomerActions.AddCustomer
                            ? ''
                            : CustomerActions.AddCustomer
                        );
                      }}
                      style={{
                        backgroundColor:
                          selectedAction === CustomerActions.AddCustomer ||
                          hovered
                            ? '#e8f4fb'
                            : 'transparent',
                        borderColor:
                          selectedAction === CustomerActions.AddCustomer ||
                          hovered
                            ? '#78c4ef'
                            : 'transparent',
                      }}
                    >
                      <div
                        style={{ ...styles.listItem, padding: '10px 16px' }}
                        className="customer-list-add-customer-button-text"
                      >
                        {/* <Icon
                          type={'feather'}
                          name={'plus-circle'}
                          size={18}
                          color={
                            selectedAction === CustomerActions.AddCustomer ||
                              hovered
                              ? '#3E3C3C'
                              : '#3E3C3C'
                          }
                          style={{
                            marginTop: 2,
                            fontWeight: 'bold',
                          }}
                        /> */}
                        <CustomSvg
                          svg={SVGS.AddCircleBlackIcon}
                          width={18}
                          height={18}
                          colors={{
                            fill:
                              selectedAction === CustomerActions.AddCustomer ||
                              hovered
                                ? '#000'
                                : '#000',
                          }}
                        />
                        <Text
                          style={[
                            styles.listText,
                            {
                              color:
                                selectedAction ===
                                  CustomerActions.AddCustomer || hovered
                                  ? theme.text.primary
                                  : theme.text.primary,
                              fontFamily: theme.fontConfig.regular.fontFamily,
                            },
                          ]}
                        >
                          {CustomerActions.AddCustomer}
                        </Text>
                      </div>
                    </div>
                  )}
                </Hoverable>

                <Hoverable>
                  {(hovered) => (
                    <div
                      onClick={() => {
                        setSelectedAction(
                          selectedAction === CustomerActions.SyncFromWhatApp
                            ? ''
                            : CustomerActions.SyncFromWhatApp
                        );
                        goToSyncCustomers();
                      }}
                      style={{
                        backgroundColor:
                          selectedAction === CustomerActions.SyncFromWhatApp ||
                          hovered
                            ? '#e8f4fb'
                            : 'transparent',
                      }}
                    >
                      <View style={[styles.listItem]}>
                        <CustomSvg
                          svg={SHARED_SVGS.WhatsAppIconComponent}
                          width={18}
                          height={18}
                          colors={{
                            fill:
                              selectedAction ===
                                CustomerActions.SyncFromWhatApp || hovered
                                ? '#000'
                                : '#000',
                          }}
                        />
                        <Text
                          style={[
                            styles.listText,
                            {
                              color:
                                selectedAction ===
                                  CustomerActions.SyncFromWhatApp || hovered
                                  ? theme.text.primary
                                  : theme.text.primary,
                              fontFamily: theme.fontConfig.regular.fontFamily,
                              paddingLeft: 8,
                            },
                          ]}
                        >
                          {CustomerActions.SyncFromWhatApp}
                        </Text>
                      </View>
                    </div>
                  )}
                </Hoverable>

                <Hoverable>
                  {(hovered) => (
                    <div
                      onClick={() => {
                        setSelectedAction(
                          selectedAction === CustomerActions.BulkUpload
                            ? ''
                            : CustomerActions.BulkUpload
                        );
                      }}
                      style={{
                        backgroundColor:
                          selectedAction === CustomerActions.BulkUpload ||
                          hovered
                            ? '#e8f4fb'
                            : 'transparent',
                      }}
                    >
                      <View style={[styles.listItem]}>
                        <CustomSvg
                          svg={SVGS.BulkUploadIcon}
                          width={18}
                          height={18}
                          colors={{
                            fill:
                              selectedAction === CustomerActions.BulkUpload ||
                              hovered
                                ? '#000'
                                : '#000',
                          }}
                        />
                        <Text
                          style={[
                            styles.listText,
                            {
                              color:
                                selectedAction === CustomerActions.BulkUpload ||
                                hovered
                                  ? theme.text.primary
                                  : theme.text.primary,
                              fontFamily: theme.fontConfig.regular.fontFamily,
                              paddingLeft: 8,
                            },
                          ]}
                        >
                          {CustomerActions.BulkUpload}
                        </Text>
                      </View>
                    </div>
                  )}
                </Hoverable>

                <Hoverable>
                  {(hovered) => (
                    <div
                      onClick={() => {
                        goToUploadCustomersHistory();
                      }}
                      style={{
                        backgroundColor:
                          selectedAction ===
                            CustomerActions.DownloadCustomers || hovered
                            ? '#e8f4fb'
                            : 'transparent',
                      }}
                    >
                      <View style={[styles.listItem]}>
                        <CustomSvg
                          svg={SVGS.UploadHistory}
                          height={18.5}
                          width={18.5}
                          colors={{
                            fill:
                              selectedAction ===
                                CustomerActions.DownloadCustomers || hovered
                                ? '#3E3C3C'
                                : '#3E3C3C',
                          }}
                        />
                        <Text
                          style={[
                            styles.listText,
                            {
                              color:
                                selectedAction ===
                                  CustomerActions.DownloadCustomers || hovered
                                  ? theme.text.primary
                                  : theme.text.primary,
                              fontFamily: theme.fontConfig.regular.fontFamily,
                            },
                          ]}
                        >
                          Bulk Upload History
                        </Text>
                      </View>
                    </div>
                  )}
                </Hoverable>
                {/* <Hoverable>
                  {({ hovered }) => (
                    <div
                      onClick={() => {
                        setSelectedAction(
                          selectedAction === CustomerActions.BulkInvite
                            ? ''
                            : CustomerActions.BulkInvite
                        );
                        setBulkInvite(
                          selectedAction === CustomerActions.BulkInvite
                            ? false
                            : true
                        );
                        setAssignSegments(false);
                        setRemoveSegments(false);
                        setPopup(false);
                      }}
                      style={{
                        backgroundColor:
                          selectedAction === CustomerActions.BulkInvite ||
                            hovered
                            ? '#e8f4fb'
                            : 'transparent',
                      }}
                    >
                      <View style={[styles.listItem]}>
                        <View style={{ marginLeft: -3.8 }}>
                          <CustomSvg
                            svg={SHARED_SVGS.AssignTeamMember_}
                            colors={{
                              fill:
                                selectedAction === CustomerActions.BulkInvite ||
                                  hovered
                                  ? '#33A7E8'
                                  : '#3E3C3C',
                            }}
                          />
                        </View>
                        <Text
                          style={[
                            styles.listText,
                            {
                              color:
                                selectedAction === CustomerActions.BulkInvite ||
                                  hovered
                                  ? '#33A7E8'
                                  : theme.text.primary,
                              fontFamily: theme.fontConfig.regular.fontFamily,
                              paddingLeft: 5.9,
                            },
                          ]}
                        >
                          Bulk Invite
                        </Text>
                      </View>
                    </div>
                  )}
                </Hoverable> */}

                <Hoverable>
                  {(hovered) => (
                    <div
                      onClick={() => {
                        setSelectedAction(
                          selectedAction === CustomerActions.DownloadCustomers
                            ? ''
                            : CustomerActions.DownloadCustomers
                        );
                        downloadCustomerList();
                      }}
                      style={{
                        backgroundColor:
                          selectedAction ===
                            CustomerActions.DownloadCustomers || hovered
                            ? '#e8f4fb'
                            : 'transparent',
                      }}
                    >
                      <View style={[styles.listItem]}>
                        <CustomSvg
                          svg={SVGS.Download}
                          height={18}
                          width={18}
                          colors={{
                            fill:
                              selectedAction ===
                                CustomerActions.DownloadCustomers || hovered
                                ? '#000'
                                : '#000',
                          }}
                        />
                        <Text
                          style={[
                            styles.listText,
                            {
                              color:
                                selectedAction ===
                                  CustomerActions.DownloadCustomers || hovered
                                  ? theme.text.primary
                                  : theme.text.primary,
                              fontFamily: theme.fontConfig.regular.fontFamily,
                            },
                          ]}
                        >
                          Download Customers
                        </Text>
                      </View>
                    </div>
                  )}
                </Hoverable>
                <Hoverable>
                  {(hovered) => (
                    <div
                      onClick={() => {
                        setSelectedAction(
                          selectedAction === CustomerActions.AssignSegments
                            ? ''
                            : CustomerActions.AssignSegments
                        );
                        setAssignSegments(
                          selectedAction === CustomerActions.AssignSegments
                            ? false
                            : true
                        );
                        setBulkInvite(false);
                        setRemoveSegments(false);
                        setPopup(false);
                      }}
                      style={{
                        backgroundColor:
                          selectedAction === CustomerActions.AssignSegments ||
                          hovered
                            ? '#e8f4fb'
                            : 'transparent',
                      }}
                    >
                      <View style={[styles.listItem]}>
                        <View>
                          {/* <SVGS.Pencil /> */}
                          {/* <img src={SVGS.EditPencilIcon} /> */}
                          <CustomSvg
                            svg={SVGS.EditPencilBlackIcon}
                            width={18}
                            height={18}
                            colors={{
                              fill:
                                selectedAction ===
                                  CustomerActions.AssignSegments || hovered
                                  ? '#000'
                                  : '#000',
                            }}
                          />
                        </View>
                        <Text
                          style={[
                            styles.listText,
                            {
                              color:
                                selectedAction ===
                                  CustomerActions.AssignSegments || hovered
                                  ? theme.text.primary
                                  : theme.text.primary,
                              fontFamily: theme.fontConfig.regular.fontFamily,
                              paddingLeft: 8,
                            },
                          ]}
                        >
                          Assign Segments/Routes
                        </Text>
                      </View>
                    </div>
                  )}
                </Hoverable>
                <div
                  style={{
                    height: '1px',
                    width: '100%',
                    marginBlock: '4px',
                    backgroundColor: 'rgb(240, 240, 240)',
                  }}
                ></div>
                <Hoverable>
                  {(hovered) => (
                    <div
                      onClick={() => {
                        setSelectedAction(
                          selectedAction === CustomerActions.RemoveSegments
                            ? ''
                            : CustomerActions.RemoveSegments
                        );
                        setRemoveSegments(
                          selectedAction === CustomerActions.RemoveSegments
                            ? false
                            : true
                        );
                        setBulkInvite(false);
                        setAssignSegments(false);
                        setPopup(false);
                      }}
                      style={{
                        backgroundColor:
                          selectedAction === CustomerActions.RemoveSegments ||
                          hovered
                            ? '#fcebe7'
                            : 'transparent',
                      }}
                    >
                      <View style={[styles.listItem]}>
                        <View>
                          <Icon
                            name="minuscircleo"
                            type="antdesign"
                            size={16}
                            color="#DD360C"
                          />
                        </View>
                        <Text
                          style={[
                            styles.listText,
                            {
                              color: '#DD360C',
                              fontFamily: theme.fontConfig.regular.fontFamily,
                              paddingLeft: 8,
                            },
                          ]}
                        >
                          Remove Segments/Routes
                        </Text>
                      </View>
                    </div>
                  )}
                </Hoverable>
              </View>
            }
          />
        )}
      </Hoverable>
    );
  };

  const EmptyViewCreateCustomerDropdown = () => {
    return (
      <Hoverable>
        {(hovered) => (
          <CustomPopUp
            open={createCustomerPopup}
            onOpen={() => {
              setCreateCustomerPopup(true);
              setFormEdited(false);
            }}
            onClose={() => {
              setFormEdited(true);

              setCreateCustomerPopup(false);
            }}
            icon={
              <Button
                variant="outlined"
                startIcon={
                  <img
                    src={SHARED_SVGS.AddCircleIconBlue}
                    width={18}
                    height={18}
                    alt=""
                  />
                }
                endIcon={
                  <img
                    src={SHARED_SVGS.ArrowDownBlue}
                    alt=""
                    style={{
                      transition: 'transform 0.3s ease',
                      transform: popup ? 'rotate(180deg)' : 'rotate(0deg)',
                    }}
                  />
                }
                sx={{
                  // borderColor: '#78c4ef',
                  color: '#33A7E8',
                  textTransform: 'none',
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  backgroundColor: hovered || popup ? '#e8f4fb' : '#e8f4fb',
                  borderColor: hovered || popup ? '#78c4ef' : 'transparent',
                  '&:hover': {
                    backgroundColor: '#e0f2fe',
                    borderColor: '#33A7E8',
                  },
                  fontSize: {
                    xs: 14, // Default for extra small screens
                    sm: 14, // Small screens
                    md: 14, // Medium screens
                    lg: 14, // Large screens (up to 1440px)
                    xl: 16, // Extra large screens (1441px and above)
                  },
                }}
                className="usertour-qa-test-selector"
              >
                <span>Add Customer</span>
              </Button>
            }
            iconStyles={{
              padding: 4,
              // marginHorizontal: 2,
              // marginVertical: 4,
              fontFamily: theme.fontConfig.bold.fontFamily,
              color: colors.steelBlue.color,
              cursor: 'pointer',
              flexDirection: 'row',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              borderRadius: 4,
              backgroundColor: 'inherit',
            }}
            event="click"
            arrow={false}
            position={['bottom right', 'bottom right']}
            content={
              <View
                style={{
                  backgroundColor: theme.dropDown.background,
                  borderWidth: 1,
                  borderColor: colors.chineseWhite.primary,
                  borderRadius: 6,
                  borderStyle: 'solid',
                  paddingTop: 8,
                  paddingBottom: 8,
                }}
              >
                <Hoverable>
                  {(hovered) => (
                    <div
                      onClick={() => {
                        setIsOpenDrawer({ open: true, type: 'new' });
                        setCreateCustomerPopup(false);
                        setSelectedAction(
                          selectedAction === CustomerActions.AddCustomer
                            ? ''
                            : CustomerActions.AddCustomer
                        );
                      }}
                      style={{
                        backgroundColor:
                          selectedAction === CustomerActions.AddCustomer ||
                          hovered
                            ? '#e8f4fb'
                            : 'transparent',
                        borderColor:
                          selectedAction === CustomerActions.AddCustomer ||
                          hovered
                            ? '#78c4ef'
                            : 'transparent',
                      }}
                    >
                      <div
                        style={{ ...styles.listItem, padding: '10px 16px' }}
                        className="customer-list-add-customer-button-text"
                      >
                        {/* <Icon
                          type={'feather'}
                          name={'plus-circle'}
                          size={18}
                          color={
                            selectedAction === CustomerActions.AddCustomer ||
                              hovered
                              ? '#3E3C3C'
                              : '#3E3C3C'
                          }
                          style={{
                            marginTop: 2,
                            fontWeight: 'bold',
                          }}
                        /> */}
                        <CustomSvg
                          svg={SVGS.AddCircleBlackIcon}
                          width={18}
                          height={18}
                          colors={{
                            fill:
                              selectedAction === CustomerActions.AddCustomer ||
                              hovered
                                ? '#000'
                                : '#000',
                          }}
                        />
                        <Text
                          style={[
                            styles.listText,
                            {
                              color:
                                selectedAction ===
                                  CustomerActions.AddCustomer || hovered
                                  ? theme.text.primary
                                  : theme.text.primary,
                              fontFamily: theme.fontConfig.regular.fontFamily,
                            },
                          ]}
                        >
                          {CustomerActions.AddCustomer}
                        </Text>
                      </div>
                    </div>
                  )}
                </Hoverable>

                <Hoverable>
                  {(hovered) => (
                    <div
                      onClick={() => {
                        goToUploadOrder();
                        setSelectedAction(
                          selectedAction === CustomerActions.BulkUpload
                            ? ''
                            : CustomerActions.BulkUpload
                        );
                      }}
                      style={{
                        backgroundColor:
                          selectedAction === CustomerActions.BulkUpload ||
                          hovered
                            ? '#e8f4fb'
                            : 'transparent',
                      }}
                    >
                      <View style={[styles.listItem]}>
                        <CustomSvg
                          svg={SVGS.BulkUploadIcon}
                          width={18}
                          height={18}
                          colors={{
                            fill:
                              selectedAction === CustomerActions.BulkUpload ||
                              hovered
                                ? '#000'
                                : '#000',
                          }}
                        />
                        <Text
                          style={[
                            styles.listText,
                            {
                              color:
                                selectedAction === CustomerActions.BulkUpload ||
                                hovered
                                  ? theme.text.primary
                                  : theme.text.primary,
                              fontFamily: theme.fontConfig.regular.fontFamily,
                              paddingLeft: 8,
                            },
                          ]}
                        >
                          {CustomerActions.BulkUpload}
                        </Text>
                      </View>
                    </div>
                  )}
                </Hoverable>
                <Hoverable>
                  {(hovered) => (
                    <div
                      onClick={() => {
                        goToUploadCustomersHistory();
                      }}
                      style={{
                        backgroundColor:
                          selectedAction ===
                            CustomerActions.DownloadCustomers || hovered
                            ? '#e8f4fb'
                            : 'transparent',
                      }}
                    >
                      <View style={[styles.listItem]}>
                        <CustomSvg
                          svg={SVGS.UploadHistory}
                          height={18.5}
                          width={18.5}
                          colors={{
                            fill:
                              selectedAction ===
                                CustomerActions.DownloadCustomers || hovered
                                ? '#3E3C3C'
                                : '#3E3C3C',
                          }}
                        />
                        <Text
                          style={[
                            styles.listText,
                            {
                              color:
                                selectedAction ===
                                  CustomerActions.DownloadCustomers || hovered
                                  ? theme.text.primary
                                  : theme.text.primary,
                              fontFamily: theme.fontConfig.regular.fontFamily,
                            },
                          ]}
                        >
                          Bulk Upload History
                        </Text>
                      </View>
                    </div>
                  )}
                </Hoverable>
              </View>
            }
          />
        )}
      </Hoverable>
    );
  };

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
      fontSize: 14,
      color: theme.text.tertiary,
    };

    return (
      <div style={styles.addActionSubHeaderContainer}>
        <div style={textStyle}>{firstText}</div>
        <Avatar size={24} cfa={true} title={assignedTeamMembers.name} />
        <div style={textStyle}>{assignedTeamMembers.name}</div>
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
    'filter',
    'download',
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
    if (getOnBoardingStatus()[0]?.length !== 0) {
      payload = {
        ...payload,
        body: {
          ...payload?.body,
          onboardingStatus: getOnBoardingStatus()[0],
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

  useEffect(() => {
    console.log('selectedId: ', selectedId);
    console.log(
      'selectedId isCustomerDetailsDrawerOpen: ',
      isCustomerDetailsDrawerOpen
    );
  }, [selectedId, isCustomerDetailsDrawerOpen]);

  useEffect(() => {
    if (
      locationStates &&
      locationStates?.openDrawer &&
      locationStates?.openDrawer === 'add'
    ) {
      setIsOpenDrawer({ open: true, type: 'new' });
      setSelectedAction(
        selectedAction === CustomerActions.AddCustomer
          ? ''
          : CustomerActions.AddCustomer
      );
      navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST, {
        state: {
          ...locationStates,
          openDrawer: null,
        },
        replace: true,
      });
    }
  }, [location]);

  useEffect(() => {
    console.log('isCustomerDetailsDrawerOpen: ', isCustomerDetailsDrawerOpen);
  }, [isCustomerDetailsDrawerOpen]);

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
          borderRadius: 6,
          borderWidth: 1,
          borderStyle: 'solid',
          borderColor: '#D9D9D9',
        }}
      >
        <div
          style={{ padding: '3px 12px 3px 18px', boxSizing: 'border-box' }}
          className="customers-screen-header-component"
        >
          <CustomHeader
            left={['heading']}
            right={customHeaderRightOptions}
            // heading={{
            //   text: isCfaReturnsToManualOrUploadReturnFlow
            //     ? 'Find customer & create return'
            //     : isCfaOrdersToManualOrderFlow
            //     ? 'Find Customer & add to cart'
            //     : isLedgerFlow
            //     ? 'Select Customer & Go to Ledger'
            //     : 'Customers',
            // }}
            heading={{
              text:
                selectedAction ||
                (isCfaReturnsToManualOrUploadReturnFlow
                  ? 'Find customer & create return'
                  : isCfaOrdersToManualOrderFlow
                  ? 'Find Customer & add to cart'
                  : isLedgerFlow
                  ? 'Select Customer & Go to Ledger'
                  : 'Customers'),
            }}
            pagination={{
              startRecord: startRecord,
              endRecord: endRecord,
              totalRecords: totalCount,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(totalCount / pageSize),
              pageSize: pageSize,
              setPageSize: onSelectPage,
            }}
            filter={{
              listInputItemOptions: [
                ListInputItemOptions.divisions,
                // ListInputItemOptions.groups,
                ListInputItemOptions.customerStatus,
                ListInputItemOptions.onboardingStatus,
              ],
              stringInputItemOptions: [
                StringInputItemOptions.customerCode,
                StringInputItemOptions.mobileNumber,
              ],
              treeInputItemOptions: [
                TreeInputItemOptions.threadRoutes,
                TreeInputItemOptions.threadSegments,
              ],
              sales: editIcon,
            }}
            search={{
              handleKeyEnter: handleKeyEnter,
              renderSearchCard: () => null,
              searchData: customerSearchListRes?.data?.customers ?? [],
              showSearchCard: false,
              isLoading: customerSearchListRes?.isLoading,
              showEnterIcon: true,
              placeholderText:
                'Search by Customer Name, Customer Code, Mobile Number',
            }}
            download={{
              onClick: () => setIsOpenDownloads(true),
            }}
            customComponents={[
              <Tooltip title="Custom Fields">
                <div
                  onClick={openCustomFieldsDrawer}
                  onMouseEnter={() => setIsSettingsHover(true)}
                  onMouseLeave={() => setIsSettingsHover(false)}
                  style={{
                    padding: '2px',
                    margin: '0px 8px',
                    transition: 'filter 0.2s ease',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: '2px',
                    ...(isSettingsHover ? { backgroundColor: '#EBF6FD' } : {}),
                  }}
                >
                  <CustomSvg
                    svg={SHARED_SVGS.SettingsIconComponent}
                    width={28}
                    height={28}
                    colors={{
                      fill: isSettingsHover ? '#32a7e8' : '#000000',
                    }}
                  />
                </div>
              </Tooltip>,
            ]}
            SiftScreenType={SiftScreenEnum.CUSTOMER_SCREEN}
            extraJSXElements={
              isZonoDigital &&
              loggedInUser !== 'distributor' &&
              !isLedgerFlow &&
              isUserPermittedToCreateCustomers
                ? [<CreateCustomerDropdown />]
                : isZonoDigital && loggedInUser !== 'distributor'
                ? [
                    // <Hoverable>
                    //   {({ hovered }) => (
                    //     <TouchableOpacity onClick={goToBulkLedgerUpload}>
                    //       <View
                    //         style={[
                    //           styles.buttonStyle,
                    //           {
                    //             width: 140,
                    //             backgroundColor:
                    //               hovered || popup ? '#e8f4fb' : 'transparent',
                    //             borderColor:
                    //               hovered || popup ? '#78c4ef' : 'transparent',
                    //           },
                    //         ]}
                    //       >
                    //         <View
                    //           style={{
                    //             backgroundColor: '#33A7E8',
                    //             borderRadius: 15,
                    //             flexDirection: 'row',
                    //             justifyContent: 'center',
                    //             alignItems: 'flex-end',
                    //             marginRight: 4,
                    //             paddingBottom: 0.3,
                    //             height: 18,
                    //             width: 18,
                    //           }}
                    //         >
                    //           <span style={{ color: '#fff' }}>+</span>
                    //         </View>
                    //         <Text
                    //           style={{
                    //             color: '#33A7E8',
                    //             fontFamily: theme.fontConfig.medium.fontFamily,
                    //             fontSize: 16,
                    //             marginBottom: 3,
                    //           }}
                    //         >
                    //           Bulk Upload
                    //         </Text>
                    //       </View>
                    //     </TouchableOpacity>
                    //   )}
                    // </Hoverable>,
                  ]
                : []
            }
          />
          <AppliedSmartFilterView
            extraJSXElements={{
              left:
                customerSearchListRes?.data?.customers?.length === 0
                  ? null
                  : [filterDownloadProduct()],
            }}
          />
        </div>
        {response?.isFetching ? (
          <View
            // @ts-ignore
            style={{ height: '83vh' }}
          >
            <TableSkeleton
              // columnCount={Object?.keys(columnConfig)?.length}
              columnCount={5}
            />
          </View>
        ) : response?.data?.customers?.length === 0 && !isEmptyView ? (
          response?.isSuccess && isSearchShow ? (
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
        ) : isEmptyView || isSearchShow ? (
          isSearchShow ? (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoSearchResultsImage}
              heading={'No Search Results Found'}
              text={
                'We couldn’t find any schemes matching your search. Try a different keyword.'
              }
              textContainerStyles={{
                width: '320px',
              }}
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
              navigate={navigate}
              bulkInvite={bulkInvite}
              setBulkInvite={setBulkInvite}
              setAssignSegments={setAssignSegments}
              setRemoveSegments={setRemoveSegments}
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
              onClickEdit={isZonoDigital ? onClickEdit : undefined}
              assignActionHandler={onPressAssignAction}
              refreshCustomerScreen={() => {
                buildData();
                setSelectedAction('');
                setAssignSegments(false);
                setRemoveSegments(false);
              }}
              setSelectedAction={setSelectedAction}
              selectedRows={selectedRows}
              setSelectedRows={setSelectedRows}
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
        getCustomerDetailsIsLoading={getCustomerDetailsResponse?.isFetching}
        customerDetailsDivisionSummary={undefined}
        selectedId={0}
        setIsOpenDeatilsDrawer={function (val: boolean): void {}}
        editOpenedFromList={false}
        eachCustomerCode={selectedCustomerCode}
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
    gap: 4,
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
