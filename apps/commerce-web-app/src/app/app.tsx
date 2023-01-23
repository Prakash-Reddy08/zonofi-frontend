import React from 'react';
import { Provider } from 'react-redux';
import { addToken, dispatch, getToken, persistor, store, updatePrincipalWorkspaceDetails, useAppSelector, useLazyGetUserQuery } from '@zonofi/seller-rtk-store';
import { PersistGate } from 'redux-persist/integration/react';
import { AppNavigator } from './navigation';
import { fonts } from '../fonts';


import { SafeAreaView } from 'react-native';

const App = ({ token, clientWorkspaceId, transactionType, inviteId, principalId, principalWorkspaceId }) => {

  // const navigate = useNavigate();
  // console.log(navigate, 'commerceAPp')


  const [fetchUser] = useLazyGetUserQuery();
  const tokenValue = useAppSelector(getToken);

  React.useEffect(() => {
    if (token) {
      dispatch(addToken(token));
    }
  }, [token])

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

  React.useEffect(() => {
    if (tokenValue) fetchUser();
  }, [tokenValue]);




  return (
    <SafeAreaView style={{ height: '100vh' }}>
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

