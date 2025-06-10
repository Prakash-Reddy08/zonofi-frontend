import React, { RefObject } from 'react';
import { View } from 'react-native';
import { ACTUAL_WIDTH } from '../../constants';
import { AnimatedTextInput } from '../../common';
import { AnimatedTextInputRef } from '../../types';
import { colors, globalStyles } from '../../styles';

interface CustomMessageCardProps {
  inputRef: RefObject<AnimatedTextInputRef>;
  value: string;
  label: string;
  onChangeText: (text: string) => void;
  prefix: string;
  onSubmitEditing: () => void;
}

export const CustomMessageCard: React.FC<CustomMessageCardProps> = ({
  inputRef,
  value,
  label,
  onChangeText,
  prefix,
  onSubmitEditing,
}) => {
  return (
    <View
      style={[
        globalStyles.p20,
        globalStyles.shadowEffect,
        {
          backgroundColor: colors['lightTheme'].white,
          width: ACTUAL_WIDTH,
        },
      ]}
    >
      <AnimatedTextInput
        ref={inputRef}
        value={value}
        label={label}
        onChangeText={onChangeText}
        prefix={prefix}
        containerStyle={[
          globalStyles.width100,
          globalStyles.alignSelfCenter,
          globalStyles.height47,
        ]}
        labelText={globalStyles.ttHovesMedium14.fontFamily}
        bordercolor={colors['lightTheme'].textSecondary}
        labeltextColor={colors['lightTheme'].textSecondary}
        textFontStyle={globalStyles.ttHovesMedium16}
        onSubmitEditing={onSubmitEditing}
        autofocus={true}
      />
    </View>
  );
};
