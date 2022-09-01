import PaymentsDetailsScreen from 'Features/Payments/PaymentsDetails/PaymentsDetailsScreen';
import React from 'react';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';

const PaymentsDetailsLayout = () => {
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={styles.linearGradient}>
      <PaymentsDetailsScreen />
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  linearGradient: {
    flex: 1,
  },
});

export default PaymentsDetailsLayout;
