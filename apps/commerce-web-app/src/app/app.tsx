import React from 'react';
import { Provider } from 'react-redux';
import {
  addToken,
  dispatch,
  getToken,
  persistor,
  store,
  updatePrincipalWorkspaceDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { PersistGate } from 'redux-persist/integration/react';
import { AppNavigator } from './navigation';
import { fonts } from '../fonts';
import { SafeAreaView } from 'react-native';
import { OrderCartModal } from '@zonofi/commerce-order-stack';

const App = ({
  token,
  clientWorkspaceId,
  transactionType,
  inviteId,
  principalId,
  principalWorkspaceId,
}) => {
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
        })
      );
    }
  }, [principalWorkspaceId]);

  return (
    <SafeAreaView style={{ height: '100%' }}>
      <style type="text/css">{fonts}</style>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <AppNavigator />
          <OrderCartModal />
        </PersistGate>
      </Provider>
    </SafeAreaView>
  );
};

export default App;
