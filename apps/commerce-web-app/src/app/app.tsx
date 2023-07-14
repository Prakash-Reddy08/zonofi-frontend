import React from 'react';
import { Provider } from 'react-redux';
import {
  addToken,
  dispatch,
  persistor,
  store,
  updateCurrentOrderId,
  updatePrincipalWorkspaceDetails,
} from '@zonofi/seller-rtk-store';
import { PersistGate } from 'redux-persist/integration/react';
import { AppNavigator } from './navigation';
import { fonts } from '../fonts';
import { SafeAreaView } from 'react-native';
import { useLocation } from 'react-router-dom';

const App = ({
  token,
  clientWorkspaceId,
  transactionType,
  inviteId,
  principalId,
  principalWorkspaceId,
  orderId = '',
  isCfa,
}) => {
  const location = useLocation();
  React.useEffect(() => {
    dispatch(updateCurrentOrderId(orderId));
  }, [orderId]);

  React.useEffect(() => {
    if (token) {
      dispatch(addToken(token));
    }
  }, [token]);

  React.useEffect(() => {
    if (principalWorkspaceId) {
      dispatch(
        updatePrincipalWorkspaceDetails({
          sellerId: principalWorkspaceId,
          customerId: clientWorkspaceId,
          type: transactionType,
          inviteId: inviteId,
          id: principalId,
          isCfa: isCfa,
        })
      );
    }
  }, [principalWorkspaceId]);

  console.log(location.pathname, 'location in commerce app');

  return (
    <SafeAreaView style={{ height: '100%' }}>
      <style type="text/css">{fonts}</style>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <AppNavigator />
        </PersistGate>
      </Provider>
    </SafeAreaView>
  );
};

export default App;
