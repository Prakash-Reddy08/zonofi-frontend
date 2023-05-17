import EasyIcon from 'react-native-easy-icon';
import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export interface OrderCartIconProps {
  cartCount: number;
}

export const OrderCartIcon: React.FC<OrderCartIconProps> = ({ cartCount }) => {
  return (
    <LinearGradient
      colors={['#4481B4', '#22415A']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.cartIconContainer}
    >
      <EasyIcon
        name={'shopping-cart'}
        type={'feather'}
        color="white"
        size={15}
      />
      <Text
        style={{
          fontSize: 14,
          fontFamily: 'Fira Sans, SemiBold',
          color: '#FFFFFF',
          fontWeight: 'bold',
          marginHorizontal: '10px',
        }}
      >
        Cart
      </Text>
      <View style={styles.cartItemCountContainer}>
        <Text style={{ fontSize: 12, color: 'black', alignItems: 'center' }}>
          {cartCount}
        </Text>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  cartIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 25,
    paddingVertical: '10px',
    paddingHorizontal: '15px',
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
  },
  cartItemCountContainer: {
    borderRadius: 50,
    height: '14px',
    width: '16px',
    backgroundColor: '#F39C26',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default OrderCartIcon;
