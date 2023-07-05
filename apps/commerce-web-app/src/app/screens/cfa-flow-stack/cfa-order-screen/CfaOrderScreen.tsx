import {
  CreateOrderDropdown,
  OrderSearchCard,
  OrdersList,
} from '@zonofi/commerce-masters-stack';
import {
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { View, Text } from 'react-native';
import { ROUTES } from '../../../navigation';
import { CustomHeader } from '@zonofi/commerce-design-system';
import {
  getAppliedFilters,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useListOrdersMutation,
  dispatch,
  updateColumnToggleState,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { UseTableConfigSelector } from '@zonofi/seller-utilities';
import { AppliedSmartFilterView } from '@zonofi/seller-design-system';
import { useNavigate } from 'react-router-dom';

export const CfaOrderScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const navigate = useNavigate();

  const [fetch, response] = useListOrdersMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const columnConfig = UseTableConfigSelector('orders');

  const [selectedTab, setSelectedTab] = useState(0);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [openCalender, setOpenCalender] = useState(false);
  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');
  const [wfcCount, setWFCCount] = useState(0);

  const getSelectedIds = (key) => {
    const listInputItem = appliedFilters?.listInputItem;
    const selectedFilters = listInputItem && Object.entries(listInputItem);
    const found = selectedFilters?.find(([k]) => k === key);
    return found ? found[1]?.filter((x) => x.selected)?.map((x) => x.id) : [];
  };

  const handleNavigate = (id: number) => {
    navigate(`/admin/orderDetails?oid=${id}`);
  };

  React.useEffect(() => {
    getWFCOrders()
      .unwrap()
      .then((result) => {
        setWFCCount(result.totalRecords);
      });
  }, []);

  React.useEffect(() => {
    if (selectedPrincipal.sellerId) {
      fetch({
        params: {
          customerWorkspaceId: selectedPrincipal.customerId,
          workspaceId: selectedPrincipal.sellerId,
        },
        body: {
          workspaceId: selectedPrincipal.sellerId,
          customerId: selectedPrincipal.inviteId,
          pageNo: pageNo,
          pageSize: pageSize,
          sortBy: 'orderPlacedAt',
          sortDirection: 'DESC',
          includeSummary: true,
          includeInvoice: true,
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
          },
        },
        dispatchFilters:
          Object.keys(appliedFilters)?.length === 0 ? true : false,
      });
    }
  }, [selectedPrincipal]);

  React.useEffect(() => {
    if (selectedTab === 0) {
      fetch({
        params: {
          customerWorkspaceId: selectedPrincipal.customerId,
          workspaceId: selectedPrincipal.sellerId,
        },
        body: {
          workspaceId: selectedPrincipal.sellerId,
          customerId: selectedPrincipal.inviteId,
          pageNo: pageNo,
          pageSize: pageSize,
          sortBy: 'orderPlacedAt',
          sortDirection: 'DESC',
          includeSummary: true,
          includeInvoice: true,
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
          },
        },
        dispatchFilters:
          Object.keys(appliedFilters)?.length === 0 ? true : false,
      });
    } else {
      getWFCOrders();
    }
  }, [selectedTab, dateSelectionRange, appliedFilters, pageNo, pageSize]);

  const getWFCOrders = () => {
    return fetch({
      params: {
        customerWorkspaceId: selectedPrincipal.customerId,
        workspaceId: selectedPrincipal.sellerId,
      },
      body: {
        workspaceId: selectedPrincipal.sellerId,
        customerId: selectedPrincipal.inviteId,
        pageNo: pageNo,
        pageSize: pageSize,
        sortBy: 'orderPlacedAt',
        sortDirection: 'DESC',
        includeSummary: true,
        includeInvoice: true,
        filterModel: {
          status: ['SubmittedByCustomer'],
        },
        startDate: moment(dateSelectionRange?.startDate.toString()).format(
          'YYYY-MM-DD'
        ),
        endDate: moment(dateSelectionRange?.endDate.toString()).format(
          'YYYY-MM-DD'
        ),
      },
    });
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

  const renderSearchCard = (item: any) => {
    return (
      <OrderSearchCard
        id={item?.id}
        date={moment(item?.documentDate).format('DD/MM/YYYY')}
        poNo={item?.poFile?.map((x) => x?.poNo)}
        status={item?.status}
        coNo={'-'}
        skuCount={item?.orderLine?.data}
        orderedAmt={item?.total}
        invoiceNo={'-'}
        invoiceAmt={'-'}
        enableDivider={true}
        handleNavigate={() => {}}
      />
    );
  };

  const tabs = ['All', `Waiting For Approval (${wfcCount})`];
  const additionalColumns = Object.keys(columnConfig)
    .filter((key) => columnConfig[key].isAdditional)
    .map((filteredKey) => ({ ...columnConfig[filteredKey], key: filteredKey }));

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
          uploadOrderFilePath={ROUTES.CFA_CREATE_ORDER_SELECT_CUSTOMER}
          searchAndOrderPath={ROUTES.CFA_CUSTOMERS_SCREEN}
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
            setPageSize: setPageSize,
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
            renderSearchCard: renderSearchCard,
            searchData: response?.data?.order,
            handleKeyEnter: () => {},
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
        />
        <AppliedSmartFilterView />
        <View style={{ zIndex: -1, flex: 1 }}>
          {response?.isLoading ? (
            <View style={{ height: '100vh' }}>
              <LoadingSpinner size={'large'} />
            </View>
          ) : (
            <OrdersList
              data={response?.data?.order}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              columnConfig={columnConfig}
              handleNavigate={handleNavigate}
            />
          )}
        </View>
      </LinearGradientCard>
    </View>
  );
};
