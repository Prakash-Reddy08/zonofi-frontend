import React, { useContext } from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import { ThemeContext } from '../contexts/ThemeContext';
import { fontConfig } from '@zonofi/shared';

/* eslint-disable-next-line */
export interface PlaceOrderProps {
  navigate: () => void;
}

export const PlaceOrder: React.FC<PlaceOrderProps> = ({ navigate }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <TouchableOpacity onPress={navigate}>
      <Text
        style={{
          fontSize: 16,
          color: theme?.table.underline,
          ...fontConfig.default.medium,
        }}
      >
        Place Order
        <Icon
          type={'font-awesome'}
          name={'arrow-circle-right'}
          color={theme?.table.underline}
          size={12}
          style={styles.placeOrderIcon}
        />
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  placeOrderIcon: {
    marginLeft: 8,
    marginTop: 1,
  },
});

export default PlaceOrder;
