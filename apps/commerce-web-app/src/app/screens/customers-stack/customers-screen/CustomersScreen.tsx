/* eslint-disable react/jsx-no-useless-fragment */
import React, { useContext, useState, useEffect } from 'react';
import { EmptyCustomerView, EmptyView } from '@zonofi/seller-components';
import {
  CustomerSearchCard,
  CustomersData,
  generateColumns,
} from '@zonofi/commerce-masters-stack';
import { View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { AppliedSmartFilterView, useReactTableCell } from '@zonofi/seller-utilities';
import { CustomHeader, SVGS } from '@zonofi/commerce-design-system';
import { useRoute } from '@react-navigation/native';
import {
  getAppliedFilters,
  getConfigByTableKey,
  getFiltersActive,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getWorkspaceId,
  InputItem,
  ListInputItemOptions,
  StringInputItemOptions,
  useAppSelector,
  useGetProductsListMutation,
  useLazyGetCustomerListQuery,
  useLazyGetCustomerListSearchQuery,
  useLazyGetFilterDivisionsQuery,
} from '@zonofi/seller-rtk-store';

import { ThemeContext, LinearGradientCard } from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigate } from 'react-router-dom';

interface CustomersScreenProps {}

interface SortBy {
  sortBy: string;
  sortDirection: string;
}

const Customers: React.FC<CustomersScreenProps> = () => {
  const navigate = useNavigate();
  const isCfa = true;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [pageNo, setPageNo] = useState(1);
  const route = useRoute();
  const [isLoading, setIsLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [getCustomerList, response] = useLazyGetCustomerListQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [search, setSearch] = useState(false);
  const searchText = useAppSelector(getSearchKey);
  const [pageSize, setPageSize] = useState(20);
  const pricipalWorkspaceDetails = useAppSelector(getPrincipalWorkspaceDetails);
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
  const [sortDirection, setSortDirection] = useState('ASC');
  const updateIsAdditional = (key: any, value: boolean) => {
    console.log(123);
  };




  const getCustDivisions = () => {
    divisionFetch({
      workspaceId: workspaceId,
      pageNo: pageNo,
      dispatchDivisionFilter: true,
    });
  };

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
  };
  const isFiltersActive = useAppSelector(getFiltersActive);
  React.useEffect(() => {
    setPageNo(1);
  }, [searchText]);

  React.useEffect(() => {
    if (searchText.length === 0) {
      setIsSearchShow(false);
      buildData();
    }
  }, [searchText]);

  React.useEffect(() => {
    buildData();
  }, [pageNo, pageSize, appliedFilters]);

  React.useEffect(() => {
    if (response.data?.customers?.length > 0) {
      setIsEmptyView(false);
    }
  }, [response]);

  useEffect(() => {
    getCustDivisions();
  }, []);

  const buildData = async (sortBy?: SortBy) => {
    setIsLoading(true);
    let payloadObj: any = {
      workspaceId: workspaceId,
      includeCustomerGroupAssignments: 1,
      includeWorkspaceMembers: 1,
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
    getCustomerSearchList('keyEnter');
    // buildData()
  };

  React.useEffect(() => {
    setShowSearchCard(true);
    getCustomerSearchList('searchTerm');
  }, [searchText]);

  const renderSearchCard = (item: any, searchKey: string) => {
    return (
      <CustomerSearchCard
        companyName={item?.companyName ?? '-'}
        customerCode={item?.distributorCode}
        mobile={item?.phone ?? '-'}
        status={item?.status ?? '-'}
        cityName={item?.cityName ?? '-'}
        isActive={item?.isActive === 1 ? true : false}
      />
    );
  };

  const defaultColumnObject: Iterable<any> = [
    [
      'customerName',
      {
        name: 'Customer Name',
        width: '9',
        isSortBy: false,
        isNumberList: false,
        type: 'entityName',
      },
    ],
    [
      'status',
      {
        name: 'Status',
        width: '9',
        isSortBy: false,
        isNumberList: false,
        type: 'customerStatus',
      },
    ],
    [
      'customerCode',
      {
        name: 'Customer Code',
        width: '6',
        isSortBy: false,
        isNumberList: false,
        type: 'defaultWithPopUp',
      },
    ],
    [
      // modify
      'mobile',
      {
        name: 'Mobile Number',
        width: '6',
        isSortBy: false,
        isNumberList: false,
        type: 'default',
      },
    ],
    [
      'divisionCount',
      {
        name: 'No. of Divisions',
        width: '8',
        isSortBy: true,
        isNumberList: false,
        type: 'default',
      },
    ],
    [
      'dlNumber',
      {
        name: 'DL Number',
        width: '6',
        isSortBy: false,
        isNumberList: false,
        type: 'default',
      },
    ],
    [
      'gstin',
      {
        name: 'GST Number',
        width: '6',
        isSortBy: false,
        isNumberList: false,
        type: 'default',
      },
    ],
    [
      'customerGroups',
      {
        name: 'Groups',
        width: '9',
        isSortBy: false,
        isNumberList: false,
        type: 'groups',
      },
    ],
  ];
  const actionColumns = [];
  const additionalColumns = [];
  const defaultColumnMap = new Map(defaultColumnObject);



  let listData = [];
  if (isSearchShow && response.isSuccess) {
    listData = customerSearchEnterListRes?.data?.customers;
  } else if (response.isSuccess) {
    console.log(response, 'response', response?.data?.customers);
    listData = response?.data?.customers;
  }

  listData = listData.map((item) => {
    return {
      ...item,
      customerName: {
        companyName: item?.companyName,
        profilePic: item?.profilePic,
      },
      customerCode: item?.distributorCode,
      mobile: item.phone?.slice(1, 13) ?? '-',
    };
  });

  const handleNavigate = (id: number) => {
    // navigate(
    //   `/admin/${checkRouteType(
    //     principalWorkspaceDetails?.type ?? ''
    //   )}/poOrderDetails?oid=${id}`
    // );
    // dispatch(updateHeaderVisible(false));
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.sortbyIcon,
    handleNavigate
  );

  return (
    <LinearGradient
      colors={[
        theme.table.linearGradient.primary,
        theme.table.linearGradient.secondary,
      ]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
        height: '100%',
      }}
    >
      <LinearGradientCard
        cardStyle={[
          {
            margin: 8,
            marginTop: 0,
            borderRadius: 4,
            flex: 1,
          },
        ]}
      >
        <View style={{ height: '8%' }}>
          <CustomHeader
            left={['heading']}
            right={['search', 'filter', 'break', 'pagination']}
            heading={{ text: 'Customers' }}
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
            }}
          />
        </View>
        <View style={{ height: '92%', zIndex: -1 }}>
          <AppliedSmartFilterView />
          {response?.isFetching ? (
            <View style={{ flex: 1, height: '100vh' }}>
              <ActivityIndicator
                color={'#9295A5'}
                animating
                size={'large'}
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              />
            </View>
          ) : (
            <View
              style={{
                display: 'flex',
                width: '100%',
                height: '100%',
              }}
            >
              {response?.data?.customers?.length === 0 && !isEmptyView ? (
                <>{response?.isSuccess && <EmptyCustomerView />}</>
              ) : (
                <>
                  {isEmptyView ? (
                    <EmptyView
                      image={SVGS.NoSearchResults}
                      header={'No Search Results Found.'}
                      subHeader={' '}
                    />
                  ) : (
                    // <></>
                    <CustomersData
                      customersList={listData}
                      buildData={buildData}
                      pageNo={pageNo}
                      columns={columns}
                      setSortBy={setSortBy}
                      sortDirection={sortDirection}
                      setSortDirection={setSortDirection}
                      columnConfig={columnConfig}
                      setColumnConfig={updateIsAdditional}
                      navigate={navigate}

                    />
                  )}
                </>
              )}
            </View>
          )}
        </View>
      </LinearGradientCard>
    </LinearGradient>
  );
};

export const CustomersScreen = Customers;
