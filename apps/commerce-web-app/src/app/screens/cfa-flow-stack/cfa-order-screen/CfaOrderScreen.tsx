import {
  CreateOrderDropdown,
  OrderSearchCard,
  OrdersList,
} from '@zonofi/commerce-masters-stack';
import {
  LinearGradientCard,
  LoadingSpinner,
  PHARMA_CFA_COMMERCE_APP_ROUTES,
  PHARMA_CFA_COMMERCE_ROUTES_VARIABLES,
  ThemeContext,
  highlight,
  useComponentDidUpdate,
} from '@zonofi/shared';
import React, { useContext, useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { ROUTES } from '../../../navigation';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  getAppliedFilters,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useListOrdersMutation,
  dispatch,
  updateColumnToggleState,
  ListInputItemOptions,
  getSearchKey,
  clearAppliedFilter,
  updateSearchKey,
  updateSearchActive,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { UseTableConfigSelector } from '@zonofi/seller-utilities';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { useLocation, useNavigate } from 'react-router-dom';
import _ from 'lodash';

export const CfaOrderScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const navigate = useNavigate();
  const location = useLocation();
  const searchTerm = useAppSelector(getSearchKey);

  const [fetch, response] = useListOrdersMutation();
  const [fetchOrdersEnterlist, ordersEnterlistResponse] =
    useListOrdersMutation();
  const [fetchSearch, orderSearchResponse] = useListOrdersMutation();

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const columnConfig = UseTableConfigSelector('Orders');
  const selectedOrderTab = location.state && location.state.selectedTab;
  const [selectedTab, setSelectedTab] = useState(selectedOrderTab ?? 0);
  const [pageNo, setPageNo] = useState(location?.state?.pageNo ?? 1);
  const [pageSize, setPageSize] = useState(location?.state?.pageSize ?? 20);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [openCalender, setOpenCalender] = useState(false);
  const [sortBy, setSortBy] = useState('orderPlacedAt');
  const [sortDirection, setSortDirection] = useState('DESC');
  const [wfcCount, setWFCCount] = useState(0);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [filterEmpty, setFilterEmpty] = useState(false);

  const getSelectedIds = (key) => {
    const listInputItem = appliedFilters?.listInputItem;
    const selectedFilters = listInputItem && Object.entries(listInputItem);
    const found = selectedFilters?.find(([k]) => k === key);
    return found ? found[1]?.filter((x) => x.selected)?.map((x) => x.id) : [];
  };

  const handleNavigate = (id: number) => {
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
    navigate(PHARMA_CFA_COMMERCE_ROUTES_VARIABLES.ORDERS_VIEW_DETAILS(id), {
      state: { selectedTab, pageNo, pageSize },
    });
  };

  React.useEffect(() => {
    getWFCOrders('searchTerm')
      .unwrap()
      .then((result) => {
        setWFCCount(result.totalRecords);
      });
  }, []);

  const fetchCfaOrdersList = (eventType: string) => {
    const commonOptions = {
      params: {
        customerWorkspaceId: selectedPrincipal.customerId,
        workspaceId: selectedPrincipal.sellerId,
      },
      body: {
        workspaceId: selectedPrincipal.sellerId,
        customerId: selectedPrincipal.inviteId,
        pageNo,
        pageSize,
        sortBy: sortBy,
        sortDirection: sortDirection,
        includeSummary: true,
        includeInvoice: true,
        includeCustomer: true,
        startDate: moment(dateSelectionRange?.startDate.toString()).format(
          'YYYY-MM-DD'
        ),
        endDate: moment(dateSelectionRange?.endDate.toString()).format(
          'YYYY-MM-DD'
        ),
        filterModel: {
          divisionIds: getSelectedIds(ListInputItemOptions.divisions),
          cfaIds: getSelectedIds(ListInputItemOptions.cfa),
          status: getSelectedIds(ListInputItemOptions.orderStatus),
          customerIds: getSelectedIds(ListInputItemOptions.cfaCustomers),
        },
        searchKeyword: searchTerm,
      },
      dispatchFilters: Object.keys(appliedFilters)?.length === 0,
    };

    if (searchTerm) {
      if (eventType === 'keyEnter') {
        fetchOrdersEnterlist(commonOptions);
        return;
      }
      fetchSearch(commonOptions);
      return;
    }
    fetch(commonOptions);
  };

  React.useEffect(() => {
    if (selectedPrincipal.sellerId) {
      fetchCfaOrdersList('searchTerm');
    }
  }, [selectedPrincipal]);

  React.useEffect(() => {
    if (selectedTab === 0) {
      fetchCfaOrdersList('searchTerm');
    } else {
      getWFCOrders('searchTerm');
    }
  }, [
    selectedTab,
    dateSelectionRange,
    appliedFilters,
    pageNo,
    pageSize,
    sortBy,
    sortDirection,
  ]);

  const getWFCOrders = (eventType: string) => {
    const commonOptions = {
      params: {
        customerWorkspaceId: selectedPrincipal.customerId,
        workspaceId: selectedPrincipal.sellerId,
      },
      body: {
        workspaceId: selectedPrincipal.sellerId,
        customerId: selectedPrincipal.inviteId,
        pageNo,
        pageSize,
        sortBy: sortBy,
        sortDirection: sortDirection,
        includeSummary: true,
        includeInvoice: true,
        includeCustomer: true,
        startDate: moment(dateSelectionRange?.startDate.toString()).format(
          'YYYY-MM-DD'
        ),
        endDate: moment(dateSelectionRange?.endDate.toString()).format(
          'YYYY-MM-DD'
        ),
        filterModel: {
          status: ['SubmittedByCustomer'],
        },
        searchKeyword: searchTerm,
      },
      dispatchFilters: Object.keys(appliedFilters)?.length === 0,
    };

    if (searchTerm) {
      if (eventType === 'keyEnter') {
        return fetchOrdersEnterlist(commonOptions);
      }
      return fetchSearch(commonOptions);
    }
    return fetch(commonOptions);
  };

  React.useEffect(() => {
    const selectedDateFilters = appliedFilters?.calendarInputItem
      ? Object.entries(appliedFilters.calendarInputItem).flat(1)
      : [''];
    if (selectedDateFilters[0]?.length === 0) {
      setDateSelectionRange({
        startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
    }
  }, [appliedFilters?.calendarInputItem]);

  const renderSearchCard = (item: any, searchKey: string) => {
    return (
      <OrderSearchCard
        id={highlight(
          item?.orderMetaData?.refOrderNumber?.toString() ?? '',
          searchKey
        )}
        date={moment(item?.documentDate).format('DD/MM/YYYY')}
        poNo={!_.isEmpty(item?.poFile?.poNumber) ? item?.poFile?.poNumber : '-'}
        status={item?.status}
        coNo={'-'}
        skuCount={item?.skucount}
        orderedAmt={item?.subTotalWithTaxAmount ?? '0'}
        invoiceNo={'-'}
        invoiceAmt={'0'}
        enableDivider={true}
        handleNavigate={() => handleNavigate(item?.id?.toString())}
        orderId={item?.id}
      />
    );
  };

  useEffect(() => {
    setShowSearchCard(true);
    setIsSearchShow(false);
    if (selectedTab === 0) {
      fetchCfaOrdersList('searchTerm');
    } else if (selectedTab === 1) {
      getWFCOrders('searchTerm');
    }
  }, [searchTerm]);

  useEffect(() => {
    setPageNo(1);
    if (searchTerm.length === 0) {
      setPageNo(location.state?.pageNo ?? 1);
      setShowSearchCard(false);
    }
  }, [searchTerm]);

  useEffect(() => {
    if (ordersEnterlistResponse?.isSuccess) {
      setPageNo(pageNo);
      setPageSize(pageSize);
      setShowSearchCard(false);
      setIsSearchShow(true);
    }
  }, [ordersEnterlistResponse]);

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    if (selectedTab === 0) {
      fetchCfaOrdersList('keyEnter');
    } else if (selectedTab === 1) {
      getWFCOrders('keyEnter');
    }
    setIsSearchShow(false);
  };

  useEffect(() => {
    if (!_.isEmpty(response?.data?.order)) {
      setFilterEmpty(true);
    } else {
      setFilterEmpty(true);
    }
  }, [response, appliedFilters, response]);

  // on tab switching page no. & page size should have default value
  useComponentDidUpdate(() => {
    setPageNo(1);
    setPageSize(20);
  }, [selectedTab]);

  const tabs = ['All', `Waiting For Approval (${wfcCount})`];
  const additionalColumns = Object.keys(columnConfig)
    .filter((key) => columnConfig[key].isAdditional)
    .map((filteredKey) => ({ ...columnConfig[filteredKey], key: filteredKey }));

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  return (
    <View style={{ padding: 8, paddingTop: 0, height: '100%' }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginVertical: 10,
        }}
      >
        <Text
          style={{
            ...theme.fontConfig.bold,
            fontSize: 24,
            color: theme.text.primary,
          }}
        >
          Orders
        </Text>
        <CreateOrderDropdown
          uploadOrderFilePath={
            PHARMA_CFA_COMMERCE_APP_ROUTES.UPLOAD_ORDER_SELECT_CUSTOMER
          }
          searchAndOrderPath={PHARMA_CFA_COMMERCE_APP_ROUTES.MANUAL_ORDER}
          isCfa={true}
        />
      </View>
      <LinearGradientCard
        cardStyle={{
          borderRadius: 4,
          flex: 1,
        }}
      >
        <CustomHeader
          left={['tabs']}
          right={[
            'search',
            'filter',
            'columns',
            'calendar',
            'break',
            'pagination',
          ]}
          filter={{
            listInputItemOptions: [
              ListInputItemOptions.cfa,
              ListInputItemOptions.divisions,
              ListInputItemOptions.orderStatus,
              ListInputItemOptions.cfaCustomers,
            ],
            stringInputItemOptions: [],
          }}
          pagination={{
            startRecord: response?.data?.startRecord ?? 0,
            endRecord: response?.data?.endRecord ?? 0,
            totalRecords: response?.data?.totalRecords ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(response?.data?.totalRecords / pageSize),
            pageSize: pageSize,
            setPageSize: onSelectPage,
          }}
          tabs={{
            setSelectedTab: setSelectedTab,
            selectedTab: selectedTab,
            tabContent: tabs,
          }}
          calendar={{
            dateSelectionRange: dateSelectionRange,
            setDateSelectionRange: setDateSelectionRange,
            open: openCalender,
            setOpen: setOpenCalender,
          }}
          search={{
            showSearchCard: showSearchCard,
            renderSearchCard: renderSearchCard,
            searchData: orderSearchResponse?.data?.order,
            handleKeyEnter: () => {
              handleKeyEnter();
            },
            isLoading: orderSearchResponse?.isLoading,
          }}
          columnsFilter={{
            columns: additionalColumns,
            setColumns: (val) => {
              dispatch(
                updateColumnToggleState({
                  key: 'cfaOrders',
                  toggleColumn: val.key,
                })
              );
            },
          }}
          placeholderText={
            'Search by Order Number, PO Number and Company Order Number'
          }
        />
        <AppliedSmartFilterView />
        <View style={{ zIndex: -1, flex: 1 }}>
          {response?.isLoading ? (
            <View style={{ height: '100vh' }}>
              <LoadingSpinner size={'large'} />
            </View>
          ) : (
              isSearchShow
                ? !_.isEmpty(ordersEnterlistResponse?.data?.order)
                : !_.isEmpty(response?.data?.order)
            ) ? (
            <OrdersList
              data={
                isSearchShow
                  ? ordersEnterlistResponse.data?.order
                  : response.data?.order
              }
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              columnConfig={columnConfig}
              handleNavigate={handleNavigate}
            />
          ) : (
            <EmptyView
              image={SVGS.NoProducts}
              header={
                isSearchShow
                  ? 'No matching orders for the applied filter.'
                  : filterEmpty
                  ? 'Sorry, we couldn’t find any orders.'
                  : 'No matching orders for the applied filter.'
              }
              subHeader={''}
            />
          )}
        </View>
      </LinearGradientCard>
    </View>
  );
};
