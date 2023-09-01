import React, { useContext, useEffect, useState } from 'react';
import {
  ErrorVariants,
  LinearGradientCard,
  LoadingSpinner,
  OrderStatusEnum,
  ThemeContext,
  highlight,
  getFormattedAmount,
  getSelectedFilterIds,
  CUSTOMER_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetOrderDetailsMutation,
  dispatch,
  useUpdateOrderMutation,
  showToast,
  getConfigByTableKey,
  updateColumnToggleState,
  getAppliedFilters,
  addListInputItems,
  ListInputItemOptions,
  clearAppliedFilter,
  getSearchKey,
  useLazyDownloadOrderDetailsQuery,
  updateSearchKey,
  updateSearchActive,
  useUpdateActiveOrderItemMutation,
  getSelectedCustomerDetails,
  toggleCartModal,
  updateSelectedCustomerDetails,
  getDefaultSelectOrderItems,
  updateDefaultSelectOrderItems,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import LinearGradient from 'react-native-linear-gradient';
import {
  OrderDetailsHeader,
  OrderDetailsList,
  OrderDetailsSummary,
  ProductDetailsDrawer,
  OrdersDetailsSearchCard,
} from '@zonofi/commerce-masters-stack';
import { View } from 'react-native';
import {
  AppliedSmartFilterView,
  CustomHeader,
  Toast,
} from '@zonofi/seller-design-system';
import moment from 'moment';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

export const OrderDetailsScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const location = useLocation();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();
  const customerId = searchParams.get('customerId');

  const searchTerm = useAppSelector(getSearchKey);
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const workspaceId = principalWorkspaceDetails?.sellerId;
  const cfaView = principalWorkspaceDetails.isCfa;
  const selectedPrincipalName = principalWorkspaceDetails.spaceName;
  const [fetch, response] = useGetOrderDetailsMutation();
  const [fetchSearch, searchResponse] = useGetOrderDetailsMutation();
  const [fetchOrdersEnterlist, ordersEnterlistResponse] =
    useGetOrderDetailsMutation();
  const [submitOrder, submitResponse] = useUpdateOrderMutation();
  const loggedInUserType = useGetLoggedInUserType();

  const [selectedId, setSelectedId] = useState(0);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isOpen, setIsOpen] = React.useState(false);
  const [toast, setToast] = useState(false);
  const path = location?.pathname?.split('/');
  const orderId = Number(path[path.length - 1]);

  const [sortDirection, setSortDirection] = useState('DESC');
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [isSearchShow, setIsSearchShow] = useState(false);

  const [sortBy, setSortBy] = useState('pts');
  const [filterEmpty, setFilterEmpty] = useState(false);

  const [addToCartAPI, addToCartAPIResponse] =
    useUpdateActiveOrderItemMutation();

  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const defaultSelectOrderItems = useAppSelector(getDefaultSelectOrderItems);

  const invoiceFilterItems = [
    { id: 'invoiced', value: 'Invoiced', selected: false, eitherOr: true },
    {
      id: 'notInvoiced',
      value: 'Not Invoiced',
      selected: false,
      eitherOr: true,
    },
  ];

  const schemeFilterItems = [
    { id: 'Applied', value: 'Applied', selected: false, eitherOr: true },
    { id: 'NotApplied', value: 'Not Applied', selected: false, eitherOr: true },
  ];

  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  const columnConfig = useAppSelector(getConfigByTableKey('orderDetails'));

  const renderSearchCard = (item: any, searchKey: string) => {
    return (
      <OrdersDetailsSearchCard
        id={highlight(item?.productVariant?.sku?.toString() ?? '', searchKey)}
        date={moment(item?.createdAt).format('DD/MM/YYYY')}
        title={highlight(
          item?.productVariant?.translations[0]?.name?.toString() ?? '',
          searchKey
        )}
        pts={getFormattedAmount(Number(item?.unitPrice))}
        tax={`${getFormattedAmount(
          Number(item.linePriceWithTax) - Number(item.linePrice)
        )} ${
          item.taxLines && !_.isEmpty(item.taxLines)
            ? `(${item.taxLines[0]?.taxCategory})`
            : ''
        }`}
        orderedAmt={getFormattedAmount(Number(item?.proratedLinePriceWithTax))}
        orderedQty={item?.quantity}
        invoicedItems={item?.invoiceLineSummary?.invoicedItem || 0}
        invoiceAmt={item?.invoiceLineSummary?.totalAmount || '-'}
        enableDivider={true}
      />
    );
  };

  const goBack = () => {
    if (loggedInUserType === 'distributor') {
      navigate(CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.path, {
        state: location.state,
      });
    } else if (loggedInUserType === 'principal') {
      navigate(PRINCIPAL_COMMERCE_APP_ROUTES.ORDERS_LIST, {
        state: location.state,
      });
    } else {
      navigate(CFA_COMMERCE_APP_ROUTES.ORDERS_LIST, { state: location.state });
    }
    dispatch(updateDefaultSelectOrderItems(false));
  };

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const fetchOrders = (eventType?: string) => {
    const selectedScheme = getSelectedIds(ListInputItemOptions.scheme)[0];
    const selectedInvoice = getSelectedIds(ListInputItemOptions.invoice)[0];
    const divisionIds = getSelectedIds(ListInputItemOptions.divisions);

    const filter = {
      ...(selectedScheme ? { scheme: selectedScheme } : {}),
      ...(selectedInvoice ? { invoice: selectedInvoice } : {}),
      divisionIds,
    };

    const body = {
      filter,
      searchKey: searchTerm,
      includeInvoice: true,
      includeTax: true,
      ...(cfaView ? { includeCustomer: true } : {}),
      includePromotions: true,
      sortBy,
      sortDirection,
      customerId: customerId || selectedPrincipal?.inviteId,
    };

    const fetchOptions = {
      workspaceId,
      orderId,
      dispatchFilters: Object.keys(appliedFilters).length === 0,
      body,
    };

    if (eventType === 'keyEnter') {
      fetchOrdersEnterlist(fetchOptions);
    } else {
      const fetchFunction =
        eventType === 'searchTerm' && searchTerm ? fetchSearch : fetch;
      setShowSearchCard(true);
      fetchFunction(fetchOptions);
    }
  };

  React.useEffect(() => {
    if (workspaceId && orderId) {
      fetchOrders('searchTerm');
    }
  }, [workspaceId, orderId, appliedFilters, searchTerm, sortBy, sortDirection]);

  useEffect(() => {
    dispatch(
      addListInputItems({
        inputItems: invoiceFilterItems,
        key: ListInputItemOptions.invoice,
      })
    );
    dispatch(
      addListInputItems({
        inputItems: schemeFilterItems,
        key: ListInputItemOptions.scheme,
      })
    );
  }, []);

  const onSubmitOrder = () => {
    submitOrder({
      workspaceId: workspaceId,
      body: [
        {
          orderId: orderId,
          status: OrderStatusEnum.APPROVED,
        },
      ],
    });
  };

  useEffect(() => {
    if (submitResponse.isSuccess) {
      dispatch(
        showToast({
          message: `Order ${response?.data?.refOrderNumber?.toString()} Acknowleged successfully...`,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      goBack();
    } else if (submitResponse.isError) {
      dispatch(
        showToast({
          message: (submitResponse.error as any)?.data?.message,
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [submitResponse]);

  useEffect(() => {
    if (!_.isEmpty(response?.data?.lines)) {
      setFilterEmpty(false);
    } else {
      setFilterEmpty(true);
    }
  }, [response, appliedFilters]);

  // clear the applied filters on unmount
  useEffect(() => {
    return () => {
      dispatch(clearAppliedFilter());
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
    };
  }, []);

  useEffect(() => {
    if (searchTerm.length === 0) {
      setShowSearchCard(false);
      setIsSearchShow(false);
    }
  }, [searchTerm]);

  useEffect(() => {
    if (ordersEnterlistResponse?.isSuccess) {
      setShowSearchCard(false);
      setIsSearchShow(true);
    }
  }, [ordersEnterlistResponse]);

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    fetchOrders('keyEnter');
    setIsSearchShow(true);
  };

  const [downloadOrderDetails, downloadOrderDetailsResponse] =
    useLazyDownloadOrderDetailsQuery();

  React.useEffect(() => {
    if (downloadOrderDetailsResponse?.status === 'fulfilled') {
      const blob = new Blob([downloadOrderDetailsResponse?.data], {
        type: 'text/csv',
      });
      const filename = `${response.data?.refOrderNumber ?? orderId}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [downloadOrderDetailsResponse]);

  const additionalColumns = Object.keys(columnConfig)
    .filter((key) => columnConfig[key].isAdditional)
    .map((filteredKey) => ({ ...columnConfig[filteredKey], key: filteredKey }));

  const getStatus = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'SUBMITTEDBYCUSTOMER':
        return 'SUBMITTED';
      case 'APPROVED':
        return 'APPROVED BY CFA';
      default:
        return status;
    }
  };

  const onDownloadOrder = () => {
    downloadOrderDetails({
      workspaceId: workspaceId,
      orderId: response?.data?.id?.toString(),
      customerId: selectedCustomer?.id
    });
  };

  const onReorder = () => {
    const lines = [];
    if (response?.data?.lines?.length > 0) {
      selectedIds.forEach((id) => {
        const selectedLine = response?.data?.lines.find(
          (line) => line.id === id
        );
        if (selectedLine) {
          lines.push({
            productVariantId: selectedLine?.productVariant?.id,
            quantity: selectedLine?.quantity,
          });
        }
      });
    }
    addToCartAPI({
      body: {
        customerId:
          principalWorkspaceDetails?.inviteId ||
          selectedCustomer?.id ||
          response?.data?.customerId ||
          ordersEnterlistResponse?.data?.customerId,
        sellerWorkspaceId: principalWorkspaceDetails?.sellerId,
        lines: lines,
      },
      sellerWorkspaceId: principalWorkspaceDetails?.sellerId,
    });
    dispatch(updateDefaultSelectOrderItems(false));
  };

  useEffect(() => {
    if (
      addToCartAPIResponse?.isSuccess &&
      !addToCartAPIResponse?.isUninitialized &&
      addToCartAPIResponse?.data?.errors.length === 0
    ) {
      setToast(true);
    }
  }, [addToCartAPIResponse]);

  useEffect(() => {
    if (toast) {
      setTimeout(() => setToast(false), 5000);
    }
  }, [toast]);

  useEffect(() => {
    dispatch(
      updateSelectedCustomerDetails({
        id:
          response?.data?.customerId ||
          ordersEnterlistResponse?.data?.customerId,
        name:
          response?.data?.createdByName ||
          ordersEnterlistResponse?.data?.createdByName,
      })
    );
  }, [response, ordersEnterlistResponse]);

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, marginHorizontal: 10 }}
    >
      <OrderDetailsHeader
        value={response?.data?.refOrderNumber}
        goBack={goBack}
        status={getStatus(response?.data?.status)}
        tagRequired={true}
        isCfaView={cfaView}
        onSubmit={onSubmitOrder}
        onDownload={onDownloadOrder}
        invoices={
          response?.data?.invoiceSummary?.invoices?.map((x) => ({
            id: x.invoiceId,
            invoiceNumber: x.invoiceNumber,
          })) ?? []
        }
        selectedIds={selectedIds}
        onReorder={onReorder}
        isReordering={addToCartAPIResponse?.isLoading}
        showReOrderIcon={true}
      />
      <Toast
        open={toast}
        setToast={() => setToast(false)}
        onButtonClick={() => dispatch(toggleCartModal())}
        title={'Re-ordered products are moved to Cart!'}
        description={`Your re-ordered items have been successfully added to your cart.
        Review and proceed with check out to place the order.`}
        buttonText={'Review Cart'}
        showButton={true}
      />
      <OrderDetailsSummary
        summary={response?.data}
        isCfaView={cfaView}
        onDownload={onDownloadOrder}
      />
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          borderRadius: 4,
        }}
      >
        {response.isLoading ? (
          <LoadingSpinner size={'large'} />
        ) : (
          <>
            <CustomHeader
              left={['heading']}
              right={['search', 'filter', 'columns']}
              heading={{ text: 'Order Details' }}
              filter={{
                listInputItemOptions: [
                  ListInputItemOptions.invoice,
                  ListInputItemOptions.scheme,
                  ListInputItemOptions.divisions,
                ],
                stringInputItemOptions: [],
              }}
              search={{
                renderSearchCard: renderSearchCard,
                searchData: searchResponse?.data?.lines,
                handleKeyEnter: () => {
                  handleKeyEnter();
                },
                showSearchCard: showSearchCard,
                isLoading: searchResponse?.isLoading,
                placeholderText:
                  'Search by Order Number, PO Number and Company Order Number',
              }}
              columnsFilter={{
                columns: additionalColumns,
                setColumns: (val) => {
                  dispatch(
                    updateColumnToggleState({
                      key: 'orderDetails',
                      toggleColumn: val.key,
                    })
                  );
                },
              }}
            />
            <AppliedSmartFilterView />
            <View style={{ zIndex: 0, flex: 1 }}>
              {response?.isLoading ? (
                <View style={{ height: '100vh' }}>
                  <LoadingSpinner size={'large'} />
                </View>
              ) : (
                  isSearchShow
                    ? !_.isEmpty(ordersEnterlistResponse?.data?.lines)
                    : !_.isEmpty(response?.data?.lines)
                ) ? (
                <OrderDetailsList
                  data={
                    isSearchShow
                      ? ordersEnterlistResponse?.data?.lines
                      : response?.data?.lines
                  }
                  setSelectedId={setSelectedId}
                  selectedIds={selectedIds}
                  setSelectedIds={setSelectedIds}
                  setIsOpen={setIsOpen}
                  setSortBy={setSortBy}
                  sortDirection={sortDirection}
                  setSortDirection={setSortDirection}
                  columnConfig={columnConfig}
                  defaultSelectOrderItems={defaultSelectOrderItems}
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
          </>
        )}
      </LinearGradientCard>
      <ProductDetailsDrawer
        open={isOpen}
        closeDrawer={() => {
          setIsOpen(false);
          setSelectedId(0);
        }}
        selectedId={selectedId}
        includeSku={true}
      />
    </LinearGradient>
  );
};

export default OrderDetailsScreen;
