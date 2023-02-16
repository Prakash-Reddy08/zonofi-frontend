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
import { PersistGate } from 'redux-persist/integration/react';
import { AppNavigator } from './navigation';
import { fonts } from '../fonts';
import { SafeAreaView } from 'react-native';
import { ToastComponent } from '@zonofi/seller-design-system';
import { SharedDataProvider } from '@zonofi/shared';

const App = ({
  token,
  clientWorkspaceId,
  transactionType,
  inviteId,
  principalId,
  appliedFilters,
  principalWorkspaceId,
}) => {
  const [fetchUser] = useLazyGetUserQuery();
  const tokenValue = useAppSelector(getToken);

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
    // <SharedDataProvider>

    <SafeAreaView style={{ height: '100%' }}>
      <style type="text/css">{fonts}</style>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <AppNavigator />
          <ToastComponent />
        </PersistGate>
      </Provider>
    </SafeAreaView>
    // </SharedDataProvider>

  );
};

export default App;
