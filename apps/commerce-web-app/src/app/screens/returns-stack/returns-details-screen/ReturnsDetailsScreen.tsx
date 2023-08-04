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
} from '@zonofi/seller-rtk-store';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  OrdersDetailsSearchCard,
  ReturnsDetailsList,
} from '@zonofi/commerce-masters-stack';
import moment from 'moment';
import returnDetailsResponses from '../returnsDetails.json';
import _ from 'lodash';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';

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

  const [fetchReturnDetails, returnDetailsResponse] =
    useGetReturnDetailsMutation();

  const response = returnDetailsResponses;

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    setIsSearchShow(true);
  };

  const onSelectPage = (pageSize: number) => {
    // dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPoPageSize(pageSize);
    setPageNo(1);
  };

  const renderSearchCard = (item: any, searchKey: string) => {
    return (
      <OrdersDetailsSearchCard
        id={highlight(item?.productVariant?.sku?.toString() ?? '', searchKey)}
        date={moment(item?.createdAt).format('DD/MM/YYYY')}
        title={highlight(
          item?.productVariant?.translations[0]?.name?.toString() ?? '',
          searchKey
        )}
        pts={getFormattedAmount(Number(item?.unitPrice) / 100)}
        tax={getFormattedAmount(
          (Number(item.linePriceWithTax) - Number(item.linePrice)) / 100
        )}
        orderedAmt={getFormattedAmount(
          Number(item?.proratedLinePriceWithTax) / 100
        )}
        orderedQty={item?.quantity}
        invoicedItems={item?.invoice?.totalQty || 0}
        invoiceAmt={item?.invoice?.totalAmount || '-'}
        enableDivider={true}
        handleNavigate={() => { }}
      />
    );
  };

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

  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  )?.spaceName;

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
              right={['search', 'filter', 'calendar', 'columns', 'pagination']}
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
                renderSearchCard: renderSearchCard,
                searchData: [],
                handleKeyEnter: () => {
                  handleKeyEnter();
                },
                showSearchCard: showSearchCard,
                // isLoading: searchResponse?.isLoading,
                // placeholderText:
                //     'Search by Batch Number, Product Title, SKU Code and Invoice Number',
              }}
              pagination={{
                startRecord: response?.data?.startRecord ?? 0,
                endRecord: response?.data?.endRecord ?? 0,
                totalRecords: response?.data?.totalRecords ?? 0,
                setPageNo: setPageNo,
                pageNo: pageNo,
                lastPage: Math.ceil(
                  response?.data?.totalRecords / pageDetails ?? 0
                ),
                pageSize: pageDetails,
                setPageSize: onSelectPage,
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
                  ? !_.isEmpty(returnDetailsResponse?.data?.lines)
                  : !_.isEmpty(returnDetailsResponse?.data?.lines)
              ) ? (
                <ReturnsDetailsList
                  data={
                    isSearchShow
                      ? returnDetailsResponse?.data?.lines
                      : returnDetailsResponse?.data?.lines
                  }
                  isEdit={isEditMode}
                  setIsOpen={setIsOpen}
                  setSortBy={setSortBy}
                  sortDirection={sortDirection}
                  setSortDirection={setSortDirection}
                  columnConfig={isEditMode ? editColumnConfig : columnConfig}
                  handleNavigate={() => {}}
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
