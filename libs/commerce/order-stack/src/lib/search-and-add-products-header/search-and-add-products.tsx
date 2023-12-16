import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';

export interface SearchAndAddProductsHeaderProps {
  goBack: () => void;
  goBackText: string;
}

export const SearchAndAddProductsHeader: React.FC<SearchAndAddProductsHeaderProps> = ({
  goBack,
  goBackText,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const textStyle = {
    fontSize: 18,
    color: theme.text.primary,
  };

  return (
    <View
      style={[
        styles.headerContainer,
        {
          backgroundColor: theme.dropDown.background,
        },
      ]}
    >
      <Pressable onPress={goBack} style={styles.headerNavigation}>
        <Icon
          type="ionicon"
          name="chevron-back"
          color={textStyle.color}
          size={28}
          style={styles.backIconStyle}
        />
        <Text
          numberOfLines={1}
          style={{
            color: textStyle.color,
            fontSize: textStyle.fontSize,
            fontFamily: theme.fontConfig.light.fontFamily,
          }}
        >
          {goBackText}
        </Text>
      </Pressable>
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  headerContainer: {
    margin: 10,
    paddingHorizontal: '1%',
    paddingVertical: '1%',
    borderRadius: 6,
    flexDirection: 'row',
  },
  backIconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: 22,
  },

});

export default SearchAndAddProductsHeader;
