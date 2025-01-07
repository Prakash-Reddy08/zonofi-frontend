import React, { useMemo } from 'react';
import { RefreshControl, ScrollView } from 'react-native';
import { colors, globalStyles } from '../styles';
import { View, Animated as RNAnimated } from 'react-native';
import {
  POLineData,
  dispatch,
  getActivePoOrderFiles,
  getUserData,
  updateSelectedPos,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../constants';
import _ from 'lodash';
import { ImportSourceEnum, InviteUserType } from '../types';
import { EmptyStateView } from '../common';
import { SVGS } from '../assets';
import { useGroupPoData } from '../helpers';
import { CfaDivisionListItem } from '../order-stack';
import { PoDetailsProductListItem } from './po-details-product-list-item';

interface ManualOrderViewProps {
  onDeletePress: (val: POLineData[]) => void;
  headerTransparentOnScroll?: RNAnimated.Value;
  paddingTop?: number;
  onInfoModalOpenPress?: (val: any) => void;
}

export const ManualOrderView: React.FC<ManualOrderViewProps> = ({
  onDeletePress,
  headerTransparentOnScroll,
  paddingTop = 0,
  onInfoModalOpenPress,
}) => {
  const cartData = useAppSelector(getActivePoOrderFiles);
  const [refreshing, setRefreshing] = React.useState(false);
  const userData = useAppSelector(getUserData);
  const isSales = useGetLoggedInUserType() === InviteUserType.SALES_LOWER;
  const isNotShowCartModal =
    userData?.workspaceRoles?.[0] === 'member' && isSales;
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const manualOrders = useMemo(() => {
    if (!_.isNil(cartData) && !_.isEmpty(cartData)) {
      const manualData = cartData?.filter(
        (x) => x.importSource === ImportSourceEnum.MANUAL
      );
      const lines = [
        ...(manualData.flatMap((x) =>
          x.lines.map((line) => ({ ...line, poFileId: x.id }))
        ) || []),
      ]?.reverse();
      return lines;
    }
  }, [cartData]);

  React.useEffect(() => {
    const poIds = manualOrders?.map(({ poFileId }) => poFileId);
    const uniqPoIds = _.uniq(poIds);
    dispatch(updateSelectedPos(uniqPoIds));
  }, [manualOrders]);

  return headerTransparentOnScroll ? (
    <RNAnimated.ScrollView
      showsVerticalScrollIndicator={false}
      nestedScrollEnabled={true}
      style={[globalStyles.mH12, globalStyles.mB100, globalStyles.mT20]}
      contentContainerStyle={{ paddingTop: paddingTop }}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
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
    >
      <View
        style={[
          globalStyles.borderRd8,
          { backgroundColor: colors['lightTheme'].secondary },
        ]}
      >
        {_.isEmpty(manualOrders) ? (
          <EmptyStateView
            headerText={Strings.EMPTY_CART.replace(
              'X',
              Strings.MANUAL_ORDER.toLowerCase()
            )}
            icon={<SVGS.EmptyCart />}
            subHeaderText={Strings.SEARCH_AND_ADD_TO_CART}
          />
        ) : (
          <ManualPOView
            manualOrder={manualOrders}
            onDeletePress={onDeletePress}
            onInfoModalOpenPress={onInfoModalOpenPress}
          />
        )}
      </View>
    </RNAnimated.ScrollView>
  ) : (
    <ScrollView
      showsVerticalScrollIndicator={false}
      nestedScrollEnabled={true}
      style={[
        globalStyles.mH12,
        globalStyles.mT8,
        !isNotShowCartModal && globalStyles.mB100,
      ]}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View
        style={[
          globalStyles.borderRd8,
          { backgroundColor: colors['lightTheme'].secondary },
        ]}
      >
        {_.isEmpty(manualOrders) ? (
          <EmptyStateView
            headerText={Strings.EMPTY_CART.replace(
              'X',
              Strings.MANUAL_ORDER.toLowerCase()
            )}
            icon={<SVGS.EmptyCart />}
            subHeaderText={Strings.SEARCH_AND_ADD_TO_CART}
          />
        ) : (
          <ManualPOView
            manualOrder={manualOrders}
            onDeletePress={onDeletePress}
            onInfoModalOpenPress={onInfoModalOpenPress}
          />
        )}
      </View>
    </ScrollView>
  );
};

interface ManualPOViewProps {
  manualOrder: POLineData[];
  onDeletePress: (val: POLineData[]) => void;
  onInfoModalOpenPress?: (val: any) => void;
}

const ManualPOView: React.FC<ManualPOViewProps> = ({
  manualOrder,
  onDeletePress,
  onInfoModalOpenPress,
}) => {
  const { polines } = useGroupPoData<POLineData>(
    manualOrder,
    ImportSourceEnum.MANUAL
  );

  return polines.map((val, index) => {
    return (
      <CfaDivisionListItem
        key={index}
        activeOrder={true}
        splitId={val.splitBy}
        list={val.subRows}
        renderListItem={({ item }) => {
          const selectedOrder = {
            id: item?.product?.productVariantId,
            orderLineId: item?.orderLineId,
            poFileLineId: item?.id,
            poFileId: item?.poFileId,
            minOrderQty: item?.product?.MOQ,
            packSize: item?.product?.packSize,
            quantity: item?.quantity || 0,
            modeOfOrder: item?.modeOfOrder,
            orderId: item?.orderId,
            productVariantId: item?.productVariantId,
          };
          return (
            <PoDetailsProductListItem
              name={item?.product?.description}
              code={item?.product?.sku}
              gstPercent={
                item?.taxCategory?.includes('-')
                  ? `${item?.taxCategory.split('-')[1]}% `
                  : ''
              }
              gstPrice={
                Number(item?.linePriceWithTax) - Number(item?.linePrice)
              }
              orderedAmt={Number(item?.proratedLinePriceWithTax)}
              pts={Number(item?.unitPrice)}
              promotionId={item?.promotionId}
              promotionPrice={Number(item?.discountedLinePrice)}
              selectedOrder={selectedOrder}
              lineStatus={item?.status}
              discountAmount={String(
                ((item?.unitPrice * item?.quantity) / 100) *
                  Number(item?.lineDiscount?.discount)
              )}
              isPercentDiscount={item?.lineDiscount?.discountType === 'percent'}
              onInfoModalOpenPress={() => onInfoModalOpenPress(item)}
              lineDiscount={item?.lineDiscount}
            />
          );
        }}
        showDelete={true}
        showStatus={false}
        name={val.name}
        skuCount={val.subRows.length}
        orderId={val.orderId}
        onDeletePress={() => onDeletePress(val.subRows)}
      />
    );
  });
};
