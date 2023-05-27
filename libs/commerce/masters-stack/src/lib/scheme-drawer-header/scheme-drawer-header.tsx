/* eslint-disable-next-line */
import { colors, fontConfig, Strings, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Icon from 'react-native-easy-icon';
import { schemeStatus } from '../scheme-list/scheme-list';
export interface SchemeDrawerHeaderProps {
  closeDrawer: () => void;
  schemeName: string;
  startsAt: Date | string | undefined;
  endsAt: Date | string | undefined;
}

export const SchemeDrawerHeader: React.FC<SchemeDrawerHeaderProps> = ({
  closeDrawer,
  schemeName,
  startsAt,
  endsAt,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View style={styles.header}>
      <View
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text
          style={[
            styles.title,
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            },
          ]}
        >
          {schemeName}
        </Text>
        {startsAt && endsAt && schemeStatus(startsAt, endsAt, true)}
      </View>
      <Icon
        type={'antdesign'}
        name={'close'}
        color={colors.manatee.color}
        size={20}
        onPress={closeDrawer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: '4%',
    width: '100%',
  },
  title: {
    fontSize: 22,
    marginRight: 10,
    marginTop: -4,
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
  tagContainer: {
    borderRadius: 1,
    paddingHorizontal: '3%',
    paddingVertical: '2%',
    marginLeft: '4%',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  tagText: {
    fontFamily: 'Fira Sans',
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1.2,
  },
});

export default SchemeDrawerHeader;
