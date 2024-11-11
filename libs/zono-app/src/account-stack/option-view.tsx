import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import React from 'react';
import { Text } from '../common';

interface OptionView {
  Icon?: React.ReactElement;
  text: string;
  onPress: () => void;
  isArrow?: boolean;
  isArrowDiagonal?: boolean;
  textBackgroundColor?: string;
}

export const OptionView: React.FC<OptionView> = ({
  Icon,
  text,
  onPress,
  isArrow = true,
  textBackgroundColor,
  isArrowDiagonal = false,
}) => {
  return (
    <TouchableOpacity
      style={[globalStyles.flexRow, globalStyles.mV8]}
      onPress={onPress}
    >
      <View style={[globalStyles.flexRow, globalStyles.flex90Percent]}>
        {Icon && <View style={[globalStyles.mL16]}>{Icon}</View>}
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            globalStyles.mL16,
            {
              color:
                textBackgroundColor ?? colors['lightTheme'].lightBlack80Opacity,
            },
          ]}
        >
          {text}
        </Text>
      </View>
      {isArrow &&
        (isArrowDiagonal ? <SVGS.ArrowDiagonalUp /> : <SVGS.GreyLeftArrow />)}
    </TouchableOpacity>
  );
};
