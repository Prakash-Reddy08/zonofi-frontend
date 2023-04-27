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
  useLazyGetUserQuery,
  updateSelectedFilters,
} from '@zonofi/seller-rtk-store';
import { useRoute } from '@react-navigation/native';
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
  appliedFilters,
  principalWorkspaceId,
}) => {
  // const [fetchUser] = useLazyGetUserQuery();
  const tokenValue = useAppSelector(getToken);
  const route = useRoute()

  React.useEffect(() => {
    if (token) {
      dispatch(addToken(token));
    }
  }, [token]);

  React.useEffect(() => {
    if (appliedFilters) {
      dispatch(updateSelectedFilters(appliedFilters));
    }
  }, [appliedFilters]);
  console.log('principalWorkspaceId')
  React.useEffect(() => {
    if (principalWorkspaceId) {
      console.log('principalWorkspaceId', principalWorkspaceId)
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
  }, [principalWorkspaceId, route.name]);

  // React.useEffect(() => {
  //   if (tokenValue) fetchUser();
  // }, [tokenValue]);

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
