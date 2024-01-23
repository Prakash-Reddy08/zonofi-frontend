/* eslint-disable react/jsx-no-useless-fragment */
import React, { useContext, useState, useEffect, useMemo } from 'react';
import {
  CustomerSearchCard,
  CustomersData,
  CustomerDetailsDrawer,
  CfaSelectionModal,
} from '@zonofi/commerce-masters-stack';
import { Pressable, StyleSheet, View, Text } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  useDrawer,
  useGetLoggedInUserType,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import { EmptyView, PNGS, SVGS } from '@zonofi/commerce-design-system';
import {
  getAppliedFilters,
  clearAppliedFilter,
  getConfigByTableKey,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getWorkspaceId,
  InputItem,
  ListInputItemOptions,
  StringInputItemOptions,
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
  getConfigByDrawerKey,
  useLazySearchCustomerQuery,
  CustomerFormDetails,
  AssignedTeamMember as MemberList,
} from '@zonofi/seller-rtk-store';
import {
  AddActionModal,
  AllInclusiveDrawer,
  CustomPopUp,
  CustomSvg,
  Environment,
  TableSkeleton,
  ThemeContext,
  colors,
  getConfigValue,
} from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';
import { useLocation, useNavigate } from 'react-router-dom';
import { SearchAndAddProductsHeader } from '@zonofi/commerce-order-stack';
import { Hoverable } from 'react-native-web-hover';
import { isEmpty } from 'lodash';
import { SelectChangeEvent } from '@mui/material';
import { AssignTeamMemberToCustomer } from '@zonofi/commerce-masters-stack';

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
  const [getCustomerList, response] = useLazyGetCustomerListQuery();
  const [getCustomerDetails, getCustomerDetailsResponse] =
    useLazySearchCustomerQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [search, setSearch] = useState(false);
  const searchText = useAppSelector(getSearchKey);
  const [pageSize, setPageSize] = useState(20);
  const pricipalWorkspaceDetails = useAppSelector(getPrincipalWorkspaceDetails);
  const cfaView = useGetLoggedInUserType() === 'cfa';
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

  const columnConfig = useAppSelector(getConfigByTableKey('customers'));
  const cfaColumnConfig = useAppSelector(getConfigByTableKey('cfaCustomers'));
  const cfaSelectCustomerConfig = useAppSelector(
    getConfigByTableKey('cfaSelectCustomer')
  );
  const [sortDirection, setSortDirection] = useState('ASC');
  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;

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

  const [isOpenDrawer, setIsOpenDrawer] = useState<{
    open: boolean;
    type: 'edit' | 'details' | 'new';
  }>({
    open: false,
    type: 'new',
  });

  const drawerConfig = useAppSelector(getConfigByDrawerKey('CustomerDrawer'));

  const detailsInitialState = useMemo(() => {
    return {
      name: '',
      code: '',
      mobile: '',
      email: '',
      address: '',
      pin: '',
      state: '',
      city: '',
      gst: '',
      cst: '',
      dlNumber: '',
      dlExpiry: '',
      upDownCountry: '',
      teamMember: '',
    };
  }, []);

  const [customerDetails, setCustomerDetails] =
    useState<CustomerFormDetails>(detailsInitialState);
  const [formEdited, setFormEdited] = useState(false);
  const [errorModal, setErrorModal] = useState({
    show: false,
    message: '',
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
      name: assignedMember.name,
      memberList: assignedMember.memberList,
    });

    setOpenAddActionModal(true);
  };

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
    const onBoardingStatus: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[
        ListInputItemOptions.onboardingStatus
      ]?.filter((x) => x.selected);
    let onboardingStatus;
    onBoardingStatus?.forEach((x) => {
      if (x.value === 'Not Invited') {
        onboardingStatus = 'N';
      } else if (x.value === 'Invited') {
        onboardingStatus = 'P';
      } else if (x.value === 'Accepted') {
        onboardingStatus = 'A';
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
        onBoardingStatus?.length > 0 ||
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

  const goToUploadOrder = () => {
    return navigateFunctions.navigateToUploadCustomers();
  };

  const CreateCustomerDropdown = () => {
    return (
      <Hoverable>
        {({ hovered }) => (
          <CustomPopUp
            icon={
              <>
                Add Customer&nbsp;
                <CustomSvg
                  svg={SVGS.DropDown}
                  colors={{
                    fill: colors.steelBlue.color,
                  }}
                />
              </>
            }
            iconStyles={{
              padding: 10,
              marginHorizontal: 2,
              marginVertical: 4,
              fontFamily: theme.fontConfig.bold.fontFamily,
              color: colors.steelBlue.color,
              cursor: 'pointer',
              flexDirection: 'row',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              borderRadius: 4,
              backgroundColor: hovered ? '#4481B41F' : 'inherit',
            }}
            event="click"
            arrow={false}
            position={['bottom left', 'bottom right']}
            content={
              <View
                style={{
                  backgroundColor: theme.dropDown.background,
                  borderWidth: 1,
                  borderColor: colors.chineseWhite.primary,
                  borderRadius: 6,
                  borderStyle: 'solid',
                }}
              >
                <Pressable
                  onPress={() => setIsOpenDrawer({ open: true, type: 'new' })}
                  style={[]}
                >
                  <View style={[styles.listItem]}>
                    <CustomSvg
                      svg={SVGS.AddCircle}
                      colors={{
                        fill: colors.steelBlue.color,
                      }}
                    />
                    <Text
                      style={[
                        styles.listText,
                        {
                          color: theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                        },
                      ]}
                    >
                      Add Customer
                    </Text>
                  </View>
                </Pressable>
                <Pressable onPress={goToUploadOrder} style={[]}>
                  <View style={[styles.listItem]}>
                    <CustomSvg
                      svg={SVGS.UploadIcon}
                      colors={{ fill: theme.text.primary }}
                    />
                    <Text
                      style={[
                        styles.listText,
                        {
                          color: theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                        },
                      ]}
                    >
                      Bulk Upload Customer
                    </Text>
                  </View>
                </Pressable>
              </View>
            }
          />
        )}
      </Hoverable>
    );
  };

  const onCloseAddCustomerDrawer = (refreshList: boolean) => {
    setIsOpenDrawer({
      open: false,
      type: 'new',
    });
    if (refreshList) {
      // getProducts();
    } else {
      setCustomerDetails(detailsInitialState);
    }
  };

  const onChange = (
    e:
      | React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
      | SelectChangeEvent<string>,
    name: string
  ) => {
    setFormEdited(true);
    setCustomerDetails((prevState) => {
      return {
        ...prevState,
        [name]: e.target.value,
      };
    });
  };

  const drawer = useDrawer({
    drawerConfig,
    onChange,
    onChangeDropdown: onChange,
    dropdownOptions: {
      state: ['Telangana', 'Punjab', 'Gujrat'],
    },
    formDetails: customerDetails,
  });

  const onSave = () => {};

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

  useEffect(() => {
    if (
      getCustomerDetailsResponse?.isSuccess &&
      getCustomerDetailsResponse?.data
    ) {
      const details = getCustomerDetailsResponse?.data;
      setCustomerDetails({
        name: details?.name,
        code: details?.distributorCode,
        mobile: details?.telephone,
        email: details?.email,
        address: details?.physicalAddress?.address1,
        pin: details?.postalCode,
        state: details?.stateDetails?.name,
        city: details?.cityName,
        gst: details?.gstin,
        cst: details?.CSTNumber,
        dlNumber: details?.dlNumber,
        dlExpiry: details?.dlExpiry,
        upDownCountry: '',
        teamMember: '',
      });
    }
  }, [getCustomerDetailsResponse]);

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
          borderRadius: 4,
        }}
      >
        <View style={{ paddingVertical: 10, paddingHorizontal: 12 }}>
          <CustomHeader
            left={['heading']}
            right={['search', 'filter', 'other', 'break', 'pagination']}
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
                ListInputItemOptions.groups,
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
            extraJSXElements={
              isZonoDigital && !isLedgerFlow ? [<CreateCustomerDropdown />] : []
            }
          />
          <AppliedSmartFilterView />
        </View>
        {response?.isFetching ? (
          <View style={{ height: '83vh' }}>
            <TableSkeleton
              // columnCount={Object?.keys(columnConfig)?.length}
              columnCount={5}
            />
          </View>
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
          <View style={{ zIndex: -1, flex: 1 }}>
            <CustomersData
              customersList={listData}
              buildData={buildData}
              pageNo={pageNo}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              //@ts-ignore
              columnConfig={selectedConfig}
              navigate={navigate}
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
          </View>
        )}
      </LinearGradient>
      <AddActionModal
        isOpen={openAddActionModal}
        headerText={
          assignedTeamMembers.actionType === 'Assign'
            ? 'Assign team members'
            : 'Remove team members'
        }
        subHeaderText={
          assignedTeamMembers.actionType === 'Assign'
            ? `to customer ${assignedTeamMembers.name}`
            : `from customer ${assignedTeamMembers.name}`
        }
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
      <AllInclusiveDrawer
        open={isOpenDrawer?.open}
        closeDrawer={onCloseAddCustomerDrawer}
        type={isOpenDrawer?.type}
        isLoading={getCustomerDetailsResponse?.isLoading}
        isError={getCustomerDetailsResponse?.isError}
        btnIsLoading={false}
        btnText={false ? 'Please Wait...' : 'Save'}
        isBtnDisabled={false}
        onSubmit={onSave}
        tabs={drawer.tabs}
        formEdited={formEdited}
        setFormEdited={setFormEdited}
        drawerName="Customer"
      />
    </>
  );
};

const styles = StyleSheet.create({
  listItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    cursor: 'pointer',
    alignItems: 'center',
    flexDirection: 'row',
  },
  listText: {
    paddingLeft: 8,
    fontSize: 16,
  },
});

export const CustomersScreen = Customers;
