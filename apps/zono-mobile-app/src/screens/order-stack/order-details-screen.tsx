import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { OrderStackNavProps } from '../../navigation';
import {
  AppliedFilters,
  IconButtonGroup,
  ListInputItemOptions,
  OrderInformationDetailsCard,
  OrderedProductsListItem,
  Strings,
  Toast,
  colors,
  getSelectedFilterIds,
  globalStyles,
  OrderDetailsModalGroup,
  OrderDetailsModalGroupRefObject,
  OrderVariants,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import React, { useCallback } from 'react';
import _ from 'lodash';
import {
  LineData,
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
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
  const [fetch, response] = useGetOrderDetailsMutation();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = selectedPrincipal?.principalWorkspaceId;
  const [currPage, setCurrPage] = React.useState(1);
  const [data, setData] = React.useState<LineData[]>([]);
  const itemsPerPage = 5;
  const maxPage = Math.ceil(response?.data?.lines?.length / itemsPerPage);

  // ref
  const orderDetailsModalGroupRef =
    React.useRef<OrderDetailsModalGroupRefObject>();

  // callbacks
  const handlePresentModalPress = React.useCallback(() => {
    orderDetailsModalGroupRef?.current?.showStatusHistory();
  }, []);

  const showInvoiceDownloadModal = React.useCallback(() => {
    orderDetailsModalGroupRef?.current?.showDownloadModal();
  }, []);

  const showFilterModal = React.useCallback(() => {
    orderDetailsModalGroupRef?.current?.showFilterModal();
  }, []);

  const showSearchModal = () => {
    orderDetailsModalGroupRef?.current?.showSearchModal();
  };

  const navigateToProductDetails = (id: number) => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN,
      params: { id: id },
    });
  };

  const handleEndReached = () => {
    // If the current page is less than the maximum page, increment the page
    if (currPage < maxPage) {
      setCurrPage(currPage + 1);
    }
  };

  React.useEffect(() => {
    if (response.isSuccess) {
      if (
        !_.isNil(response?.data?.lines) &&
        !_.isEmpty(response?.data?.lines)
      ) {
        // Calculate the start and end indices for the current page
        const endIndex = currPage * itemsPerPage;
        const d = response?.data?.lines?.slice(0, endIndex); // Get the items for the current page
        setData([...d]);
      }
    }
  }, [currPage, response]);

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
      ...(selectedScheme && { scheme: selectedScheme }),
      ...(selectedInvoice && { invoice: selectedInvoice }),
      ...(divisionIds?.length && { divisionIds }),
    };

    const body = {
      filter,
      includeInvoice: true,
      includeTax: true,
      includeCustomer: false,
      includePromotions: true,
      sortBy: 'pts',
      sortDirection: 'DESC',
      customerId: selectedPrincipal?.inviteId,
    };

    fetch({
      workspaceId,
      orderId,
      dispatchFilters: Object.values(filter)?.length === 0,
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

  return (
    <React.Fragment>
      <AppliedFilters openFilters={showFilterModal} />
      <ScrollView
        style={[
          globalStyles.flex1,
          { backgroundColor: colors['lightTheme'].brightGray },
        ]}
      >
        <OrderInformationDetailsCard
          summary={response?.data}
          navigation={navigation}
          isLoading={response?.isLoading}
        />
        <IconButtonGroup
          onFirstItemPress={handlePresentModalPress}
          onSecondItemPress={showInvoiceDownloadModal}
          type={
            response?.data?.invoiceSummary?.invoices?.length > 0
              ? OrderVariants.INVOICES
              : OrderVariants.ORDERS
          }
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
            {data?.map((item, index) => (
              <OrderedProductsListItem
                navigateToProduct={() =>
                  item?.productVariant?.id &&
                  navigateToProductDetails(item?.productVariant?.id)
                }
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
                name={item?.productVariant?.translations[0]?.name || '-'}
                pts={Number(item.unitPrice)}
                qty={item.quantity}
                tag={item.divisionName}
                promotionId={item.promotionIds}
                promotionPrice={Number(item.discountedLinePrice)}
                invoicedItems={item?.invoiceLineSummary?.totalQty}
                showDivider={index !== response?.data?.lines?.length - 1}
              />
            ))}
            {currPage < maxPage && (
              <TouchableOpacity
                onPress={handleEndReached}
                style={[
                  globalStyles.alignSelfCenter,
                  globalStyles.borderRd16,
                  globalStyles.pV4,
                  globalStyles.pH8,
                  globalStyles.mB10,
                  { backgroundColor: colors['lightTheme'].persianBlue },
                ]}
              >
                <Text
                  style={[
                    globalStyles.poppinSemiBold14,
                    { color: colors['lightTheme'].textTertiary },
                  ]}
                >
                  {Strings.LOAD_MORE}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </ScrollView>
      <OrderDetailsModalGroup
        ref={orderDetailsModalGroupRef}
        variant="order"
        data={response?.data?.lines || []}
        status={response?.data?.status}
        id={response?.data?.id?.toString()}
        invoices={response?.data?.invoiceSummary?.invoices}
        orderNumber={response?.data?.refOrderNumber}
        orderFileName={response?.data?.refOrderNumber}
        renderSearchItem={(item) => (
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
            name={item?.productVariant?.translations[0]?.name || '-'}
            pts={Number(item.unitPrice)}
            qty={item.quantity}
            tag={item.divisionName}
            promotionId={item.promotionIds}
            promotionPrice={Number(item.discountedLinePrice)}
            invoicedItems={item?.invoiceLineSummary?.totalQty}
          />
        )}
      />
      <Toast />
    </React.Fragment>
  );
};
