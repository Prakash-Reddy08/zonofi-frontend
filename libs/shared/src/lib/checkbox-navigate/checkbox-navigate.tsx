import { TouchableOpacity, View, Text } from 'react-native';
import React, { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';

interface CheckboxNavigateProps {
  title: string;
  image: any;
  navigate?: () => void;
  isHyperLink?: boolean;
}

interface NavigateProps {
  title: string;
  navigate?: () => void;
  isHyperLink?: boolean;
}

//TODO : REVAMPED
export const CheckboxNavigate: React.FC<CheckboxNavigateProps> = ({
  title,
  image,
  navigate,
  isHyperLink,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {image}
      <Text
        onPress={() => {
          navigate && navigate();
        }}
        style={{
          ...(isHyperLink
            ? {
                color: theme.table.underline,
                fontFamily: theme.fontConfig.regular.fontFamily,
                textDecorationLine: 'underline',
                cursor: 'pointer',
              }
            : {}),
        }}
        nativeID="generic-table-cell-text"
      >
        {title}
      </Text>
    </View>
  );
};

export const CheckboxText: React.FC<CheckboxNavigateProps> = ({
  title,
  image,
  navigate,
  isHyperLink,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {image}
      <Text
        style={{
          ...(isHyperLink
            ? {
                color: theme.table.underline,
                fontFamily: theme.fontConfig.regular.fontFamily,
                textDecorationLine: 'underline',
                cursor: 'pointer',
              }
            : {}),
        }}
        nativeID="generic-table-cell-text"
      >
        {title}
      </Text>
    </View>
  );
};

export const NavigateLink: React.FC<NavigateProps> = ({
  title,
  navigate,
  isHyperLink,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Text
        onPress={() => {
          navigate && navigate();
        }}
        style={{
          ...(isHyperLink
            ? {
                color: theme.table.underline,
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
                textDecorationLine: 'underline',
                cursor: 'pointer',
              }
            : {
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
              }),
        }}
        nativeID="generic-table-cell-text"
      >
        {title}
      </Text>
    </View>
  );
};
