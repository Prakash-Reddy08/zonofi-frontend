import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import EasyIcon from 'react-native-easy-icon';

interface OrderCartIconProps {
  cartCount: number;
}

export const OrderCartIcon: React.FC<OrderCartIconProps> = ({ cartCount }) => {
  return (
    <LinearGradient
      colors={['#4481B4', '#22415A']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.container}
    >
      <EasyIcon
        name={'shopping-cart'}
        type={'feather'}
        color="white"
        size={15}
      />
      <Text style={styles.text}>Cart</Text>
      <View style={styles.cartItemCountContainer}>
        <Text style={styles.cartItemCount}>{cartCount}</Text>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 15,
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
  },
  text: {
    fontSize: 14,
    fontFamily: 'Fira Sans, SemiBold',
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginHorizontal: 10,
  },
  cartItemCountContainer: {
    borderRadius: 50,
    height: 14,
    width: 16,
    backgroundColor: '#F39C26',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartItemCount: {
    fontSize: 12,
    color: 'black',
    alignItems: 'center',
  },
});

export default OrderCartIcon;
