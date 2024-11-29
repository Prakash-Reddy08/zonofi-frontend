import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { Divider, Text } from '../../common';

interface InstructionsOptions {
  value: number;
  label: string;
}

interface InstructionListCompProps {
  item: InstructionsOptions;
  index: number;
  selectedItem?: InstructionsOptions;
  onItemSelect: (item: InstructionsOptions) => void;
}

export const InstructionListComp: React.FC<InstructionListCompProps> = ({
  item,
  index,
  selectedItem,
  onItemSelect,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[
        globalStyles.mH16,
        index === 0 && globalStyles.borderRdTop12,
        index === 9 && globalStyles.borderRdBottom12,
        {
          backgroundColor: colors['lightTheme'].white,
        },
      ]}
      onPress={() => onItemSelect?.(item)}
    >
      <View
        style={[
          globalStyles.flexRow,
          globalStyles.pV16,
          globalStyles.pL16,
          { paddingRight: 40 },
        ]}
      >
        <View
          style={[
            globalStyles.height20,
            globalStyles.borderRd100,
            globalStyles.borderWidth1plus,
            globalStyles.alCentJcCenter,
            {
              width: 20,
              borderColor:
                selectedItem?.value === item?.value
                  ? colors['lightTheme'].secondaryBlack
                  : colors['lightTheme'].textSecondaryGRey,
            },
          ]}
        >
          {selectedItem?.value === item?.value && (
            <View
              style={[
                globalStyles.borderRd100,
                {
                  height: 13,
                  width: 13,
                  backgroundColor: colors['lightTheme'].secondaryBlack,
                },
              ]}
            />
          )}
        </View>
        <Text
          style={[
            globalStyles.mL8,
            globalStyles.ttHovesRegular14,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {item.label}
        </Text>
      </View>
      {index !== 9 && (
        <Divider
          style={[
            globalStyles.divider,
            { backgroundColor: colors['lightTheme'].cloudedPearl },
          ]}
        />
      )}
    </TouchableOpacity>
  );
};
