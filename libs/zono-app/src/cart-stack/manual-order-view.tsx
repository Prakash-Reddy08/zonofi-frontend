import React, { useMemo } from 'react';
import { RefreshControl, ScrollView, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import { View } from 'react-native';
import { POLineData, PoFile } from '@zonofi/seller-rtk-store';
import { Strings } from '../constants';
import { Divider } from 'react-native-paper';
import { PoProductsList } from './po-products-list';
import _ from 'lodash';
import { ImportSourceEnum } from '../types';
import { EmptyStateView } from '../common';
import { SVGS } from '../assets';

interface ManualOrderViewProps {
  cartData: PoFile[];
  onDeletePress: (val: POLineData[]) => void;
  refreshing: boolean;
  setRefreshing: (state: boolean) => void;
}

export const ManualOrderView: React.FC<ManualOrderViewProps> = ({
  cartData,
  onDeletePress,
  refreshing,
  setRefreshing,
}) => {
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const manualOrders = useMemo(() => {
    if (!_.isNil(cartData) && !_.isEmpty(cartData)) {
      const manualData = cartData?.find(
        (x) => x.importSource === ImportSourceEnum.MANUAL
      );
      if (manualData) {
        const lines = [...(manualData?.lines || [])]?.reverse();
        manualData.lines = lines;
      }
      return manualData;
    }
  }, [cartData]);

  return (
    <ScrollView
      contentContainerStyle={[globalStyles.mH12, globalStyles.mT10]}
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
        <Divider style={[globalStyles.divider]} />
        {_.isEmpty(manualOrders?.lines) ? (
          <EmptyStateView
            headerText={Strings.EMPTY_MANUAL_CART}
            icon={<SVGS.EmptyCart />}
            subHeaderText={Strings.SEARCH_AND_ADD_TO_CART}
          />
        ) : (
          <View style={[globalStyles.mH8]}>
            <PoProductsList
              data={manualOrders?.lines}
              poFileId={''}
              onDeletePress={onDeletePress}
            />
          </View>
        )}
      </View>
    </ScrollView>
  );
};
