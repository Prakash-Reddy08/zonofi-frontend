import React, { useContext, useState, useEffect, useMemo } from 'react';
import {
  CustomerSearchCard,
  CustomersData,
  CustomerDetailsDrawer,
  CustomerAddDrawer,
  DownloadCustomersDrawer,
} from '@zonofi/commerce-customers-stack';
import {
  TouchableOpacity,
} from 'react-native';
import {
  AppliedSmartFilterView,
  CustomHeader,
  HeaderFeatures,
  Toast,
} from '@zonofi/seller-design-system';
import {
  DropDownProps,
  EmptyView,
  HeaderDropDown,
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
  getUserData,
  DownloadCustomerListRequest,
  DownloadGeneratedCustomerListResponse,
  ColumnConfig,
  CustomerActions,
} from '@zonofi/seller-rtk-store';
import {
  AddActionModal,
  Avatar,
  CFA_COMMERCE_APP_ROUTES,
  CustomPopUp,
  CustomSvg,
  Environment,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';
import { useLocation, useNavigate } from 'react-router-dom';
import { SearchAndAddProductsHeader } from '@zonofi/commerce-orders-stack';
import { Hoverable } from 'react-native-web-hover';
import { isEmpty } from 'lodash';
import { AssignTeamMemberToCustomer } from '@zonofi/commerce-customers-stack';
import Icon from 'react-native-easy-icon';
import { CfaSelectionModal } from '@zonofi/commerce-common';
import { getConfigValue } from '@zonofi/common';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import _ from 'lodash';
import { fetchEventSource } from '@microsoft/fetch-event-source';
import './customers.scss';
interface SortBy {
  sortBy: string;
  sortDirection: string;
}

interface AssignedTeamMember {
  customerId: string;
  actionType: 'Remove' | 'Assign';
  name: string;
  memberList: MemberList[];
}

interface TostMsg {
  toast: boolean;
  toastType: ToastType;
  msg: string;
  title: string;
  extraComponents?: JSX.Element | null;
}

const Customers: React.FC = () => {
  const location = useLocation();
  const parentPath = location.state && location.state.parentPath;
  const navigate = useNavigate();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [pageNo, setPageNo] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [isCustomerDetailsDrawerOpen, setIsCustomerDetailsDrawerOpen] =
    useState(false);
  const [selectedId, setSelectedId] = useState('');

  const [endRecord, setEndRecord] = useState(0);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const [getCustomerList, response] = useLazyGetCustomerListQuery();
  const [getCustomerDetails, getCustomerDetailsResponse] =
    useLazySearchCustomerQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [search, setSearch] = useState(false);
  const searchText = useAppSelector(getSearchKey);
  const [pageSize, setPageSize] = useState(20);
  const pricipalWorkspaceDetails = useAppSelector(getPrincipalWorkspaceDetails);
  const cfaView =
    useGetLoggedInUserType() === 'cfa' || useGetLoggedInUserType() === 'sales';
  const loggedInUser = useGetLoggedInUserType();
  const [openSelectionModal, setOpenSelectionModal] = useState(false);
  const navigateFunctions = useAppSelector(getNavigateFunctions);

  const editIcon = pricipalWorkspaceDetails?.type === 'S';
  const [fetchCustomerSearchList, customerSearchListRes] =
    useLazyGetCustomerListSearchQuery();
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
  const [sortDirection, setSortDirection] = useState('ASC');
  const [selectedAction, setSelectedAction] = useState('');

  const columnConfig = useAppSelector(getConfigByTableKey('customers'));
  const cfaColumnConfig = useAppSelector(getConfigByTableKey('cfaCustomers'));
  const cfaSelectCustomerConfig = useAppSelector(
    getConfigByTableKey('cfaSelectCustomer')
  );

  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;

  const accessToken = useAppSelector(getToken);
  const userId = useAppSelector(getUserData).id;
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

    setOpenAddActionModal(true);
  };

  const [isOpenDownloads, setIsOpenDownloads] = useState(false);
  const [popup, setPopup] = useState(false);
  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
    extraComponents: null,
  });

  const [downloadCustomerListAPI, downloadCustomerListAPIResponse] =
    useInitiateCustomerListDownloadMutation();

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

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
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
      }
      return '';
    });

    return status;
  };

  const buildData = async (sortBy?: SortBy) => {
    setIsLoading(true);
    let payloadObj: any = {
      workspaceId: workspaceId,
      includeCustomerGroupAssignments: 1,
      includeWorkspaceMembers: 1,
      includeTeamCustomersMapping: true,
      pageNo: pageNo,
      pageSize: pageSize,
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
    const customerCode =
      appliedFilters?.stringInputItem &&
      appliedFilters?.stringInputItem[StringInputItemOptions.customerCode];
    if (customerCode?.length > 0) {
      payloadObj = { ...payloadObj, customerCode: customerCode };
    }
    const mobileNumber =
      appliedFilters?.stringInputItem &&
      appliedFilters?.stringInputItem[StringInputItemOptions.mobileNumber];

    const statusCode: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[
        ListInputItemOptions.customerStatus
      ]?.filter((x) => x.selected);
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

    if (selectedRoutes?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customerGroupIds: selectedRoutes.map((x) => x.id),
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
    setShowSearchCard(false);
    setPageNo(1);
    getCustomerSearchList('keyEnter');
    // buildData()
  };

  React.useEffect(() => {
    if (searchText?.length > 2) {
      setShowSearchCard(true);
      getCustomerSearchList('searchTerm');
    }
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
  }

  useEffect(() => {
    setUpdatedColumnConfig(selectedConfig);
  }, []);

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
    } else {
      const updatedConfig = {
        ...selectedConfig,
        customerSelection: {
          ...selectedConfig?.customerSelection,
          isCheckboxField: bulkInvite ? true : false,
        },
      };
      setUpdatedColumnConfig(updatedConfig);
    }
  }, [bulkInvite]);

  const goToUploadOrder = () => {
    setPopup(false);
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

  const customerDropDownItems: DropDownProps[] = [
    {
      name: CustomerActions.AddCustomer,
      onClick: () => {
        setIsOpenDrawer({ open: true, type: 'new' });
        setPopup(false);
        setSelectedAction(
          selectedAction === CustomerActions.AddCustomer
            ? ''
            : CustomerActions.AddCustomer
        );
      },
      icon: {
        iconType: 'feather',
        iconName: 'plus-circle',
        size: 18,
      },
    },
    {
      name: CustomerActions.BulkUpload,
      svgIcon: {
        svg: SVGS.UploadIcon,
      },
      onClick: () => {
        goToUploadOrder();
        setSelectedAction(
          selectedAction === CustomerActions.BulkUpload
            ? ''
            : CustomerActions.BulkUpload
        );
      },
    },
    {
      name: 'Bulk Invite',
      svgIcon: { svg: SHARED_SVGS.AssignTeamMember_, size: '24px' },
      onClick: () => {
        setSelectedAction(
          selectedAction === CustomerActions.BulkInvite
            ? ''
            : CustomerActions.BulkInvite
        );
        setBulkInvite(
          selectedAction === CustomerActions.BulkInvite ? false : true
        );
      },
    },
    {
      name: 'Download Customers',
      svgIcon: {
        svg: SVGS.Download,
        size: 18.5,
      },
      onClick: () => {
        setSelectedAction(
          selectedAction === CustomerActions.DownloadCustomers
            ? ''
            : CustomerActions.DownloadCustomers
        );
        downloadCustomerList();
      },
    },
  ];

  const customerDropDown = () => {
    return (
      <HeaderDropDown
        leftIcon={
          <Icon
            type={'antdesign'}
            color="#33a7e8"
            name={'pluscircle'}
            size={18}
          />
        }
        dropDownTitle={'Add Customer'}
        doropDownItems={customerDropDownItems}
      />
    );
  };

  const onClickEdit = (selectedCustomerId: number) => {
    setIsOpenDrawer({
      open: true,
      type: 'edit',
    });
    getCustomerDetails({
      workspaceId: workspaceId,
      inviteId: selectedCustomerId?.toString(),
      includeInactive: true,
      includeCFA: true,
    });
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
      <div className="customer-add-action-subheader-con">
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
        },
      };
    }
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
    console.log('useEffect running');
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

  return (
    <div>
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
          borderRadius: 4,
        }}
      >
        <div style={{ padding: '10px 12px' }}>
          <CustomHeader
            left={['heading']}
            right={customHeaderRightOptions}
            heading={{
              text: isCfaReturnsToManualOrUploadReturnFlow
                ? 'Find customer & create return'
                : isCfaOrdersToManualOrderFlow
                ? 'Find Customer & add to cart'
                : isLedgerFlow
                ? 'Select Customer & Go to Ledger'
                : 'Customers',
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
              sales: editIcon,
            }}
            search={{
              handleKeyEnter: handleKeyEnter,
              renderSearchCard: renderSearchCard,
              searchData: customerSearchListRes?.data?.customers ?? [],
              showSearchCard: showSearchCard,
              isLoading: customerSearchListRes?.isLoading,
              placeholderText:
                'Search by Customer Name, Customer Code, Mobile Number',
            }}
            download={{
              onClick: () => setIsOpenDownloads(true),
            }}
            extraJSXElements={
              isZonoDigital &&
              loggedInUser !== 'distributor' &&
              !isLedgerFlow &&
              isUserPermittedToCreateCustomers
                ? [customerDropDown()]
                : isZonoDigital && loggedInUser !== 'distributor'
                ? [
                    <Hoverable>
                      {({ hovered }) => (
                        <TouchableOpacity onPress={goToBulkLedgerUpload}>
                          <div
                            className="customer-button-style"
                            style={{
                              width: '140px',
                              backgroundColor:
                                hovered || popup ? '#e8f4fb' : 'transparent',
                              borderColor:
                                hovered || popup ? '#78c4ef' : 'transparent',
                            }}
                          >
                            <div
                              style={{
                                backgroundColor: '#33A7E8',
                                borderRadius: '15px',
                                flexDirection: 'row',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'flex-end',
                                marginRight: '4px',
                                paddingBottom: '0.3px',
                                height: '18px',
                                width: '18px',
                              }}
                            >
                              <span style={{ color: '#fff' }}>+</span>
                            </div>
                            <span
                              style={{
                                color: '#33A7E8',
                                fontFamily: theme.fontConfig.medium.fontFamily,
                                fontSize: '16px',
                                marginBottom: '3px',
                              }}
                            >
                              Bulk Upload
                            </span>
                          </div>
                        </TouchableOpacity>
                      )}
                    </Hoverable>,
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
          <div
            // @ts-ignore
            style={{ height: '100vh', display: 'flex' }}
          >
            <TableSkeleton
              // columnCount={Object?.keys(columnConfig)?.length}
              columnCount={5}
            />
          </div>
        ) : response?.data?.customers?.length === 0 && !isEmptyView ? (
          response?.isSuccess && (
            <EmptyView
              image={PNGS.People}
              header={'No customers added'}
              subHeader={' '}
              minHeight="84vh"
              action={{ text: 'Add Customer', function: () => {} }}
            />
          )
        ) : isEmptyView ? (
          <EmptyView
            image={SVGS.NoSearchResults}
            header={'No Search Results Found.'}
            subHeader={' '}
            minHeight="84vh"
          />
        ) : (
          <div style={{ zIndex: -1, flex: 1 }}>
            <CustomersData
              customersList={listData}
              buildData={buildData}
              pageNo={pageNo}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              //@ts-ignore
              columnConfig={updatedColumnConfig}
              navigate={navigate}
              bulkInvite={bulkInvite}
              setBulkInvite={setBulkInvite}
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
            />
          </div>
        )}
      </LinearGradient>
      <AddActionModal
        isOpen={openAddActionModal}
        headerText={'Assign team members'}
        subHeader={<AddActionSubHeader />}
        onClose={() => setOpenAddActionModal(false)}
      >
        <AssignTeamMemberToCustomer
          customerId={assignedTeamMembers.customerId}
          actionType={assignedTeamMembers.actionType}
          memberList={assignedTeamMembers.memberList}
          toggleAssignedTeamMemberToCustomerAction={
            toggleAssignedTeamMemberAction
          }
          handlePostAction={buildData}
        />
      </AddActionModal>
      <CustomerDetailsDrawer
        open={isCustomerDetailsDrawerOpen}
        closeDrawer={() => setIsCustomerDetailsDrawerOpen(false)}
        selectedId={selectedId}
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
      <CustomerAddDrawer
        isOpenDrawer={isOpenDrawer}
        setIsOpenDrawer={setIsOpenDrawer}
        getCustomers={buildData}
        customerDetailsResponse={getCustomerDetailsResponse?.data}
        getCustomerDetailsIsLoading={getCustomerDetailsResponse?.isFetching}
        getCustomerDetailsIsError={getCustomerDetailsResponse?.isError}
      />
    </div>
  );
};

export const CustomersScreen = Customers;
