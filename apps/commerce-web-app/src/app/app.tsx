import React from 'react';
import { Provider } from 'react-redux';
import {
  dispatch,
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  persistor,
  store,
  updatePrincipalWorkspaceDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { PersistGate } from 'redux-persist/integration/react';
import { AppNavigator } from './navigation';
import { fonts } from '../fonts';
import { SafeAreaView } from 'react-native';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

const App = () => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const linkedWorkspace = useAppSelector(getLinkedWorkspaces)?.find(
    (x) => x.id === selectedPrincipal?.id
  );
  const loggedInUserType = useGetLoggedInUserType();

  React.useEffect(() => {
    if (selectedPrincipal) {
      const { id, inviteId } = selectedPrincipal || {};
      const { spaceName, clientWorkspaceId, principalWorkspaceId } =
        linkedWorkspace || {};
      dispatch(
        updatePrincipalWorkspaceDetails({
          sellerId: ['principal', 'cfa', 'sales'].includes(loggedInUserType)
            ? workspaceId
            : principalWorkspaceId,
          customerId: clientWorkspaceId,
          inviteId: inviteId,
          type: loggedInUserType === 'principal' ? 'S' : 'P',
          id: id,
          spaceName: spaceName,
          isCfa: loggedInUserType === 'cfa',
        })
      );
    }
  }, [linkedWorkspace, loggedInUserType, selectedPrincipal, workspaceId]);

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
