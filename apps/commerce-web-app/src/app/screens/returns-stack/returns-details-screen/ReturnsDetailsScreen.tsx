import React, { useContext, useEffect, useState } from 'react';
import { View } from 'react-native';
import { useLocation, useNavigate } from 'react-router-dom';
import LinearGradient from 'react-native-linear-gradient';
import {
  ReturnDetailsHeader,
  ReturnDetailsSummary,
} from '@zonofi/commerce-masters-stack';
import {
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
  highlight,
  getFormattedAmount,
  PHARMA_ROUTES_VARIABLES,
  PHARMA_ROUTES,
  PHARMA_CFA_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  dispatch,
  updateHeaderVisible,
  ListInputItemOptions,
  getSearchKey,
  getConfigByTableKey,
  useGetReturnDetailsMutation,
  getSelectedPrincipalAccount,
  getAppliedFilters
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

const renderReturnDetailsSearchCard = (item: any, searchKey: string) => {
  console.log("+++++++++++++++++++++++++++++++")
  return (
    <ReturndetailsSearchCard
      id={highlight(item?.productVariant?.sku?.toString() ?? '', searchKey)}
      title={highlight(
        item?.productVariant?.name.toString() ?? '',
        searchKey
      )}
      batchNumber={item?.batchNumber ?? '-'}
      productSku={item?.productVariant?.sku ?? '-'}
      expiryDate={"-"}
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

  //State Variables
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [sortDirection, setSortDirection] = useState('DESC');
  const [sortBy, setSortBy] = useState('pts');
  const [filterEmpty, setFilterEmpty] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [pageNo, setPageNo] = useState(1);
  const [poPageNo, setPoPageNo] = useState(1);
  const [pageDetails, setPageSize] = useState(20);
  const [poPageDetails, setPoPageSize] = useState(20);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [openCalender, setOpenCalender] = useState(false);

  //RTK Store
  const searchTerm = useAppSelector(getSearchKey);
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const workspaceId = principalWorkspaceDetails?.sellerId;
  const cfaView = principalWorkspaceDetails.isCfa;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [isEditMode, setIsEditMode] = useState(false);
  const columnConfig = useAppSelector(getConfigByTableKey('returnDetails'));
  const editColumnConfig = useAppSelector(
    getConfigByTableKey('returnDetailsEdit')
  );
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  )?.spaceName;

  const appliedFilters = useAppSelector(getAppliedFilters);

  const [fetchReturnDetails, returnDetailsResponse] = useGetReturnDetailsMutation();
  const [fetchSearchReturnDetails, returnSearchDetailsResponse] = useGetReturnDetailsMutation();
  const [fetchEnterReturnDetails, returnEnterDetailsResponse] = useGetReturnDetailsMutation();

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    handleSearch('keyEnter');
    setIsSearchShow(true);
  };

  const onSelectPage = (pageSize: number) => {
    // dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPoPageSize(pageSize);
    setPageNo(1);
  };


  const handleSearch = (eventType: string) => {
    console.log("searchTerm",searchTerm)
    if (selectedPrincipal) {
      const body = {
        returnOrderId: orderId,
        includeProduct: true,
        customerId: selectedPrincipal.inviteId,
        searchKeyword: searchTerm
      };

      if (eventType === 'enterKey') {
        fetchEnterReturnDetails({
          workSpaceId: selectedPrincipal?.sellerId,
          body,
        });
      } else if (eventType === 'searchTerm') {
        fetchSearchReturnDetails({
          workSpaceId: selectedPrincipal?.sellerId,
          body,
        });
      }

    }
  }


  useEffect(() => {
    if (selectedPrincipal) {
      const body = {
        returnOrderId: orderId,
        includeProduct: true,
        customerId: selectedPrincipal.inviteId,
      };
      fetchReturnDetails({
        workSpaceId: selectedPrincipal?.sellerId,
        body,
      });
    }
  }, [selectedPrincipal, orderId]);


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
          PHARMA_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincipalName) +
          PHARMA_ROUTES.RETURNS_LIST
        );
    } else {
      navigate(PHARMA_CFA_COMMERCE_APP_ROUTES.RETURNS_LIST, {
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
        status={'DETAILS'}
        isNew={false}
        isEmpty={false}
        isEdit={isEditMode}
        setIsEdit={setIsEditMode}
        returnId={returnDetailsResponse?.data?.refOrderNumber}
        ordStatus={returnDetailsResponse?.data?.status}
        goBack={goBack}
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
                  ListInputItemOptions.invoice,
                  ListInputItemOptions.scheme,
                  ListInputItemOptions.divisions,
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
                  columnConfig={isEditMode ? editColumnConfig : columnConfig}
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
