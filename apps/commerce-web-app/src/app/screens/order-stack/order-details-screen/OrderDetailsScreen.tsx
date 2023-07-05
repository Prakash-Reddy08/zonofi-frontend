import React, { useContext, useEffect, useState } from 'react';
import {
  ErrorVariants,
  LinearGradientCard,
  LoadingSpinner,
  OrderStatusEnum,
  ThemeContext,
} from '@zonofi/shared';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetOrderDetailsMutation,
  dispatch,
  updateHeaderVisible,
  useUpdateOrderMutation,
  showToast,
  getSelectedCustomerDetails,
  getConfigByTableKey,
  updateColumnToggleState,
  getAppliedFilters,
  addListInputItems,
  ListInputItemOptions,
  clearAppliedFilter,
} from '@zonofi/seller-rtk-store';
import { ROUTES } from '../../../navigation';
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { CustomHeader, EmptyView, SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import LinearGradient from 'react-native-linear-gradient';
import {
  DetailsHeader,
  OrderDetailsList,
  OrderDetailsSummary,
  ProductDetailsDrawer,
} from '@zonofi/commerce-masters-stack';
import { View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { AppliedSmartFilterView } from '@zonofi/seller-utilities';

export const OrderDetailsScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const location = useLocation();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const selectedTab = location.state && location.state.selectedTab;
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);

  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const workspaceId = principalWorkspaceDetails?.sellerId;
  const cfaView = principalWorkspaceDetails.isCfa;
  const [fetch, response] = useGetOrderDetailsMutation();
  const [submitOrder, submitResponse] = useUpdateOrderMutation();

  const [selectedId, setSelectedId] = useState(0);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isOpen, setIsOpen] = React.useState(false);
  let orderId: number;
  if (cfaView) {
    console.log('I am here ', location.pathname.split('/')[3]);

    orderId = Number(location.pathname.split('/')[3]);
  } else {
    orderId = Number(location.pathname.split('/')[4]);
  }

  const [sortDirection, setSortDirection] = useState('DESC');

  const [sortBy, setSortBy] = useState('pts');
  const [filterEmpty, setFilterEmpty] = useState(false);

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

  const getSelectedIds = (key) => {
    const listInputItem = appliedFilters?.listInputItem ?? {};
    return (
      listInputItem[key]
        ?.filter((filter) => filter.selected)
        ?.map((filter) => filter.id) ?? []
    );
  };

  const columnConfig = useAppSelector(getConfigByTableKey('orderDetails'));

  const goBack = () => {
    if (!cfaView) {
      dispatch(updateHeaderVisible(true));
      navigate(ROUTES.PRINCIPAL_ORDER_LIST, {
        state: { selectedTab: selectedTab },
      });
    } else {
      navigate(ROUTES.CFA_ORDER_LIST);
    }
  };

  React.useEffect(() => {
    if (workspaceId && orderId) {
      fetch({
        workspaceId: workspaceId,
        orderId: orderId,
        dispatchFilters:
          Object.keys(appliedFilters)?.length === 0 ? true : false,
        body: {
          filter: {
            ...(!_.isEmpty(getSelectedIds(ListInputItemOptions.scheme))
              ? { scheme: getSelectedIds(ListInputItemOptions.scheme)[0] }
              : {}),
            ...(!_.isEmpty(getSelectedIds(ListInputItemOptions.invoice))
              ? { invoice: getSelectedIds(ListInputItemOptions.invoice)[0] }
              : {}),
            divisions: getSelectedIds(ListInputItemOptions.divisions),
          },
        },
      });
    }
  }, [workspaceId, orderId, appliedFilters]);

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
          message: `Order ${response.data?.id} updated successfully...`,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      goBack();
    } else if (submitResponse.isError) {
      dispatch(
        showToast({
          // @ts-ignore
          message: submitResponse.error?.data?.message,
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
  useFocusEffect(
    React.useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
      };
    }, [])
  );

  const additionalColumns = Object.keys(columnConfig)
    .filter((key) => columnConfig[key].isAdditional)
    .map((filteredKey) => ({ ...columnConfig[filteredKey], key: filteredKey }));

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, marginHorizontal: 10 }}
    >
      <DetailsHeader
        value={response?.data?.orderMetaData?.refOrderNumber.toString()}
        goBack={goBack}
        status={response?.data?.status}
        tagRequired={true}
        isCfaView={cfaView}
        onSubmit={onSubmitOrder}
      />
      <OrderDetailsSummary summary={response?.data} isCfaView={cfaView} />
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
              search={{ handleKeyEnter: () => {} }}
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
            <View style={{ zIndex: -1, flex: 1 }}>
              {response?.isLoading ? (
                <View style={{ height: '100vh' }}>
                  <LoadingSpinner size={'large'} />
                </View>
              ) : !_.isEmpty(response?.data?.lines) ? (
                <OrderDetailsList
                  data={response?.data?.lines}
                  setSelectedId={setSelectedId}
                  selectedIds={selectedIds}
                  setSelectedIds={setSelectedIds}
                  setIsOpen={setIsOpen}
                  setSortBy={setSortBy}
                  sortDirection={sortDirection}
                  setSortDirection={setSortDirection}
                  columnConfig={columnConfig}
                  handleNavigate={() => {}}
                />
              ) : (
                <EmptyView
                  image={SVGS.NoProducts}
                  header={
                    !filterEmpty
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
