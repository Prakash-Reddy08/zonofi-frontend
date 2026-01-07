import { MessageType } from '@zonofi/common';

import {
  closeChatActionDrawer,
  dispatch,
  getAppliedFilters,
  getCartModalState,
  getCurrentChannel,
  getSearchKey,
  getSelectedCustomerDetails,
  getSelectedFilterIds,
  getWorkspaceId,
  ListInputItemOptions,
  ListOrderRequest,
  OrderData,
  OrderFilterRequest,
  PoFile,
  useAppSelector,
  useListOrdersMutation,
  useOrdersFiltersMutation,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';

import { isEmpty } from 'lodash';

import moment from 'moment';
import React, { useEffect, useState } from 'react';
export const useOrderReceiptDrawerHook = ({ publishMessage }) => {
  const [pageNo, setPageNo] = useState(1);
  const [selectedOrderIds, setSelectedOrderIds] = useState<
    { id: ''; refOrderNumber: '' }[]
  >([]);

  const [pageSize, setPageSize] = useState(20);
  const [fetch, response] = useListOrdersMutation();
  const [fetchOrderFilters] = useOrdersFiltersMutation();
  const [fetchSearch, orderSearchResponse] = useListOrdersMutation();
  const [ordersList, setOrdersList] = useState<OrderData[]>([]);
  const [sortBy, setSortBy] = useState('orderDate');
  const [sortDirection, setSortDirection] = useState('DESC');
  const [openCalender, setOpenCalender] = useState(false);
  const currentChannel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedCustomerDetails = useAppSelector(getSelectedCustomerDetails);
  const currentDate = new Date(moment().format());
  const [isSearchShow, setIsSearchShow] = useState(false);

  const addDays = (date: Date) => {
    const date_ = new Date(date);
    return date_.setDate(date_.getDate() + 1);
  };
  const cartModal = useAppSelector(getCartModalState);

  const [filteredData, setFilteredData] = useState<PoFile[] | OrderData[]>([]);
  const searchTerm = useAppSelector(getSearchKey);
  const defaultInitialDates = {
    startDate: new Date(moment().subtract(7, 'days').format()),
    endDate: new Date(addDays(currentDate)),
  };
  const startDate = moment(defaultInitialDates.startDate).format().toString();
  const endDate = moment(defaultInitialDates.endDate).format().toString();
  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];

  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
  };
  useEffect(() => {
    if (orderSearchResponse?.isSuccess) {
      setFilteredData(orderSearchResponse?.data?.order);
    }
  }, [orderSearchResponse]);
  const sendOrderRecipt = () => {
    const selectedOrdersIdsRes = new Set(
      selectedOrderIds.map((each) => String(each?.id)) // Convert to string if needed
    );
    let filteredSelectedData: any = [];
    if (response?.data?.order) {
      filteredSelectedData = response.data.order
        .filter((eachOrder) => selectedOrdersIdsRes.has(String(eachOrder?.id)))
        .map((eachOrder) => ({
          orderId: eachOrder?.id,
          orderDate: eachOrder?.documentDate,
          skuCount: eachOrder?.skucount,
          total: eachOrder?.total,
          discount: eachOrder?.discount,
          orderNumber: eachOrder?.orderMetaData?.refOrderNumber,
          poFileId: eachOrder?.poFile?.id,
        }));
    }
    publishMessage(MessageType.ORDER_RECEIPT, filteredSelectedData);

    onCloseActionDrawer();
  };

  const getFilters = () => {
    const body: OrderFilterRequest = {
      workspaceId: workspaceId,
      customerId:
        selectedCustomerDetails?.id || currentChannel?.customerId || '',
      startDate: !isEmpty(selectedDateFilters)
        ? moment(dateSelectionRange?.startDate).format().toString()
        : startDate,
      endDate: !isEmpty(selectedDateFilters)
        ? moment(addDays(dateSelectionRange?.endDate)).format().toString()
        : endDate,
      filterModel: {
        divisionIds: getSelectedIds(ListInputItemOptions.divisions),
        headDivisionIds: getSelectedIds(ListInputItemOptions.headDivision),
        cfaIds: getSelectedIds(ListInputItemOptions.cfa),
        status: getSelectedIds(ListInputItemOptions.orderStatus),
        customerIds: getSelectedIds(ListInputItemOptions.customers),
        importSource: getSelectedIds(ListInputItemOptions.importSource)[0],
      },
    };
    fetchOrderFilters(body);
  };

  const chatActionOrderConfig: Record<any, any> = {
    orderNo: {
      name: 'Order No.',
      isCheckboxField: true,
      field: 'checkboxNavigate',
    },
    orderDate: {
      name: 'Order Date',
      sortField: 'orderDate',
      isVisible: true,
    },
    status: { name: 'Status' },
    skuCount: {
      name: 'SKU Count',
      sortField: 'skuCount',
      alignment: 'flex-end',
    },
    customerName: {
      name: 'Customer Name',
      // field: 'avatarNameStatus',
      isComponent: true,
    },
    orderedValue: {
      name: 'Net Order Value',
      sortField: 'orderedAmount',
      alignment: 'flex-end',
    },
    orderSaving: {
      name: 'Order Saving',

      sortField: 'orderSavings',
      alignment: 'flex-end',
    },
    Ztag: {
      name: 'Tags',
      alignment: 'flex-start',
    },
    invoiceNo: {
      name: 'Invoice No.',
    },
    invoicedQty: {
      name: 'Invoiced Qty',

      sortField: 'invoicedQty',
      alignment: 'flex-end',
    },
    invoicedAmt: {
      name: 'Invoiced Amt',

      sortField: 'invoicedAmount',
      alignment: 'flex-end',
    },
    subTotal: {
      name: 'Sub Total',
      alignment: 'flex-end',
      isVisible: false,
      isAdditional: true,
    },
    orderedBy: {
      name: 'Ordered By',
      isVisible: false,
      isAdditional: true,
    },
    totalQty: {
      name: 'Total Qty',
      alignment: 'flex-end',
      isVisible: false,
      isAdditional: true,
    },
    totalOrderValue: {
      name: 'Total Order Value',
      alignment: 'flex-end',
      isVisible: false,
      isAdditional: true,
    },
    poNo: { name: 'PO Number', isVisible: false, isAdditional: true },
    coNo: { name: 'CO No.', isVisible: false, isAdditional: true },
    headerDivision: {
      name: 'Header Division',
      isAdditional: true,
      isVisible: false,
    },
    divisions: {
      name: 'Divisions',
      isVisible: false,
      isAdditional: true,
    },
    cfa: {
      name: 'CFA',
      isVisible: false,
      isAdditional: true,
    },
    invoicedItems: {
      name: 'Invoiced Items',
      isVisible: false,
      isAdditional: true,
      alignment: 'flex-end',
    },
    invoicedValue: {
      name: 'Invoiced Value',
      isVisible: false,
      isAdditional: true,
      alignment: 'flex-end',
    },
    orderValue: {
      name: 'Order Value',
      isVisible: false,
      isAdditional: true,
      alignment: 'flex-end',
    },
    download: {
      name: '',
      alignment: 'flex-end',
    },
  };

  useEffect(() => {
    getFilters();
  }, []);
  useEffect(() => {
    if (response?.isSuccess && !response?.isUninitialized) {
      setOrdersList(response?.data?.order);
      setSelectedOrderIds([]);
    }
  }, [response]);

  useEffect(() => {
    fetchOrders();
  }, [searchTerm]);

  const getOrders = (type?: string) => {
    if (pageNo && pageSize) {
      const params: ListOrderRequest = {
        params: {
          customerWorkspaceId:
            selectedCustomerDetails?.id || currentChannel?.customerId || '',
          workspaceId: workspaceId,
        },
        body: {
          workspaceId: workspaceId,
          customerId:
            selectedCustomerDetails?.id || currentChannel?.customerId || '',
          pageNo: pageNo,
          skip: pageNo,
          pageSize: pageSize,
          sortBy: sortBy,
          sortDirection: sortDirection,
          includeCustomer: true,
          includeSummary: true,
          includeInvoice: true,
          includeStatus: true,
          startDate: !isEmpty(selectedDateFilters)
            ? moment(dateSelectionRange?.startDate).format().toString()
            : startDate,
          endDate: !isEmpty(selectedDateFilters)
            ? moment(addDays(dateSelectionRange?.endDate)).format().toString()
            : endDate,
          searchKeyword:
            type === 'enter' || type === 'search' ? searchTerm : '',
          filterModel: {
            divisionIds: getSelectedIds(ListInputItemOptions.divisions),
            headDivisionIds: getSelectedIds(ListInputItemOptions.headDivision),
            cfaIds: getSelectedIds(ListInputItemOptions.cfa),
            status: getSelectedIds(ListInputItemOptions.orderStatus),
            customerIds: selectedCustomerDetails?.id
              ? [selectedCustomerDetails?.id]
              : currentChannel?.customerId
                ? [currentChannel?.customerId]
                : [],
            importSource: getSelectedIds(ListInputItemOptions.importSource)[0],
          },
          includeProductInfo: true,
          includeCFA: true,
          includeDivision: true,
        },
        dispatchFilters:
          Object.keys(appliedFilters)?.length === 0 ? true : false,
      };
      fetch(params);
      if (type === 'search') {
        if (searchTerm?.length ?? 0 > 5) {
          fetch(params);
        }
      } else if (type === 'enter') {
        if (searchTerm?.length ?? 0 > 5) {
          setIsSearchShow(true);
          fetch(params);
        }
      } else {
        fetch(params);
      }
    }
  };

  const fetchOrders = () => {
    if (!_.isEmpty(searchTerm)) {
      if (searchTerm?.length ?? 0 > 2) {
        getOrders('search');
      }
    } else {
      if (!cartModal) {
        getOrders();
      }
    }
  };
  useEffect(() => {
    fetchOrders();
  }, [searchTerm]);

  useEffect(() => {
    getOrders('');
  }, [
    pageNo,
    pageSize,
    sortBy,
    sortDirection,
    dateSelectionRange,
    appliedFilters,
  ]);

  return {
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    getOrders,
    response,
    openCalender,
    setOpenCalender,
    dateSelectionRange,
    setDateSelectionRange,
    ordersList,
    setSortBy,
    sortDirection,
    setSortDirection,
    chatActionOrderConfig,
    sendOrderRecipt,
    selectedOrderIds,
    setSelectedOrderIds,

    filteredData,
    setFilteredData,
    setIsSearchShow,
    isSearchShow,
    orderSearchResponse,
  };
};
