import {
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
  Animated as RNAnimated,
  StyleSheet,
} from 'react-native';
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
  Header,
  TopHeader,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import React, { useCallback } from 'react';
import _ from 'lodash';
import {
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateSearchKey,
  useAppSelector,
  useGetOrderDetailsMutation,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect } from '@react-navigation/native';
import { getDefaultHeaderHeight } from '@react-navigation/elements';
import {
  useSafeAreaFrame,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { BlurView } from '@react-native-community/blur';

const AnimatedBlurView = RNAnimated.createAnimatedComponent(BlurView);
export const OrderDetailsScreen: React.FC<
  OrderStackNavProps<'OrderDetailsScreen'>
> = ({ route, navigation }) => {
  const orderId = route?.params?.id;
  const customerId = route?.params?.customerId;
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);

  // ref
  const orderDetailsModalGroupRef =
    React.useRef<OrderDetailsModalGroupRefObject>();

  const headerTransparentOnScroll = new RNAnimated.Value(0);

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

  const [fetch, response] = useGetOrderDetailsMutation();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const principalWorkspaceId = selectedPrincipal?.principalWorkspaceId;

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
      customerId: selectedPrincipal?.inviteId || customerId,
    };

    fetch({
      workspaceId: principalWorkspaceId || workspaceId,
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

  const frame = useSafeAreaFrame();
  const { top } = useSafeAreaInsets();
  const headerHeight = getDefaultHeaderHeight(frame, false, top);

  return (
    <React.Fragment>
      <StatusBar
        backgroundColor={colors['lightTheme'].header}
        barStyle="dark-content"
      />

      <AppliedFilters openFilters={showFilterModal} />
      <RNAnimated.ScrollView
        style={[
          globalStyles.flex1,
          {
            backgroundColor: colors['lightTheme'].background,
            overflow: 'visible',
          },
        ]}
        onScroll={RNAnimated.event(
          [
            {
              nativeEvent: {
                contentOffset: {
                  y: headerTransparentOnScroll,
                },
              },
            },
          ],
          {
            useNativeDriver: true,
          }
        )}
        contentContainerStyle={{ paddingTop: headerHeight + 30 }}
      >
        <OrderInformationDetailsCard
          summary={response?.data}
          navigation={navigation}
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
            globalStyles.pV12,
            globalStyles.mV6,
            globalStyles.shadowGrey90Effect,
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
          </View>
        </View>
      </RNAnimated.ScrollView>
      <View style={[globalStyles.posAbsolute, globalStyles.width100]}>
        <TopHeader
          headerText={Strings.ORDER_DETAILS}
          subHeaderText={selectedPrincipalAccount?.spaceName}
          onGoBack={() => {
            navigation?.canGoBack && navigation?.goBack();
            dispatch(clearAppliedFilter());
          }}
        />
      </View>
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
