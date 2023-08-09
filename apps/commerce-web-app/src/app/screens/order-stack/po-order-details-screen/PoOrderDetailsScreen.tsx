import React, { useContext, useEffect, useState, useMemo } from 'react';
import {
  checkRouteType,
  getFormattedAmount,
  LinearGradientCard,
  LoadingSpinner,
  ALL_ROUTES,
  ALL_ROUTES_VARIABLES,
  ThemeContext,
  PRINCIPAL_COMMERCE_ROUTES_VARIABLES,
} from '@zonofi/shared';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  dispatch,
  updateHeaderVisible,
  useGetTrackPODetailsMutation,
  getConfigByTableKey,
  updateColumnToggleState,
  getAppliedFilters,
  useLazyDownloadPODetailsQuery,
  ListInputItemOptions,
  addListInputItems,
  clearAppliedFilter,
  getSearchKey,
  POLines,
  updateSearchKey,
  getSelectedPrincipal,
  getSelectedPrincipalAccount,
} from '@zonofi/seller-rtk-store';
import { ROUTES } from '../../../navigation';
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import LinearGradient from 'react-native-linear-gradient';
import {
  OrderDetailsHeader,
  PODetailsSearchCard,
  PoOrderDetailsList,
  PoOrderDetailsSummary,
  ProductDetailsDrawer,
} from '@zonofi/commerce-masters-stack';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import moment from 'moment';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

export const PoOrderDetailsScreen: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const selectedTab = location.state && location.state.selectedTab;
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );

  const [selectedProductId, setSelectedProductId] = useState(0);
  const [isOpen, setIsOpen] = React.useState(false);

  const workspaceId = principalWorkspaceDetails?.sellerId;
  const [sortDirection, setSortDirection] = useState('DESC');
  const [sortBy, setSortBy] = useState('pts');

  const columnConfig = useAppSelector(getConfigByTableKey('trackPODetails'));
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;

  const [fetch, response] = useGetTrackPODetailsMutation();
  const [fetchSearch, responseSearch] = useGetTrackPODetailsMutation();
  const [download, downloadResponse] = useLazyDownloadPODetailsQuery();
  const searchKey = useAppSelector(getSearchKey);
  const [showSearchCard, setShowSearchCard] = useState(true);

  const [filterEmpty, setFilterEmpty] = useState(false);
  const poFileId = location?.pathname?.split('/')[6];

  const goBack = () => {
    dispatch(updateHeaderVisible(true));
    navigate(
      ALL_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
        ALL_ROUTES.ORDERS_LIST,
      {
        state: { selectedTab: selectedTab },
      }
    );
  };

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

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

  useEffect(() => {
    if (workspaceId && poFileId) {
      fetch({
        workspaceId: workspaceId,
        body: {
          pofileId: poFileId,
          includeInvoice: true,
          includePromotion: true,
          includeTax: true,
          filter: {
            divisionIds: getSelectedIds(ListInputItemOptions.divisions),
            status: getSelectedIds(ListInputItemOptions.orderStatus),
            scheme: getSelectedIds(ListInputItemOptions.scheme)?.[0] ?? '',
            invoice: getSelectedIds(ListInputItemOptions.invoice)?.[0] ?? '',
          },
          searchKey: '',
          sortBy,
          sortDirection,
        },
        dispatchFilters: Object.keys(appliedFilters)?.length === 0,
      });
    }
  }, [
    workspaceId,
    poFileId,
    sortDirection,
    fetch,
    sortBy,
    appliedFilters,
    sortDirection,
  ]);

  const loggedInUserType = useGetLoggedInUserType()

  const handleNavigate = (id: number) => {
    if(loggedInUserType === 'distributor'){
      navigate(ALL_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) + ALL_ROUTES_VARIABLES.ORDERS_VIEW_DETAILS(id), {state: location.state})
    } else if(loggedInUserType === 'principal' ) {
      navigate(PRINCIPAL_COMMERCE_ROUTES_VARIABLES.ORDERS_VIEW_DETAILS(id), {state: location.state})
    }
   
    dispatch(updateHeaderVisible(false));
  };

  useEffect(() => {
    if (!_.isEmpty(response?.data?.lines)) {
      setFilterEmpty(false);
    } else {
      setFilterEmpty(true);
    }
  }, [response, appliedFilters]);

  const additionalColumns = Object.keys(columnConfig)
    .filter((key) => columnConfig[key].isAdditional)
    .map((filteredKey) => ({ ...columnConfig[filteredKey], key: filteredKey }));

  // clear the applied filters on unmount
  useEffect(() => {
    return () => {
      dispatch(clearAppliedFilter());
      dispatch(updateSearchKey(''));
    };
  }, []);

  const cancelSearch = () => {
    const params = {
      workspaceId: workspaceId,
      body: {
        pofileId: poFileId,
        includeInvoice: true,
        includePromotion: true,
        includeTax: true,
        searchKey: '',
      },
    };
    fetch(params);
  };

  const getPODetailsSearch = (eventType: string) => {
    const params = {
      workspaceId: workspaceId,
      body: {
        pofileId: poFileId,
        includeInvoice: true,
        includePromotion: true,
        includeTax: true,
        searchKey,
      },
    };
    if (eventType === 'searchTerm') {
      console.log('fetch Search Term');
      fetchSearch(params);
    } else {
      fetch(params);
    }
  };

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    getPODetailsSearch('keyEnter');
  };

  useEffect(() => {
    if (searchKey) {
      setShowSearchCard(true);
      getPODetailsSearch('searchTerm');
    }
  }, [searchKey]);

  React.useEffect(() => {
    if (downloadResponse?.isSuccess) {
      const blob = new Blob([downloadResponse?.data], { type: 'text/csv' });
      const filename = `${response?.data?.pofileId}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [downloadResponse]);

  const isDownLoading = useMemo(
    () => downloadResponse.isLoading || downloadResponse.isFetching,
    [downloadResponse]
  );

  const renderSearchCard = (item: POLines, searchKey: string) => {
    return (
      <PODetailsSearchCard
        key={item?.sku}
        id={item?.productVariant?.sku?.toString()}
        date={moment(item?.createdAt).format('DD/MM/YYYY')}
        title={item?.productVariant?.translations?.[0]?.name?.toString() ?? '-'}
        pts={getFormattedAmount(Number(item?.unitPrice))}
        tax={getFormattedAmount(Number(item?.taxAmount))}
        status={item?.status ?? '-'}
        orderedAmt={getFormattedAmount(Number(item.linePriceWithTax))}
        orderedQty={item?.quantity?.toString()}
        invoicedItems={item?.invoice?.totalItems?.toString() ?? '-'}
        invoiceAmt={
          getFormattedAmount(Number(item.invoice?.totalAmount)) || '-'
        }
        enableDivider={true}
      />
    );
  };

  const onDownload = () =>
    download({
      workspaceId: workspaceId,
      poFileId: response?.data?.pofileId,
    });

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, paddingBottom: '0.2%', marginHorizontal: 10 }}
    >
      <OrderDetailsHeader
        value={response?.data?.poNumber ?? '-'}
        isDownloading={isDownLoading}
        goBack={goBack}
        isCfaView={false}
        invoices={response?.data?.invoiceSummary?.invoices?.map(
          (curInvoice) => ({
            id: curInvoice.invoiceId,
            invoiceNumber: curInvoice.invoiceNumber,
          })
        )}
        onDownload={onDownload}
      />
      <PoOrderDetailsSummary summary={response?.data} onDownload={onDownload} />
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          width: '99%',
          height: '98%',
          borderRadius: 4,
          marginBottom: 10,
        }}
      >
        {response.isLoading ? (
          <LoadingSpinner size={'large'} />
        ) : (
          <>
            <CustomHeader
              heading={{ text: 'Purchase Order Details' }}
              left={['heading']}
              right={['search', 'filter', 'columns']}
              filter={{
                listInputItemOptions: [
                  ListInputItemOptions.invoice,
                  ListInputItemOptions.scheme,
                  ListInputItemOptions.divisions,
                  ListInputItemOptions.orderStatus,
                ],
                stringInputItemOptions: [],
              }}
              columnsFilter={{
                columns: additionalColumns,
                setColumns: (val) => {
                  dispatch(
                    updateColumnToggleState({
                      key: 'trackPODetails',
                      toggleColumn: val.key,
                    })
                  );
                },
              }}
              search={{
                renderSearchCard: renderSearchCard,
                searchData: responseSearch?.data?.lines ?? [],
                handleKeyEnter: handleKeyEnter,
                showSearchCard: showSearchCard,
                onCancelSearch: cancelSearch,
                isLoading: responseSearch?.isLoading,
              }}
            />
            <AppliedSmartFilterView />
            {!_.isEmpty(response?.data?.lines) ? (
              <PoOrderDetailsList
                setSortBy={setSortBy}
                sortDirection={sortDirection}
                setSortDirection={setSortDirection}
                columnConfig={columnConfig}
                handleNavigate={handleNavigate}
                data={response?.data?.lines ?? []}
                setIsOpen={setIsOpen}
                setSelectedProductId={setSelectedProductId}
              />
            ) : (
              <EmptyView
                image={SVGS.NoProducts}
                header={
                  filterEmpty
                    ? 'Sorry, we couldn’t find any Track PO’s.'
                    : 'No matching track PO’s for the applied filter'
                }
                subHeader={''}
              />
            )}
          </>
        )}
      </LinearGradientCard>
      <ProductDetailsDrawer
        open={isOpen}
        closeDrawer={() => {
          setIsOpen(false);
          setSelectedProductId(0);
        }}
        selectedId={selectedProductId}
        includeSku={true}
      />
    </LinearGradient>
  );
};

export default PoOrderDetailsScreen;
