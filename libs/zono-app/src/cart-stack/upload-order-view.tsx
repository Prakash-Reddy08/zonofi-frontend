import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { CheckBox, CheckBoxItem, Tag } from '../common';
import React from 'react';
import Icon from 'react-native-easy-icon';
import { PoDetailsPrimaryInfo } from './po-details-primary-info';
import { PoFile, useLazyListCartQuery } from '@zonofi/seller-rtk-store';

interface UploadOrderViewProps {
  onPressNavigation: (id: number) => void;
  uploadOrders: PoFile[];
}

export const UploadOrderView: React.FC<UploadOrderViewProps> = ({
  onPressNavigation,
  uploadOrders,
}) => {
  const [selectedPos, setSelectedPos] = React.useState<string[]>([]);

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
