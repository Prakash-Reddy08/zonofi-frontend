import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Strings, Text, colors, globalStyles } from '@zonofi/zono-app';
import { Divider } from 'react-native-paper';
import Icon from 'react-native-easy-icon';

interface CfaData {
  id: number;
  supplierName: string;
  divisionsWithAll: DivisionItem[];
}

interface DivisionItem {
  id: number;
  name: string;
  isSelected: boolean;
}

interface CFAPreviewRenderItemProps {
  item: CfaData;
  index: number;
  onDivisionPress: (item: DivisionItem, index: number, cfaIndex: number) => void;
}

export const CFAPreviewItem: React.FC<CFAPreviewRenderItemProps> = ({
  item,
  index,
  onDivisionPress,
}) => {
  const renderDivisionItem = (division: DivisionItem[], cfaindex: number) => {
    return (
      <>
        {division.map((item, index) => (
          <TouchableOpacity
            key={item?.name}
            activeOpacity={0.7}
            style={globalStyles.m4}
            onPress={() => {
              onDivisionPress(item, index, cfaindex);
            }}
          >
            <View
              style={[
                globalStyles.pH8,
                globalStyles.pV6,
                globalStyles.borderRd6,
                globalStyles.flexRowAlCenter,
                {
                  backgroundColor: item?.isSelected
                    ? colors['lightTheme'].background
                    : colors['lightTheme'].cerulean,
                },
              ]}
            >
              <Text
                style={[
                  globalStyles.ttHovesMedium13,
                  {
                    color: item?.isSelected
                      ? colors['lightTheme'].secondaryTextBlack
                      : colors['lightTheme'].brandiesBlue,
                  },
                ]}
              >
                {item?.name}
              </Text>
              <View style={globalStyles.mL5}>
                <Icon
                  type="feather"
                  name={item?.isSelected ? 'x-circle' : 'plus-circle'}
                  color={
                    item?.isSelected
                      ? colors['lightTheme'].secondaryTextBlack
                      : colors['lightTheme'].brandiesBlue
                  }
                  size={14}
                />
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </>
    );
  };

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
        {renderDivisionItem(item?.divisionsWithAll, index)}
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
        <TouchableOpacity onPress={() => {}} activeOpacity={0.7}>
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
