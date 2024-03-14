import React, { useMemo } from 'react';
import { RefreshControl, ScrollView, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import { View, Animated as RNAnimated } from 'react-native';
import {
  POLineData,
  dispatch,
  getActivePoOrderFiles,
  updateSelectedPos,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../constants';
import _ from 'lodash';
import { AppName, ImportSourceEnum } from '../types';
import { EmptyStateView } from '../common';
import { SVGS } from '../assets';
import { useGroupPoData } from '../helpers';
import { CfaDivisionListItem } from '../order-stack';
import { PoDetailsProductListItem } from './po-details-product-list-item';
import UltimateConfig from 'react-native-ultimate-config';

interface ManualOrderViewProps {
  onDeletePress: (val: POLineData[]) => void;
  headerTransparentOnScroll?: RNAnimated.Value;
  paddingTop?: number;
}

export const ManualOrderView: React.FC<ManualOrderViewProps> = ({
  onDeletePress,
  headerTransparentOnScroll,
  paddingTop = 0,
}) => {
  const cartData = useAppSelector(getActivePoOrderFiles);
  const [refreshing, setRefreshing] = React.useState(false);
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
      nestedScrollEnabled={true}
      style={[globalStyles.mH12, globalStyles.mB100]}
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
        {UltimateConfig.APP === AppName.PHARMCONNECT && (
          <View style={[globalStyles.p12]}>
            <Text
              style={[
                globalStyles.poppinBold16,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {Strings.MANUAL_ORDER}
            </Text>
          </View>
        )}
        {_.isEmpty(manualOrders) ? (
          <EmptyStateView
            headerText={
              UltimateConfig.APP === AppName.PHARMCONNECT
                ? Strings.EMPTY_MANUAL_CART
                : Strings.EMPTY_CART
            }
            icon={<SVGS.EmptyCart />}
            subHeaderText={Strings.SEARCH_AND_ADD_TO_CART}
          />
        ) : (
          <ManualPOView
            manualOrder={manualOrders}
            onDeletePress={onDeletePress}
          />
        )}
      </View>
    </RNAnimated.ScrollView>
  ) : (
    <ScrollView
      nestedScrollEnabled={true}
      style={[
        globalStyles.mH12,
        UltimateConfig.APP === AppName.PHARMCONNECT
          ? globalStyles.mT10
          : globalStyles.mT60,
        globalStyles.mB100,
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
        {UltimateConfig.APP === AppName.PHARMCONNECT && (
          <View style={[globalStyles.p12]}>
            <Text
              style={[
                globalStyles.poppinBold16,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {Strings.MANUAL_ORDER}
            </Text>
          </View>
        )}
        {_.isEmpty(manualOrders) ? (
          <EmptyStateView
            headerText={
              UltimateConfig.APP === AppName.PHARMCONNECT
                ? Strings.EMPTY_MANUAL_CART
                : Strings.EMPTY_CART
            }
            icon={<SVGS.EmptyCart />}
            subHeaderText={Strings.SEARCH_AND_ADD_TO_CART}
          />
        ) : (
          <ManualPOView
            manualOrder={manualOrders}
            onDeletePress={onDeletePress}
          />
        )}
      </View>
    </ScrollView>
  );
};

interface ManualPOViewProps {
  manualOrder: POLineData[];
  onDeletePress: (val: POLineData[]) => void;
}

const ManualPOView: React.FC<ManualPOViewProps> = ({
  manualOrder,
  onDeletePress,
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
