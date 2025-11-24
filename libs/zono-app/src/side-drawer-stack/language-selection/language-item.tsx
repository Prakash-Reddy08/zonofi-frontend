import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { AnimatedRadioButton } from '../../common/animated-radio-button';
import { camelCase, startCase } from 'lodash';
import { SupportedLanguage } from '@zonofi/i18n';
export interface LanguageItemData {
  name: string;
  icon: string;
  code: SupportedLanguage;
}

interface LanguageItemProps extends LanguageItemData {
  isSelected: boolean;
  onPress: (code: SupportedLanguage) => void;
}

export const LanguageItem: React.FC<LanguageItemProps> = ({
  name,
  icon: Icon,
  code,
  isSelected,
  onPress,
}) => {
  return (
    <TouchableOpacity
      onPress={() => onPress(code)}
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.p8,
        globalStyles.borderRd12,
        globalStyles.borderWidth1plus,
        {
          backgroundColor: colors['lightTheme'].white,
          borderColor: isSelected
            ? colors['lightTheme'].brandiesBlue
            : 'transparent',
        },
      ]}
    >
      <View style={[globalStyles.flexRowAlCenter, globalStyles.gap24]}>
        <AnimatedRadioButton
          checked={isSelected}
          checkedBackgroundColor={colors['lightTheme'].brandiesBlue}
          checkedBorderColor={colors['lightTheme'].brandiesBlue}
          uncheckedBackgroundColor={colors['lightTheme'].white}
          uncheckedBorderColor={colors['lightTheme'].textPrimaryGrey}
        />
        <Text
          style={[
            globalStyles.ttHovesDemiBold20,
            {
              color: isSelected
                ? colors['lightTheme'].primaryTextBlack
                : colors['lightTheme'].textPrimaryGrey,
            },
          ]}
        >
          {startCase(camelCase(name))}
        </Text>
      </View>
      <Icon
        color={
          isSelected
            ? colors['lightTheme'].primaryTextBlack
            : colors['lightTheme'].textPrimaryGrey
        }
      />
    </TouchableOpacity>
  );
};
