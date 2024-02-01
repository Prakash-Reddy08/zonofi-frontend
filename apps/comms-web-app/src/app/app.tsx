import React, { useEffect } from 'react';
import { PersistGate } from 'redux-persist/integration/react';
import {
  dispatch,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  persistor,
  updateUnreadMessageCount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { AppNavigator } from './navigation/app-navigator';
import { usePubNub } from 'pubnub-react';
import { useGetUnreadMessageCount } from '@zonofi/shared';

function App(): JSX.Element {
  const pubnub = usePubNub();
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);

  const { unreadMessages } = useGetUnreadMessageCount(
    pubnub,
    selectedPrincipalAccount?.principalWorkspaceId || workspaceId || ''
  );

  useEffect(() => {
    dispatch(updateUnreadMessageCount(unreadMessages));
  }, [unreadMessages]);

  return (
    <PersistGate loading={null} persistor={persistor}>
      <AppNavigator />
    </PersistGate>
  );
}

export default App;
