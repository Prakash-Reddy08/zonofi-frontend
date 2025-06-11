import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  TextStyle,
  ViewStyle,
  View,
} from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import { Text } from '../common';

interface CustomEditButtonProps {
  text: string;
  onEditPress: () => void;
  textStyle?: TextStyle;
  buttonStyle?: ViewStyle;
  edit?: boolean;
  onSavePress?: () => void;
  loader?: boolean;
  isDisabled?: boolean;
}

export const CustomEditButton: React.FC<CustomEditButtonProps> = ({
  text,
  onEditPress,
  textStyle,
  buttonStyle,
  edit,
  onSavePress,
  loader,
  isDisabled,
}) => {
  if (loader) {
    return (
      <View style={[styles.button, { marginLeft: 14 }]}>
        <ActivityIndicator
          size="small"
          color={colors['lightTheme'].brandiesBlue}
        />
      </View>
    );
  }

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[styles.button, buttonStyle, { opacity: isDisabled ? 0.4 : 1 }]}
      onPress={!edit ? onEditPress : onSavePress}
      disabled={isDisabled}
    >
      {!edit ? (
        <SVGS.FirmEdit />
      ) : (
        <Icon
          type={'feather'}
          name={'check'}
          size={22}
          color={colors['lightTheme'].brandiesBlue}
        />
      )}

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
