import {
  StatusBar,
  Text,
  View,
  Animated as RNAnimated,
  ActivityIndicator,
} from 'react-native';
import { OrderStackNavProps } from '../../navigation';
import {
  AppliedFilters,
  OrderInformationDetailsCard,
  OrderedProductsListItem,
  Strings,
  Toast,
  colors,
  globalStyles,
  OrderDetailsModalGroup,
  OrderDetailsModalGroupRefObject,
  ZONOAPPROUTES,
  TopHeader,
  MoreOptionTootlip,
  SVGS,
} from '@zonofi/zono-app';
import React, { useCallback } from 'react';
import _, { padStart } from 'lodash';
import {
  clearAppliedFilter,
  dispatch,
  getSelectedFilterIds,
  getAppliedFilters,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateSearchKey,
  useAppSelector,
  useGetOrderDetailsMutation,
  updateReOrderProductList,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect } from '@react-navigation/native';
import { getDefaultHeaderHeight } from '@react-navigation/elements';
import {
  useSafeAreaFrame,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { BlurView } from '@react-native-community/blur';
import { SCREEN_WIDTH } from '@gorhom/bottom-sheet';

const AnimatedBlurView = RNAnimated.createAnimatedComponent(BlurView);
export const OrderDetailsScreen: React.FC<
  OrderStackNavProps<'OrderDetailsScreen'>
> = ({ route, navigation }) => {
  const orderId = route?.params?.id;
  const customerId = route?.params?.customerId;
  const subHeaderText = route?.params?.subHeaderText;
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);

  // ref
  const orderDetailsModalGroupRef =
    React.useRef<OrderDetailsModalGroupRefObject>();

  const headerTransparentOnScroll = new RNAnimated.Value(0);

  // callbacks
  const handlePresentModalPress = React.useCallback(() => {
    orderDetailsModalGroupRef?.current?.showStatusHistory();
  }, []);

  const handleReorderModalPress = React.useCallback(() => {
    orderDetailsModalGroupRef?.current?.showReorderHistory();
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

  const [moreOptionsOpen, setMoreOptionsOpen] = React.useState(false);
  const moreOptionActionItems = [
    {
      text: Strings.ORDER_STATUS,
      onPress: () => {
        setMoreOptionsOpen(false);
        handlePresentModalPress();
      },
      icon: <SVGS.OrderStatus />,
    },
    {
      text: Strings.DOWNLOAD,
      onPress: () => {
        setMoreOptionsOpen(false);
        showInvoiceDownloadModal();
      },
      icon: <SVGS.DownloadArrow />,
    },
  ];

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
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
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
      <StatusBar translucent backgroundColor={'transparent'} />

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
        {response?.isLoading || response?.isUninitialized ? (
          <ActivityIndicator size={'large'} />
        ) : (
          <OrderInformationDetailsCard
            summary={response?.data}
            navigation={navigation}
          />
        )}
        {response?.data?.lines?.length && (
          <View
            style={[globalStyles.mV16, globalStyles.mB2, globalStyles.pH16]}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold10,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >{`${
              padStart(response?.data?.lines?.length?.toString(), 2, '0') ?? 0
            } ${
              response?.data?.lines?.length < 2
                ? Strings.PRODUCTS_ORDERED.replace('S', '')
                : Strings.PRODUCTS_ORDERED
            }`}</Text>
          </View>
        )}
        {response?.data?.lines?.map((item, index) => (
          <View
            style={[
              globalStyles.pH12,
              index === response?.data?.lines?.length - 1 && globalStyles.pB12,
            ]}
          >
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
              index={index}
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
              showDivider={index !== response?.data?.lines?.length - 1}
              uploadedProductName={item?.uploadedProductName}
              lineTax={item?.lineTax}
              discountedLinePrice={item?.discountedLinePrice}
              linePrice={item.linePrice}
            />
          </View>
        ))}
      </RNAnimated.ScrollView>
      <View style={[globalStyles.posAbsolute, globalStyles.width100]}>
        <TopHeader
          headerText={Strings.ORDER_DETAILS}
          subHeaderText={
            subHeaderText ? subHeaderText : selectedPrincipalAccount?.spaceName
          }
          showSearch
          showReorder={true}
          showMenuOptions
          onReorderClick={() => {
            dispatch(updateReOrderProductList(response?.data?.lines));
            handleReorderModalPress();
          }}
          onMenuOptionClick={() => setMoreOptionsOpen(!moreOptionsOpen)}
          onSearchClick={showSearchModal}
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
            item={{ ...item, ...item?.productVariant }}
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
            // @ts-ignore
            uploadedProductName={item?.uploadedProductName}
            // @ts-ignore
            lineTax={item?.lineTax || '0'}
            discountedLinePrice={item?.discountedLinePrice}
            linePrice={item?.linePrice}
          />
        )}
      />
      <MoreOptionTootlip
        showToolTip={moreOptionsOpen}
        onClose={() => {
          setMoreOptionsOpen(false);
        }}
        tooltipItems={moreOptionActionItems}
      />
      <Toast />
    </React.Fragment>
  );
};
