import React from 'react';
import { Provider } from 'react-redux';
import {
  addToken,
  dispatch,
  getToken,
  persistor,
  store,
  updatePrincipalWorkspaceDetails,
  updateAppParams,
  useAppSelector,
  useLazyGetUserQuery,
  updateSelectedFilters,
} from '@zonofi/seller-rtk-store';
import { PersistGate } from 'redux-persist/integration/react';
import { AppNavigator } from './navigation';
import { fonts } from '../fonts';
import { DataContext } from '@zonofi/shared/data-context';
import { SafeAreaView } from 'react-native';

const App = ({
  token,
  clientWorkspaceId,
  transactionType,
  inviteId,
  principalId,
  appliedFilters,
  principalWorkspaceId,
  route,
  queryParams,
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
    dispatch(
      updateAppParams({
        route: route,
        queryParams: queryParams,
      })
    );
  }, [route, queryParams]);

  React.useEffect(() => {
    if (tokenValue) fetchUser();
  }, [tokenValue]);

  const { setRemoteRoute } = React.useContext(DataContext);

  React.useEffect(() => {
    setRemoteRoute && setRemoteRoute(route);
  }, [route]);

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
