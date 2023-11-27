import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { OrderStackNavProps } from '../../navigation';
import {
  AppliedFilters,
  IconButtonGroup,
  InvoiceDownloadModal,
  ListInputItemOptions,
  OrderInformationDetailsCard,
  OrderStatus,
  OrderStatusHistoryModal,
  OrderedProductsListItem,
  RNSmartFilter,
  SearchModal,
  Strings,
  Toast,
  colors,
  getSelectedFilterIds,
  globalStyles,
  titleTruncate,
  useGetSearchedData,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import React, { useCallback, useMemo } from 'react';
import _ from 'lodash';
import { BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import {
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
  getSearchKey,
  getSelectedPrincipalAccount,
  updateSearchKey,
  useAppSelector,
  useGetOrderDetailsMutation,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect } from '@react-navigation/native';

export const OrderDetailsScreen: React.FC<
  OrderStackNavProps<'OrderDetailsScreen'>
> = ({ route, navigation }) => {
  const orderId = route?.params?.id;

  // ref
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const filterModalRef = React.useRef<BottomSheetModal>(null);
  const downloadInvoiceModalRef = React.useRef<BottomSheetModal>(null);
  const searchModalRef = React.useRef<BottomSheetModal>(null);

  // callbacks
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  const showInvoiceDownloadModal = React.useCallback(() => {
    downloadInvoiceModalRef?.current?.present();
  }, []);

  const showFilterModal = React.useCallback(() => {
    filterModalRef.current?.present();
  }, []);

  const showSearchModal = () => {
    searchModalRef?.current?.present();
  };
  const hideSearchModal = () => {
    searchModalRef?.current?.dismiss();
  };

  const [fetch, response] = useGetOrderDetailsMutation();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const searchTerm = useAppSelector(getSearchKey);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = selectedPrincipal?.principalWorkspaceId;

  React.useEffect(() => {
    const selectedScheme = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.scheme
    )[0];
    const selectedInvoice = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.invoice
    )[0];
    const divisionIds = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.divisions
    );

    const filter = {
      ...(selectedScheme ? { scheme: selectedScheme } : {}),
      ...(selectedInvoice ? { invoice: selectedInvoice } : {}),
      divisionIds,
    };

    const body = {
      filter,
      includeInvoice: true,
      includeTax: true,
      includeCustomer: false,
      includePromotions: true,
      sortBy: 'pts',
      sortDirection: 'ASC',
      customerId: selectedPrincipal?.inviteId,
    };

    fetch({
      workspaceId,
      orderId,
      dispatchFilters: divisionIds?.length === 0,
      body,
    });
  }, [appliedFilters, orderId]);

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
        dispatch(updateSearchKey(''));
      };
    }, [])
  );

  const initialSearchData = useMemo(() => {
    return response?.data?.lines?.map((line) => {
      return {
        ...line,
        matchKeys: [
          line?.productVariant?.sku,
          line?.productVariant?.translations[0]?.name,
        ],
      };
    });
  }, [response?.data?.lines]);

  const { searchedData } = useGetSearchedData(initialSearchData, searchTerm);

  return (
    <React.Fragment>
      <AppliedFilters
        openFilters={() => {
          showFilterModal();
        }}
      />
      <ScrollView
        style={[
          globalStyles.flex1,
          { backgroundColor: colors['lightTheme'].brightGray },
        ]}
      >
        <OrderInformationDetailsCard
          summary={response?.data}
          navigation={navigation}
        />
        <IconButtonGroup
          onFirstItemPress={handlePresentModalPress}
          onSecondItemPress={showInvoiceDownloadModal}
        />
        <View
          style={[
            globalStyles.borderRd8,
            globalStyles.mH12,
            globalStyles.pV16,
            globalStyles.mV12,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
        >
          <View
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mH12]}
          >
            <Text
              style={[
                globalStyles.poppinBold16,
                { color: colors['lightTheme'].black },
              ]}
            >
              {Strings.ORDERED_PRODUCTS}
            </Text>
            <View style={[globalStyles.flexRowAlCenter]}>
              <TouchableOpacity
                style={[globalStyles.mR12]}
                onPress={showSearchModal}
              >
                <Icon
                  type="feather"
                  name="search"
                  size={25}
                  color={colors['lightTheme'].grey}
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={showFilterModal}>
                <Icon
                  name="sliders"
                  type="font-awesome"
                  size={25}
                  color={colors['lightTheme'].grey}
                />
              </TouchableOpacity>
            </View>
          </View>
          <Divider style={[globalStyles.divider, globalStyles.mT10]} />
          <View style={[globalStyles.pH12]}>
            {response?.data?.lines?.map((item, index) => (
              <OrderedProductsListItem
                code={item.productVariant?.sku}
                gstPercent={
                  item.taxLines && !_.isEmpty(item.taxLines)
                    ? Number(item.taxLines[0]?.taxCategory.split('-')[1])
                    : 0
                }
                gstPrice={
                  Number(item.linePriceWithTax) - Number(item.linePrice)
                }
                orderedAmt={Number(item.proratedLinePriceWithTax)}
                invoicedAmt={Number(item?.invoiceLineSummary?.totalAmount)}
                name={titleTruncate(
                  item?.productVariant?.translations[0]?.name ?? '-',
                  20
                )}
                pts={Number(item.unitPrice)}
                qty={item.quantity}
                tag={item.divisionName}
                promotionId={item.promotionIds}
                promotionPrice={Number(item.discountedLinePrice)}
                invoicedItems={item?.invoiceLineSummary?.totalQty}
                showDivider={index !== response?.data?.lines?.length - 1}
              />
            ))}
          </View>
        </View>
      </ScrollView>
      <OrderStatusHistoryModal
        bottomSheetModalRef={bottomSheetModalRef}
        status={response?.data?.status}
      />
      <InvoiceDownloadModal
        ref={downloadInvoiceModalRef}
        invoices={response?.data?.invoiceSummary?.invoices}
        orderNo={response?.data?.refOrderNumber}
        summaryFileName={response?.data?.refOrderNumber}
        variant="order"
        selectedId={response?.data?.id?.toString()}
      />
      <SearchModal
        ref={searchModalRef}
        onSearchClose={() => {
          hideSearchModal();
          dispatch(updateSearchKey(''));
        }}
        searchPlaceholder={Strings.SEARCH_SKU_PROD_TITLE}
        searchList={searchedData?.map((item) => (
          <OrderedProductsListItem
            code={item.productVariant?.sku}
            gstPercent={
              item.taxLines && !_.isEmpty(item.taxLines)
                ? Number(item.taxLines[0]?.taxCategory.split('-')[1])
                : 0
            }
            gstPrice={Number(item.linePriceWithTax) - Number(item.linePrice)}
            orderedAmt={Number(item.proratedLinePriceWithTax)}
            invoicedAmt={Number(item?.invoiceLineSummary?.totalAmount)}
            name={titleTruncate(
              item?.productVariant?.translations[0]?.name ?? '-',
              20
            )}
            pts={Number(item.unitPrice)}
            qty={item.quantity}
            tag={item.divisionName}
            promotionId={item.promotionIds}
            promotionPrice={Number(item.discountedLinePrice)}
            invoicedItems={item?.invoiceLineSummary?.totalQty}
          />
        ))}
      />
      <RNSmartFilter
        ref={filterModalRef}
        listInputItemOptions={[
          ListInputItemOptions.divisions,
          ListInputItemOptions.invoice,
          ListInputItemOptions.scheme,
        ]}
      />
      <Toast />
    </React.Fragment>
  );
};

const styles = StyleSheet.create({
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
});
