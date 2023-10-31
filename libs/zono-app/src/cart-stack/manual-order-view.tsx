import React, { useMemo } from 'react';
import { RefreshControl, ScrollView, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import { View } from 'react-native';
import {
  POLineData,
  getActivePoOrderFiles,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../constants';
import { PoProductsList } from './po-products-list';
import _ from 'lodash';
import { ImportSourceEnum } from '../types';
import { EmptyStateView } from '../common';
import { SVGS } from '../assets';

interface ManualOrderViewProps {
  onDeletePress: (val: POLineData[]) => void;
}

export const ManualOrderView: React.FC<ManualOrderViewProps> = ({
  onDeletePress,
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
        {_.isEmpty(manualOrders) ? (
          <EmptyStateView
            headerText={Strings.EMPTY_MANUAL_CART}
            icon={<SVGS.EmptyCart />}
            subHeaderText={Strings.SEARCH_AND_ADD_TO_CART}
          />
        ) : (
          <PoProductsList
            data={manualOrders}
            poFileId={''}
            onDeletePress={onDeletePress}
          />
        )}
      </View>
    </ScrollView>
  );
};
