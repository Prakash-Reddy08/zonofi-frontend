import EasyIcon from 'react-native-easy-icon';
import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export const OrderCartIcon = () => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['transparent', '#4481B4', '#22415A']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.cartIconContainer}
      >
        <EasyIcon
          name={'shopping-cart'}
          type={'feather'}
          color="white"
          style={{ paddingLeft: '10%' }}
          size={25}
        />
        <Text
          style={{
            fontSize: 14,
            fontFamily: 'Fira Sans, SemiBold',
            color: '#FFFFFF',
            fontWeight: 'bold',
            marginHorizontal: '10%',
          }}
        >
          Cart
        </Text>
        <View style={styles.cartItemCountContainer}>
          <Text style={{ fontSize: 12, color: 'white' }}>2</Text>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 25,
    padding: 8,
  },
  cartItemCountContainer: {
    borderRadius: 50,
    backgroundColor: '#F39C26',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default OrderCartIcon;
