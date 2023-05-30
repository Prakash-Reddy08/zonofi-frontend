import React, { useContext } from 'react';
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
import { ThemeContext } from '@zonofi/shared';
const PaymentSettingsLayout = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const { width, height } = Dimensions.get('window');
  console.log('dim', width, height);
  let isIpad = false;
  if (width < 1024) {
    isIpad = true;
  }
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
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
