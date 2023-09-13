import { FlatList, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { CheckBox } from '../common';
import React from 'react';
import Icon from 'react-native-easy-icon';
import { PoDetailsPrimaryInfo } from './po-details-primary-info';
import { PoFile } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { ImportSourceEnum } from '../types';

interface UploadOrderViewProps {
  onPressNavigation: (id: string) => void;
  cartData: PoFile[];
}

export const UploadOrderView: React.FC<UploadOrderViewProps> = ({
  onPressNavigation,
  cartData,
}) => {
  const [selectedPos, setSelectedPos] = React.useState<string[]>([]);
  const uploadOrders = React.useMemo(() => {
    if (!_.isNil(cartData) && !_.isEmpty(cartData)) {
      const uploadData = cartData?.filter(
        (x) => x.importSource === ImportSourceEnum.UPLOAD
      );
      return uploadData?.sort((a, b) => {
        return b.uploadedDate.localeCompare(a.uploadedDate);
      });
    }
  }, [cartData]);
  return (
    <FlatList
      data={uploadOrders}
      ItemSeparatorComponent={() => <View style={[globalStyles.mT12]} />}
      contentContainerStyle={[globalStyles.pH12]}
      renderItem={({ item, index }) => (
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
            isSelected={selectedPos.includes(item.id)}
            onPress={() => {
              const temp = selectedPos;
              if (!temp.includes(item.id)) {
                temp.push(item.id);
                setSelectedPos([...temp]);
              }
            }}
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
