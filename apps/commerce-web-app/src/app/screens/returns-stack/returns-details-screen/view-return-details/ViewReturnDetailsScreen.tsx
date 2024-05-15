import React, { useContext, useEffect, useState } from 'react';
import { View, Text, Linking } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  ReturnDetailsHeader,
  ReturnDetailsSummary,
} from '@zonofi/commerce-returns-stack';
import {
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
  highlight,
  Strings,
  colors,
} from '@zonofi/shared';
import {
  ColumnConfig,
  useAppSelector,
  getSearchKey,
  getAppliedFilters,
  FetchReturnOrderDetailsResponse,
  CreateReturnData,
  ReturnOrderLine,
  getSelectedCustomerDetails,
  useLazyDownloadReturnOrderFileQuery,
  getWorkspaceId,
  getSelectedCategory,
  getSelectedPrincipalAccount,
  useGetLoggedInUserType,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  ReturndetailsSearchCard,
  ReturnsDetailsList,
} from '@zonofi/commerce-returns-stack';
import moment from 'moment';
import _, { isEmpty } from 'lodash';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import { UseTableConfigSelector } from '@zonofi/seller-utilities';
import EStyleSheet from 'react-native-extended-stylesheet';
import { getFormattedAmount } from '@zonofi/common';

interface ViewReturnDetailsScreenProps {
  isEdit: boolean;
  setIsEdit: (val: boolean) => void;
  setEventType: (val: string) => void;
  returnDetails?: Partial<FetchReturnOrderDetailsResponse>;
  isLoading?: boolean;
  searchData?: Partial<FetchReturnOrderDetailsResponse>;
  sortDirection: string;
  setSortDirection: (val: string) => void;
  setSortBy: (val: string) => void;
  returnLines: CreateReturnData[];
  updateDetails?: (newStatus: Partial<FetchReturnOrderDetailsResponse>) => void;
  updateLines?: (val: ReturnOrderLine[]) => void;
  goBack: () => void;
  lrError?: boolean;
  setLRError?: (value: boolean) => void;
}

export const ViewReturnDetailsScreen: React.FC<
  ViewReturnDetailsScreenProps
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
  updateDetails,
  updateLines,
  goBack,
  lrError,
  setLRError,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const loggedInUserType = useGetLoggedInUserType();
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);

  //State Variables
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [isSearchShow, setIsSearchShow] = useState(false);
  const [filterEmpty, setFilterEmpty] = useState(false);
  const [getReturnOrderFile, returnOrderFileResponse] =
    useLazyDownloadReturnOrderFileQuery();
  const category = useAppSelector(getSelectedCategory);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  // const [dateSelectionRange, setDateSelectionRange] = useState({
  //   startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
  //   endDate: new Date(moment().format('YYYY-MM-DD')),
  // });
  // const [openCalender, setOpenCalender] = useState(false);
  //RTK Store
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchTerm = useAppSelector(getSearchKey);
  const [filteredData, setFilteredData] =
    useState<CreateReturnData[]>(returnLines);

  const getFilteredColumns = (
    columns: Record<any, ColumnConfig>
  ): Record<any, ColumnConfig> => {
    const status = returnDetails?.status;
    const obj = {};
    switch (status) {
      case 'CREDIT_NOTE_GENERATED':
        return columns;
      case 'ACKNOWLEDGED_BY_COMPANY':
        Object.entries(columns).forEach(([key, value]) => {
          if (
            value?.status?.includes('ACKNOWLEDGED_BY_COMPANY') ||
            !value?.status
          ) {
            obj[key] = value;
          } else {
            return;
          }
        });
        return obj;
      default:
        Object.entries(columns).forEach(([key, value]) => {
          if (
            value?.status?.includes('CREDIT_NOTE_GENERATED') ||
            value?.status?.includes('ACKNOWLEDGED_BY_COMPANY')
          ) {
            return;
          } else {
            obj[key] = value;
          }
        });
        return obj;
    }
  };

  const columnConfig = UseTableConfigSelector('ReturnDetails');
  const filteredColumnsByStatus = getFilteredColumns(columnConfig);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    setEventType('keyEnter');
    setIsSearchShow(true);
  };

  const downloadReturnOrderFile = () => {
    getReturnOrderFile({
      returnOrderId: returnDetails?.id,
      workspaceId,
      sellerWorkspaceId: isEmpty(selectedPrincipal.principalWorkspaceId)
        ? workspaceId
        : selectedPrincipal.principalWorkspaceId,
    });
  };

  useEffect(() => {
    if (returnOrderFileResponse?.data && returnOrderFileResponse?.isSuccess) {
      Linking.openURL(returnOrderFileResponse?.data);
    }
  }, [returnOrderFileResponse]);

  useEffect(() => {
    if (searchTerm && searchTerm?.length > 0 && returnLines?.length !== 0) {
      setFilteredData(
        returnLines?.filter(
          (item) =>
            item?.productVariant?.name
              ?.toLowerCase()
              ?.includes(searchTerm?.toLowerCase()) ||
            item?.productVariant?.sku
              ?.toLowerCase()
              ?.includes(searchTerm?.toLowerCase()) ||
            item?.selectedBatch?.batchCode
              ?.toLowerCase()
              ?.includes(searchTerm?.toLowerCase()) ||
            item?.selectedInvoice?.invoiceNumber
              ?.toLowerCase()
              ?.includes(searchTerm?.toLowerCase())
        )
      );
    } else if (searchTerm?.length === 0) {
      setFilteredData(returnLines);
    }
  }, [searchTerm]);

  useEffect(() => {
    setFilteredData(returnLines);
  }, [returnLines]);

  const renderReturnDetailsSearchCard = (item: any, searchKey: string) => {
    return (
      <ReturndetailsSearchCard
        id={highlight(item?.productVariant?.sku?.toString() ?? '', searchKey)}
        title={highlight(
          item?.productVariant?.name?.toString() ?? '',
          searchKey
        )}
        batchNumber={item?.batchNumber ?? '-'}
        productSku={item?.productVariant?.sku ?? '-'}
        expiryDate={moment(item?.expiryDate).format('DD/MM/YYYY')}
        pts={getFormattedAmount(Number(item?.unitPrice))}
        category={
          (item?.category === 'E' || item?.category === 'expired'
            ? 'Expired'
            : 'Not Expired') ?? '-'
        }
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
        skuCount={returnDetails?.skucount}
        id={returnDetails?.id}
        isEdit={isEdit}
        setIsEdit={setIsEdit}
        refNumber={returnDetails?.refOrderNumber}
        status={returnDetails?.status}
        goBack={goBack}
        cfaId={returnDetails?.cfaId}
        returnLines={returnLines}
        importSource={returnDetails?.importSource}
        customerId={returnDetails?.customerId}
        updateDetails={updateDetails}
        updateLines={updateLines}
        userType={returnDetails?.userType}
        lrDate={returnDetails?.lrDate}
        lrNumber={returnDetails?.lrNumber}
        noOfBoxes={returnDetails?.noOfBoxes}
        vehicleDetails={returnDetails?.vehicleDetails}
        goodsReceivedDate={returnDetails?.goodsReceivedDate}
        setLRError={setLRError}
        headDivisionId={returnDetails?.headDivisionId}
        category={returnDetails?.category}
      />
      <ReturnDetailsSummary
        isEdit={isEdit}
        status={returnDetails?.status}
        debitNote={returnDetails?.customerRefInvoiceNumber}
        skuCount={returnDetails?.skucount?.toString()}
        cfaName={returnDetails?.cfaName}
        customerName={returnDetails?.customerName || selectedCustomer?.name}
        createdAt={returnDetails?.createdAt}
        documentDate={returnDetails?.documentDate}
        createdByName={returnDetails?.createdByName}
        returnAmt={returnDetails?.grossTotal}
        source={returnDetails?.importSource}
        headDivisionName={returnDetails?.headDivisionName}
        downloadFile={
          returnDetails?.importSource === 'upload'
            ? downloadReturnOrderFile
            : undefined
        }
        lrDetails={{
          lrNumber: returnDetails?.lrNumber,
          lrDate: returnDetails?.lrDate,
          noOfBoxes: returnDetails?.noOfBoxes,
          vehicleDetails: returnDetails?.vehicleDetails,
          goodsReceivedDate: returnDetails?.goodsReceivedDate,
        }}
        category={returnDetails?.category || category?.name || '-'}
        lrError={lrError}
        setLRError={setLRError}
        updateDetails={updateDetails}
      />
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          borderRadius: 4,
          paddingBottom: 10,
        }}
      >
        {isLoading ? (
          <LoadingSpinner size={'large'} />
        ) : (
          <>
            <View style={{ paddingHorizontal: 20 }}>
              <CustomHeader
                left={['heading']}
                right={
                  returnDetails?.status === 'SUBMITTED' ||
                  returnDetails?.status === 'DRAFT'
                    ? ['search', 'calendar', 'columns']
                    : ['search', 'calendar', 'columns', 'filter']
                }
                heading={{ text: 'Return Details' }}
                filter={{
                  listInputItemOptions: [
                    ListInputItemOptions.batchCategory,
                    ListInputItemOptions.returnType,
                    ListInputItemOptions.returnLineStatus,
                  ],
                }}
                search={{
                  renderSearchCard: null,
                  searchData: [],
                  handleKeyEnter: () => {},
                  showSearchCard: false,
                  onCancelSearch: () => {},
                  placeholderText:
                    'Search by Batch Number, Product Title and SKU Code.',
                }}
              />
              <AppliedSmartFilterView />
            </View>
            <View style={{ zIndex: -1, flex: 1 }}>
              <View style={styles.banner}>
                <Text style={[theme.fontConfig.regular, styles.bannerText]}>
                  {Strings.DRAFT_RETURN_INFO}
                </Text>
              </View>
              {isLoading ? (
                <View
                  // @ts-ignore
                  style={{ height: '100vh' }}
                >
                  <LoadingSpinner size={'large'} />
                </View>
              ) : !_.isEmpty(filteredData) ? (
                <ReturnsDetailsList
                  data={filteredData}
                  status={returnDetails?.status}
                  isCfa={loggedInUserType === 'cfa'}
                  isPrincipal={loggedInUserType === 'principal'}
                  setSortBy={setSortBy}
                  sortDirection={sortDirection}
                  setSortDirection={setSortDirection}
                  columnConfig={filteredColumnsByStatus}
                />
              ) : (
                <EmptyView
                  image={SVGS.NoProducts}
                  header={
                    isSearchShow
                      ? 'No matching Return Order Details for the applied filter.'
                      : !filterEmpty
                      ? 'No matching Return Order Details for the applied filter.'
                      : 'No Search Results Found.'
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

const styles = EStyleSheet.create({
  banner: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.antiqueWhite.opacity40,
    height: 24,
  },
  bannerText: {
    fontSize: 12,
    color: colors.milkChocolate.color,
    textAlign: 'center',
  },
});
