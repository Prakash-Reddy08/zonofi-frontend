/* eslint-disable-next-line */
import { colors, fontConfig, Strings, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Icon from 'react-native-easy-icon';
export interface SchemeDrawerHeaderProps {
  closeDrawer: () => void;
  schemeId: number,
}

export const SchemeDrawerHeader: React.FC<SchemeDrawerHeaderProps> = ({
  closeDrawer,
  schemeId
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;


  const getTag = (text: string) => {
    let color = '#3b86bf';
    switch (text?.toLocaleLowerCase()) {
      case 'active':
        color = '#64E6BA';
        break;
      case 'inactive':
        color = '#3bbfa0';
        break;
    }

    return (
      <View style={[styles.tagContainer, { backgroundColor: color ,borderColor:color}]}>
        <Text
          style={[styles.tagText, { color: theme.text.primary }]}
        >{` ${text} `}</Text>
      </View>
    );
  };


  return (
    <View style={styles.header}>
      <View 
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center'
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
          {/* {Strings.SCHEME_DETAILS} */}
          {schemeId}
        </Text>
        {getTag('ACTIVE')}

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
}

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
  tagContainer: {
    borderRadius: 1,
    paddingHorizontal: '3%',
    paddingVertical:'2%',
    marginLeft: '4%',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  tagText: {
    fontFamily: 'Fira Sans',
    fontSize: 9,
    fontWeight: '600',
    // color: '#fff',
    letterSpacing: 1.2,
  },
});

export default SchemeDrawerHeader;
