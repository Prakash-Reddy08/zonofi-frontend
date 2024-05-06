import { colors, fontConfig, Strings, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface SchemesDrawerHeaderProps {
  closeDrawer: () => void;
}

export const SchemesDrawerHeader: React.FC<SchemesDrawerHeaderProps> = ({
  closeDrawer,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={styles.header}>
      <View>
        <Text
          style={[
            styles.title,
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            },
          ]}
        >
          {Strings.SCHEME_DETAILS}
        </Text>
      </View>
      {/* <View style={styles.rightAlign}> */}
      {/* <Icon
          type={'feather'}
          name={'share-2'}
          color={colors.manatee.color}
          size={20}
        />
        <Icon
          type={'feather'}
          name={'download'}
          color={colors.manatee.color}
          size={20}
        /> */}
      <Icon
        type={'antdesign'}
        name={'close'}
        color={colors.manatee.color}
        size={20}
        onPress={closeDrawer}
      />
      {/* </View> */}
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  header: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: '4%',
    width: '100%',
  },
  title: {
    fontSize: 22,
    // color: colors.white.color,
    // ...fontConfig.default.regular,
  },
  rightAlign: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    width: '20%',
    alignSelf: 'flex-end',
  },
  divider: {
    height: 2,
    backgroundColor: colors.manatee.opacity20,
    marginHorizontal: '3.5%',
  },
});

export default SchemesDrawerHeader;
