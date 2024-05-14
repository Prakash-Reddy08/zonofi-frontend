import React, { useEffect } from 'react';
import {
  dispatch,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateUnreadMessageCount,
  upsertChannel,
  useAppSelector,
  useGetWhatsappTemplatesMutation,
} from '@zonofi/seller-rtk-store';
import { AppNavigator } from './navigation/app-navigator';
import { usePubNub } from 'pubnub-react';
import {
  useGetAllChannelsMetaData,
  useGetUnreadMessageCount,
} from '@zonofi/pubnub-common';
import './app.scss';
import { ZoeyDrawer } from './screens';

function App(): JSX.Element {
  const pubnub = usePubNub();
  const workspaceId = useAppSelector(getWorkspaceId);
  const sellerWorkspaceId = useAppSelector(
    getSelectedPrincipalAccount
  )?.principalWorkspaceId;

  const { unreadMessages } = useGetUnreadMessageCount(
    pubnub,
    sellerWorkspaceId || workspaceId || ''
  );

  useEffect(() => {
    dispatch(updateUnreadMessageCount(unreadMessages));
  }, [unreadMessages]);

  const { channelMetadata } = useGetAllChannelsMetaData(
    pubnub,
    sellerWorkspaceId || workspaceId || ''
  );

  useEffect(() => {
    dispatch(upsertChannel(channelMetadata));
  }, [channelMetadata]);

  const [getTemplatesAPI] = useGetWhatsappTemplatesMutation();
  useEffect(() => {
    getTemplatesAPI({ sellerWorkspaceId: sellerWorkspaceId || workspaceId });
  }, []);

  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
      }}
    >
      <AppNavigator />
      <ZoeyDrawer />
    </div>
  );
}

export default App;
