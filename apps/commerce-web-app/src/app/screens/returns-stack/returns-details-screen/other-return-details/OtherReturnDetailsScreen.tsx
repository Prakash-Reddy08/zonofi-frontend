import React, { useContext, useEffect, useState } from 'react';
import { View } from 'react-native';
import { useLocation, useNavigate } from 'react-router-dom';
import LinearGradient from 'react-native-linear-gradient';
import {
  ReturnDetailsHeader,
  ReturnDetailsSummary,
  ReturnDraftList,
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
  PRINCIPAL_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  dispatch,
  updateHeaderVisible,
  ListInputItemOptions,
  getSearchKey,
  getAppliedFilters,
  FetchReturnOrderDetailsResponse,
  CreateReturnData,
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
import {
  useGetLoggedInUserType,
  UseTableConfigSelector,
} from '@zonofi/seller-utilities';

interface OtherReturnDetailsScreenProps {
  isEdit: boolean;
  setIsEdit: (val: boolean) => void;
  setEventType: (val: string) => void;
  returnDetails?: FetchReturnOrderDetailsResponse;
  isLoading?: boolean;
  searchData?: FetchReturnOrderDetailsResponse;
  sortDirection: string;
  setSortDirection: (val: string) => void;
  setSortBy: (val: string) => void;
  returnLines: CreateReturnData[];
  setReturnLines: (val: CreateReturnData[]) => void;
}

export const OtherReturnDetailsScreen: React.FC<
  OtherReturnDetailsScreenProps
> = ({
  isEdit,
  setIsEdit,
  setEventType,
  returnDetails,
  isLoading = false,
  searchData,
  sortDirection,
  setSortDirection,
  setSortBy,
  returnLines,
  setReturnLines,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const loggedInUserType = useGetLoggedInUserType();

  //State Variables
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [filterEmpty, setFilterEmpty] = useState(false);
  // const [dateSelectionRange, setDateSelectionRange] = useState({
  //   startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
  //   endDate: new Date(moment().format('YYYY-MM-DD')),
  // });
  // const [openCalender, setOpenCalender] = useState(false);

  //RTK Store
  const searchTerm = useAppSelector(getSearchKey);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedPrincipalName = selectedPrincipal.spaceName;

  const columnConfig = UseTableConfigSelector('ReturnDetails');
  const createColumnConfig = UseTableConfigSelector('ManualReturn');
  const appliedFilters = useAppSelector(getAppliedFilters);

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    setEventType('keyEnter');
    setIsSearchShow(true);
  };

  useEffect(() => {
    if (searchTerm.length === 0) {
      setShowSearchCard(false);
    }
  }, [appliedFilters, searchTerm]);

  useEffect(() => {
    setShowSearchCard(true);
    if (searchTerm) {
      setEventType('searchTerm');
    }
    setIsSearchShow(false);
  }, [searchTerm]);

  const goBack = () => {
    dispatch(updateHeaderVisible(true));
    if (loggedInUserType === 'principal') {
      navigate(PRINCIPAL_COMMERCE_APP_ROUTES.RETURNS_LIST, {
        state: { parentPath: location.pathname },
      });
    } else if (!selectedPrincipal?.isCfa) {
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

  const renderReturnDetailsSearchCard = (item: any, searchKey: string) => {
    return (
      <ReturndetailsSearchCard
        id={highlight(item?.productVariant?.sku?.toString() ?? '', searchKey)}
        title={highlight(
          item?.productVariant?.name.toString() ?? '',
          searchKey
        )}
        batchNumber={item?.batchNumber ?? '-'}
        productSku={item?.productVariant?.sku ?? '-'}
        expiryDate={'-'}
        pts={getFormattedAmount(Number(item?.pts))}
        category={item?.category ?? '-'}
        orderedQty={item?.quantity}
        enableDivider={true}
      />
    );
  };

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, marginHorizontal: 10 }}
    >
      <ReturnDetailsHeader
        id={returnDetails?.id}
        isNew={false}
        isEmpty={false}
        isEdit={isEdit}
        setIsEdit={setIsEdit}
        refNumber={returnDetails?.refOrderNumber}
        status={returnDetails?.status}
        goBack={goBack}
        cfaId={returnDetails?.cfaId}
        returnLines={returnLines}
        setReturnLines={setReturnLines}
      />
      <ReturnDetailsSummary
        status={'draft'}
        erpOrderNumber={'-'}
        skuCount={returnDetails?.skucount?.toString()}
        cfaName={returnDetails?.cfaName ?? '-'}
        createdAt={moment(returnDetails?.createdAt).format(
          'DD/MM/YYYY, hh:mm A'
        )}
        createdByName={returnDetails?.createdByName ?? '-'}
        returnAmt={returnDetails?.grossTotal ?? 0}
        source={returnDetails?.importSource ?? '-'}
      />
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          borderRadius: 4,
        }}
      >
        {isLoading ? (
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
                searchData: searchData?.lines,
                handleKeyEnter: handleKeyEnter,
                showSearchCard: showSearchCard,
                placeholderText:
                  'Search by Batch Number, Product Title, SKU Code and Invoice Number',
              }}
              // calendar={{
              //   dateSelectionRange: dateSelectionRange,
              //   setDateSelectionRange: setDateSelectionRange,
              //   open: openCalender,
              //   setOpen: setOpenCalender,
              // }}
            />
            <AppliedSmartFilterView />
            <View style={{ zIndex: -1, flex: 1 }}>
              {isLoading ? (
                <View style={{ height: '100vh' }}>
                  <LoadingSpinner size={'large'} />
                </View>
              ) : !_.isEmpty(returnDetails?.lines) ? (
                isEdit ? (
                  <ReturnDraftList
                    columnConfig={createColumnConfig}
                    data={returnLines}
                    setData={setReturnLines}
                    isEdit={isEdit}
                  />
                ) : (
                  <ReturnsDetailsList
                    data={returnLines}
                    isEdit={isEdit}
                    setSortBy={setSortBy}
                    sortDirection={sortDirection}
                    setSortDirection={setSortDirection}
                    columnConfig={columnConfig}
                  />
                )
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
