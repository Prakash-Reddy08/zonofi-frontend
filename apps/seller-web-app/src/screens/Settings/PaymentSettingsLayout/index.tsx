import React from 'react';
import { View, Dimensions, Text, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { PaymentSettings } from '@zonofi/seller-components';

// removed seller store

// import {
//   workspacesOperations,
//   userOperations,
//   userPreferenceOperations,
// } from '@zonofi/seller-store';
import { connect } from 'react-redux';
const PaymentSettingsLayout = () => {
  const { width, height } = Dimensions.get('window');
  console.log('dim', width, height);
  let isIpad = false;
  if (width < 1024) {
    isIpad = true;
  }
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}
    >
      <PaymentSettings />
    </LinearGradient>
  );
};
const mapDispatchToProps = {
  // get: userPreferenceOperations.getPaymentPreferences,
  // update: userPreferenceOperations.updatePaymentPreferences,
};

const mapStateToProps = () => {
  // const user = userOperations.getUser();
  // //@ts-ignore
  // const workspace = workspacesOperations.getWorkspaceById(user?.workspaceId);
  // return {
  //   workspaceId: workspace?.id,
  // };
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(PaymentSettingsLayout);
