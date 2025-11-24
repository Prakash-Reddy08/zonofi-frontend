import { colors, globalStyles, SVGS, Text, TextInput } from '@zonofi/zono-app';
import React from 'react';
import { ColorValue, StyleSheet, TextInputProps } from 'react-native';
import { View } from 'react-native';

interface TextInputWithIconProps extends TextInputProps {
  icon?: React.ReactNode;
  label?: string;
  title?: string;
  labelColor?: ColorValue;
  borderColor?: ColorValue;
  error?: string;
  isShowErrorIcon?: boolean;
}

export const TextInputWithIcon: React.FC<TextInputWithIconProps> = ({
  icon,
  label,
  title,
  placeholderTextColor = colors['lightTheme'].mistGray,
  labelColor = colors['lightTheme'].dimGray,
  borderColor = colors['lightTheme'].dimGray,
  error,
  style,
  isShowErrorIcon = true,
  ...restInputProps
}) => {
  const [labelHeight, setLabelHeight] = React.useState(0);
  const isError = React.useMemo(() => !!error?.length, [error]);

  return (
    <View style={[globalStyles.gap8, globalStyles.flex1]}>
      {!!title && <Text style={[styles.title]}>{title}</Text>}
      <View style={globalStyles.gap4}>
        <View
          style={[
            styles.inputContainer,
            {
              borderColor: isError
                ? colors['lightTheme'].red70Opacity
                : borderColor,
            },
          ]}
        >
          {icon && icon}
          <TextInput
            placeholderTextColor={placeholderTextColor}
            style={[styles.textInput, style]}
            {...restInputProps}
          />
          {!!label && (
            <Text
              style={[
                styles.label,
                {
                  top: -labelHeight / 2,
                  color: isError
                    ? colors['lightTheme'].red70Opacity
                    : labelColor,
                },
              ]}
              onLayout={(event) =>
                setLabelHeight(event.nativeEvent.layout.height)
              }
            >
              {label}
            </Text>
          )}
        </View>
        {isError && (
          <View style={[globalStyles.flexRowAlCenter, globalStyles.gap4]}>
            {isShowErrorIcon && <SVGS.InfoRedIcon />}
            <Text style={[styles.error]}>{error}</Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    position: 'absolute',
    color: colors['lightTheme'].dimGray,
    left: 14,
    borderWidth: 0,
    paddingHorizontal: 4,
    backgroundColor: colors['lightTheme'].white,
    ...globalStyles.ttHovesMedium12,
  },
  inputContainer: {
    ...globalStyles.flexRowAlCenter,
    ...globalStyles.pH12,
    ...globalStyles.gap8,
    ...globalStyles.borderWidth1,
    ...globalStyles.borderRd8,
  },
  textInput: {
    ...globalStyles.flex1,
    ...globalStyles.ttHovesMedium16,
    color: colors['lightTheme'].black,
  },
  title: {
    ...globalStyles.ttHovesMedium12,
    color: colors['lightTheme'].phantomBlack,
  },
  error: {
    ...globalStyles.ttHovesMedium12,
    color: colors['lightTheme'].red70Opacity,
  },
});
