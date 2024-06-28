import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  TextStyle,
  ViewStyle,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';

interface CustomEditButtonProps {
  text: string;
  onPress: () => void;
  textStyle?: TextStyle;
  buttonStyle?: ViewStyle;
}

const CustomEditButton: React.FC<CustomEditButtonProps> = ({
  text,
  onPress,
  textStyle,
  buttonStyle,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[styles.button, buttonStyle]}
      onPress={onPress}
    >
      <SVGS.FirmEdit />
      <Text
        style={[
          globalStyles.mL14,
          globalStyles.ttHovesMedium16,
          { color: colors['lightTheme'].brandiesBlue },
          textStyle,
        ]}
      >
        {text}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    paddingVertical: 22,
    marginLeft: 12,
    alignItems: 'center',
  },
});

export default CustomEditButton;
