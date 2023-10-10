import { FlatList, RefreshControl, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { CheckBox, EmptyStateView } from '../common';
import React, { useMemo } from 'react';
import Icon from 'react-native-easy-icon';
import { PoDetailsPrimaryInfo } from './po-details-primary-info';
import { PoFile } from '@zonofi/seller-rtk-store';
import { PoFileTemplateStatus } from '../types';
import _ from 'lodash';
import { ImportSourceEnum } from '../types';
import { Strings } from '../constants';
import { SVGS } from '../assets';

interface UploadOrderViewProps {
  onPressNavigation: (id: string) => void;
  cartData: PoFile[];
  selectedPos: string[];
  setSelectedPos: (val: string[]) => void;
  refreshing: boolean;
  setRefreshing: (state: boolean) => void;
}

export const UploadOrderView: React.FC<UploadOrderViewProps> = ({
  onPressNavigation,
  cartData,
  selectedPos,
  setSelectedPos,
  refreshing,
  setRefreshing,
}) => {
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const uploadOrders = useMemo(() => {
    if (!_.isNil(cartData) && !_.isEmpty(cartData)) {
      const uploadData = cartData?.filter(
        (x) => x.importSource === ImportSourceEnum.UPLOAD
      );
      return uploadData?.sort((a, b) => {
        return b.uploadedDate.localeCompare(a.uploadedDate);
      });
    }
  }, [cartData]);

  const onItemPress = (id: string) => {
    const temp = selectedPos;
    if (!temp.includes(id)) {
      temp.push(id);
      setSelectedPos([...temp]);
    } else {
      setSelectedPos(temp.filter((x) => x !== id));
    }
  };

  return (
    <FlatList
      data={uploadOrders}
      ItemSeparatorComponent={() => <View style={[globalStyles.mT12]} />}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      ListEmptyComponent={() => (
        <EmptyStateView
          headerText={Strings.EMPTY_CART}
          icon={<SVGS.EmptyCart />}
          subHeaderText={Strings.YOU_DONT_HAVE_ORDERS.replace(
            'X',
            Strings.UPLOAD
          )}
        />
      )}
      contentContainerStyle={[globalStyles.pH12]}
      renderItem={({ item }) => (
        <View
          style={[
            globalStyles.flexRowAlFlexStartJcSpaceBetn,
            globalStyles.flex1,
            globalStyles.pV16,
            globalStyles.pH12,
            globalStyles.borderRd8,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
        >
          <CheckBox
            disabled={
              !item.lines?.some(
                (x) => x.status === PoFileTemplateStatus.ORDER_CREATED
              )
            }
            isSelected={selectedPos.includes(item.id)}
            onPress={() => onItemPress(item.id)}
          />

          <PoDetailsPrimaryInfo item={item} />

          <TouchableOpacity
            onPress={() => {
              onPressNavigation(item.id);
            }}
            style={[globalStyles.alignSelfCenter]}
          >
            <Icon
              name="chevron-thin-right"
              type="entypo"
              color={colors['lightTheme'].crayolaBlue}
              size={30}
              style={[globalStyles.alignSelfCenter]}
            />
          </TouchableOpacity>
        </View>
      )}
    />
  );
};
