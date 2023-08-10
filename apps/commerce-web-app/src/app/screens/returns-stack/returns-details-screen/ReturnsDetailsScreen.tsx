import React, { useContext, useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import LinearGradient from 'react-native-linear-gradient';
import {
  DeleteWarningModal,
  ReturnDetailsHeader,
  ReturnDetailsSummary,
} from '@zonofi/commerce-masters-stack';
import {
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
  highlight,
  getFormattedAmount,
  ALL_ROUTES_VARIABLES,
  ALL_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
  getSelectedFilterValues,
} from '@zonofi/shared';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  dispatch,
  updateHeaderVisible,
  ListInputItemOptions,
  getSearchKey,
  useGetReturnDetailsMutation,
  getAppliedFilters,
  useDeleteReturnMutation,
} from '@zonofi/seller-rtk-store';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  ReturndetailsSearchCard,
  ReturnsDetailsList,
} from '@zonofi/commerce-masters-stack';
import moment from 'moment';
import _ from 'lodash';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import { UseTableConfigSelector } from '@zonofi/seller-utilities';
import { ErrorVariants, showToast } from '@zonofi/seller-rtk-store';

const renderReturnDetailsSearchCard = (item: any, searchKey: string) => {
  return (
    <ReturndetailsSearchCard
      id={highlight(item?.productVariant?.sku?.toString() ?? '', searchKey)}
      title={highlight(item?.productVariant?.name.toString() ?? '', searchKey)}
      batchNumber={item?.batchNumber ?? '-'}
      productSku={item?.productVariant?.sku ?? '-'}
      expiryDate={'-'}
      pts={getFormattedAmount(Number(item?.pts))}
      category={item?.category ?? '-'}
      orderedQty={item?.quantity}
      enableDivider={true}
      handleNavigate={() => { }}
    />
  );
};

export const ReturnsDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const currentTheme = useContext(ThemeContext);
  const location = useLocation();

  const { theme } = currentTheme;

  //Constants
  const pathname = location.pathname;
  const segments = pathname.split('/');
  const orderId = segments[segments.length - 1];
  const [searchParams] = useSearchParams();
  const customerId = searchParams.get('customerId');
  //State Variables
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [sortDirection, setSortDirection] = useState('DESC');
  const [sortBy, setSortBy] = useState('pts');
  const [filterEmpty, setFilterEmpty] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [pageNo, setPageNo] = useState(1);
  const [pageDetails, setPageSize] = useState(20);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [openCalender, setOpenCalender] = useState(false);
  const [deleteWarning, setDeleteWarning] = useState(false);

  //RTK Store
  const searchTerm = useAppSelector(getSearchKey);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [isEditMode, setIsEditMode] = useState(false);
  const selectedPrincipalName = selectedPrincipal.spaceName;

  const draftColumnConfig = UseTableConfigSelector('DraftReturn');
  const editColumnConfig = UseTableConfigSelector('ReturnDetailsEdit');
  const columnConfig = UseTableConfigSelector('ReturnDetails');

  const appliedFilters = useAppSelector(getAppliedFilters);

  const [fetchReturnDetails, returnDetailsResponse] =
    useGetReturnDetailsMutation();
  const [fetchSearchReturnDetails, returnSearchDetailsResponse] =
    useGetReturnDetailsMutation();
  const [fetchEnterReturnDetails, returnEnterDetailsResponse] =
    useGetReturnDetailsMutation();
  const [deleteReturnAPI, deleteReturnAPIResponse] = useDeleteReturnMutation();

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    handleSearch('keyEnter');
    setIsSearchShow(true);
  };

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const getSelectedValues = (key) => getSelectedFilterValues(appliedFilters, key);

  const handleSearch = (eventType: string) => {
    if (selectedPrincipal) {
      const body = {
        returnOrderId: orderId,
        includeProduct: true,
        customerId: selectedPrincipal.inviteId,
        searchKeyword: searchTerm,
        sortBy: sortBy,
        sortDirection: sortDirection,
        includeBatchNumbers: true,
        includeStatus: true,
      };

      if (eventType === 'enterKey') {
        fetchEnterReturnDetails({
          workSpaceId: selectedPrincipal?.sellerId,
          body,
          dispatchFilters: Object.keys(appliedFilters)?.length === 0,
        });
      } else if (eventType === 'searchTerm') {
        fetchSearchReturnDetails({
          workSpaceId: selectedPrincipal?.sellerId,
          body,
          dispatchFilters: Object.keys(appliedFilters)?.length === 0,
        });
      }
    }
  };

  const deleteReturn = () => {
    deleteReturnAPI({
      sellerWorkspace: selectedPrincipal?.sellerId,
      customerId: selectedPrincipal.inviteId,
      cfaId: returnDetailsResponse?.data?.cfaId,
      returnOrderId: Number(orderId),
    });
  };

  useEffect(() => {
    if (deleteReturnAPIResponse?.data?.success) {
      navigate(
        ALL_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
        ALL_ROUTES.RETURNS_LIST
      );
      dispatch(
        showToast({
          message: `${deleteReturnAPIResponse?.data?.message}`,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    } else if (deleteReturnAPIResponse?.isError) {
      setDeleteWarning(false);
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: `${deleteReturnAPIResponse?.error?.data?.message}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [deleteReturnAPIResponse]);

  useEffect(() => {
    if (selectedPrincipal) {
      const selectedStatus = getSelectedValues(
        ListInputItemOptions.returnStatus
      );
      const selectedBatchNumbers = getSelectedValues(
        ListInputItemOptions.batchNumbers
      );
      const filters = {
        ...(selectedBatchNumbers.length > 0
          ? { batchNumberList: selectedBatchNumbers }
          : {}),
        ...(selectedStatus.length > 0 ? { statusList: selectedStatus } : {}),
      };

      const body = {
        returnOrderId: orderId,
        includeProduct: true,
        customerId: selectedPrincipal.inviteId || customerId,
        sortBy: sortBy,
        sortDirection: sortDirection,
        includeBatchNumbers: true,
        includeStatus: true,
        filters: filters
      };
      fetchReturnDetails({
        workSpaceId: selectedPrincipal?.sellerId,
        body,
        dispatchFilters: Object.keys(appliedFilters)?.length === 0,
      });
    }
  }, [
    selectedPrincipal,
    orderId,
    sortBy,
    sortDirection,
    appliedFilters
  ]);

  useEffect(() => {
    if (searchTerm.length === 0) {
      setShowSearchCard(false);
    }
  }, [appliedFilters, searchTerm]);

  useEffect(() => {
    setShowSearchCard(true);
    if (searchTerm) {
      handleSearch('searchTerm');
    }
    setIsSearchShow(false);
  }, [searchTerm]);

  const goBack = () => {
    dispatch(updateHeaderVisible(true));
    if (!selectedPrincipal?.isCfa) {
      selectedPrincipalName &&
        navigate(
          ALL_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
          ALL_ROUTES.RETURNS_LIST
        );
    } else {
      navigate(CFA_COMMERCE_APP_ROUTES.RETURNS_LIST, {
        state: { parentPath: location.pathname },
      });
    }
  };

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, marginHorizontal: 10 }}
    >
      <ReturnDetailsHeader
        isNew={false}
        isEmpty={false}
        isEdit={isEditMode}
        setIsEdit={setIsEditMode}
        refNumber={returnDetailsResponse?.data?.refOrderNumber}
        status={returnDetailsResponse?.data?.status}
        goBack={goBack}
        cfaId={returnDetailsResponse?.data?.cfaId}
        returnLines={returnDetailsResponse?.data?.lines}
      />
      <DeleteWarningModal
        open={deleteWarning}
        warningMessage={
          <Text>
            Return order creation will be discarded. Are you sure you would like
            to proceed?
          </Text>
        }
        deleteHandler={deleteReturn}
        onClose={() => setDeleteWarning(false)}
        isLoading={deleteReturnAPIResponse?.isLoading}
      />
      <ReturnDetailsSummary
        status={'draft'}
        refOrderNumber={returnDetailsResponse?.data?.refOrderNumber ?? '-'}
        skuCount={returnDetailsResponse?.data?.skucount?.toString()}
        cfaName={returnDetailsResponse?.data?.cfaName ?? '-'}
        createdAt={moment(returnDetailsResponse?.data?.createdAt).format(
          'DD/MM/YYYY, hh:mm A'
        )}
        createdByName={returnDetailsResponse?.data?.createdByName ?? '-'}
        returnAmt={returnDetailsResponse?.data?.grossTotal ?? 0}
        source={returnDetailsResponse?.data?.importSource ?? '-'}
      />
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          borderRadius: 4,
        }}
      >
        {returnDetailsResponse.isLoading ? (
          <LoadingSpinner size={'large'} />
        ) : (
          <>
            <CustomHeader
              left={['heading']}
              right={['search', 'filter', 'calendar', 'columns']}
              heading={{ text: 'Return Details' }}
              filter={{
                listInputItemOptions: [
                  ListInputItemOptions.batchNumbers,
                  ListInputItemOptions.returnStatus,
                ],
                stringInputItemOptions: [],
              }}
              search={{
                renderSearchCard: renderReturnDetailsSearchCard,
                searchData: returnSearchDetailsResponse?.data?.lines,
                handleKeyEnter: () => {
                  handleKeyEnter();
                },
                showSearchCard: showSearchCard,
                // isLoading: searchResponse?.isLoading,
                placeholderText:
                  'Search by Batch Number, Product Title, SKU Code and Invoice Number',
              }}
              calendar={{
                dateSelectionRange: dateSelectionRange,
                setDateSelectionRange: setDateSelectionRange,
                open: openCalender,
                setOpen: setOpenCalender,
              }}
            />
            <AppliedSmartFilterView />
            <View style={{ zIndex: -1, flex: 1 }}>
              {returnDetailsResponse.isLoading ? (
                <View style={{ height: '100vh' }}>
                  <LoadingSpinner size={'large'} />
                </View>
              ) : (
                isSearchShow
                  ? !_.isEmpty(returnEnterDetailsResponse?.data?.lines)
                  : !_.isEmpty(returnDetailsResponse?.data?.lines)
              ) ? (
                <ReturnsDetailsList
                  data={
                    isSearchShow
                      ? returnEnterDetailsResponse?.data?.lines
                      : returnDetailsResponse?.data?.lines
                  }
                  isEdit={isEditMode}
                  setIsOpen={setIsOpen}
                  setSortBy={setSortBy}
                  sortDirection={sortDirection}
                  setSortDirection={setSortDirection}
                  columnConfig={
                    isEditMode
                      ? editColumnConfig
                      : returnDetailsResponse?.data?.status === 'DRAFT'
                        ? draftColumnConfig
                        : columnConfig
                  }
                  handleNavigate={() => { }}
                />
              ) : (
                <EmptyView
                  image={SVGS.NoProducts}
                  header={
                    isSearchShow
                      ? 'No matching Return Order Details for the applied filter.'
                      : !filterEmpty
                        ? 'Sorry, we couldn’t find any Return Order Details.'
                        : 'No matching Return Order Details for the applied filter.'
                  }
                  subHeader={''}
                />
              )}
            </View>
          </>
        )}
      </LinearGradientCard>
    </LinearGradient>
  );
};
