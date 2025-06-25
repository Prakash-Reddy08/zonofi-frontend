import { ThemeContext, colors } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Text, StyleSheet } from 'react-native';

interface ErrorMessageProps {
  message: string;
  isShow?: boolean;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  isShow,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return isShow ? (
    <Text
      style={[
        styles.errorMessage,
        {
          color: colors.redLinearGradient.firstColor,
          fontFamily: theme.fontConfig.regular.fontFamily,
        },
      ]}
    >
      {message}
    </Text>
  ) : null;
};

const styles = StyleSheet.create({
  errorMessage: {
    fontSize: 12,
    marginLeft: 2,
    marginTop: 0,
    marginBottom: 10,
  },
});
