import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import {
  DivisionItemView,
  Strings,
  Text,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { Divider } from 'react-native-paper';
import Icon from 'react-native-easy-icon';

interface CfaData {
  id: number;
  supplierName: string;
  divisionData: DivisionItem[];
}

interface DivisionItem {
  id: number;
  name: string;
  isSelected: boolean;
}

interface CFAPreviewRenderItemProps {
  item: CfaData;
  index: number;
  onDivisionPress: (
    item: DivisionItem,
    index: number,
    cfaIndex: number
  ) => void;
  onRemovePress: (item: CfaData) => void;
}

export const CFAPreviewItem: React.FC<CFAPreviewRenderItemProps> = ({
  item,
  index,
  onDivisionPress = () => {},
  onRemovePress = () => {},
}) => {
  return (
    <View key={item?.id} style={[globalStyles.mB8]}>
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.p16,
          globalStyles.pT20,
          globalStyles.borderRdTop12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <View style={globalStyles.flexRowAlCenter}>
          <Icon
            type="feather"
            name="map-pin"
            color={colors['lightTheme'].secondaryTextBlack}
            size={16}
          />
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              globalStyles.mL8,
              { color: colors['lightTheme'].secondaryTextBlack },
            ]}
          >
            {item?.supplierName}
          </Text>
        </View>
      </View>
      <Divider style={globalStyles.divider} />
      <View
        style={[
          globalStyles.pV16,
          globalStyles.flexRow,
          globalStyles.flexWrap,
          globalStyles.pH12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        {item?.divisionData?.map((division, divIndex) => (
          <DivisionItemView
            key={division.id}
            item={division}
            isSelected={division.isSelected}
            onPress={() => onDivisionPress(division, divIndex, index)}
            isEdit
          />
        ))}
      </View>
      <Divider style={globalStyles.divider} />

      <View
        style={[
          globalStyles.borderRdBottom12,
          globalStyles.p16,
          {
            backgroundColor: colors['lightTheme'].white,
            alignItems: 'flex-end',
          },
        ]}
      >
        <TouchableOpacity
          onPress={() => onRemovePress(item)}
          activeOpacity={0.7}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].red70Opacity },
            ]}
          >
            {Strings.REMOVE_CFA}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
