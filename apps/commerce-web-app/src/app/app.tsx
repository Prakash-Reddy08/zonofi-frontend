import React from 'react';
import { Provider } from 'react-redux';
import {
  addToken,
  dispatch,
  getPrincipalWorkspaceDetails,
  persistor,
  store,
  updateCurrentOrderId,
  updatePrincipalWorkspaceDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { PersistGate } from 'redux-persist/integration/react';
import { AppNavigator } from './navigation';
import { fonts } from '../fonts';
import { SafeAreaView } from 'react-native';
import { loadFacebookSDK } from '@zonofi/shared';

const App = ({
  token,
  clientWorkspaceId,
  transactionType,
  inviteId,
  principalId,
  principalWorkspaceId,
  orderId = '',
  isCfa,
  spaceName,
}) => {
  React.useEffect(() => {
    dispatch(updateCurrentOrderId(orderId));
  }, [orderId]);

  React.useEffect(() => {
    if (token) {
      dispatch(addToken(token));
    }
  }, [token]);

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  React.useEffect(() => {
    if (principalWorkspaceId) {
      console.log('im updating 1', principalWorkspaceId, selectedPrincipal);
      dispatch(
        updatePrincipalWorkspaceDetails({
          sellerId: principalWorkspaceId,
          customerId: clientWorkspaceId,
          type: transactionType,
          inviteId: inviteId,
          id: principalId,
          isCfa: isCfa,
          spaceName: spaceName,
        })
      );
    }
  }, [principalWorkspaceId]);

  React.useEffect(() => {
    loadFacebookSDK();
  }, []);
  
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
