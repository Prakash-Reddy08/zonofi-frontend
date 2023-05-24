import { colors, fontConfig, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';

/* eslint-disable-next-line */
export interface DrawerHeaderProps {
  header: string;
  subHeader?: string;
  onClose: () => void;
  createProduct?: boolean;
}

export const DrawerHeader: React.FC<DrawerHeaderProps> = ({
  header,
  subHeader,
  onClose,
  createProduct,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View
      style={{
        backgroundColor: theme.drawer.header,
        paddingHorizontal: 20,
        paddingVertical: createProduct ? '4%' : '2%',
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Text
          style={{
            fontFamily: theme.fontConfig.regular.fontFamily,
            fontSize: 22,
            color: theme.text.primary,
          }}
        >
          {header}
        </Text>
        <Icon
          type={'antdesign'}
          name={'close'}
          color={colors.manatee.color}
          size={20}
          onPress={onClose}
        />
      </View>
      {/* {!createProduct && (
        <>
          <Divider
            style={{
              backgroundColor: colors.davysGrey.primary,
              height: 1,
              marginVertical: 20,
            }}
          />
          <Text
            style={{
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 20,
              color: theme.text.primary,
            }}
          >
            {subHeader}
          </Text>
        </>
      )} */}
    </View>
  );
};

export default DrawerHeader;
