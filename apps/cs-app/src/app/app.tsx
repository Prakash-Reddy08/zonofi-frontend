import {
  dispatch,
  persistor,
  store,
  updateRefreshToken,
  updateToken,
  updateUser,
  useLazyGetUserChannelGroupsQuery,
  updateCurrentChannel,
  useLazyGetWorkspaceQuery,
  updateSimulatorInviteId,
} from '@zonofi/seller-rtk-store';

import { Provider as ReduxProvider } from 'react-redux';
import './fonts.css';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';
import { getConfigValue } from '@zonofi/common';
import { MobileWhatsappSimulator } from '@zonofi/simulator';
import './app.scss';
import React, { useEffect } from 'react';
import { PersistGate } from 'redux-persist/integration/react';

import { BrowserRouter } from 'react-router-dom';
import { useIframeParams } from '../hooks/useIframeParams';
import { DebugAssets } from '../debug-assets';
import { loadFonts } from '../font-loader';

export default function App() {
  useEffect(() => {
    // Load fonts when app starts
    loadFonts().then((result) => {
      console.log('Font loading result:', result);
    });
  }, []);

  return (
    <ReduxProvider store={store}>
      <PersistGate loading={<div>Loading...</div>} persistor={persistor}>
        <DebugAssets />
        <Simulator />
      </PersistGate>
    </ReduxProvider>
  );
}

const Simulator = () => {
  // Use the custom hook to get iframe parameters
  const {
    urlParams,
    hashParams,
    parentParams,
    isInIframe,
    getParam,
    getAllParams,
  } = useIframeParams();

  // Log all available parameters
  useEffect(() => {
    console.log('Is in iframe:', isInIframe);
    console.log('URL Search Params:', urlParams);
    console.log('URL Hash Params:', hashParams);
    console.log('Parent Params:', parentParams);
    console.log('All Params:', getAllParams());
    console.log('Current URL:', window.location.href);

    // Example: Get specific parameters
    const customerId = getParam('customerId');
    const workspaceId = getParam('workspaceId');
    const theme = getParam('theme');

    console.log('Customer ID:', customerId);
    console.log('Workspace ID:', workspaceId);
    console.log('Theme:', theme);
  }, [urlParams, hashParams, parentParams, isInIframe, getParam, getAllParams]);

  const sellerWorkspaceId = urlParams?.sellerWorkspaceId;
  const channelId = urlParams?.channelId;
  const inviteId = urlParams?.inviteId;
  const userId = urlParams?.userId;
  const token = urlParams?.token;
  const refreshToken = urlParams?.refreshToken;

  const pubnub = new PubNub({
    publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
    subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
    secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
    userId: userId || 'unknown-web-user',
    suppressLeaveEvents: true,
    // logVerbosity: true,
  });

  const [getWorkspacesReq, getWorkspacesRes] = useLazyGetWorkspaceQuery();
  const [getUserChannelGroups] = useLazyGetUserChannelGroupsQuery();

  useEffect(() => {
    console.log('test: params: ', token, inviteId, refreshToken);
    if (token) {
      dispatch(updateToken(token));
      dispatch(updateRefreshToken(refreshToken));
      dispatch(updateCurrentChannel(channelId));
      dispatch(updateSimulatorInviteId(inviteId));
      getWorkspacesReq();
    }
  }, [token]);

  useEffect(() => {
    if (getWorkspacesRes?.isSuccess && getWorkspacesRes?.data) {
      dispatch(updateUser(getWorkspacesRes?.data?.[0]?.user));
      getUserChannelGroups({
        sellerWorkspaceId: getWorkspacesRes?.data?.[0]?.id,
      });
    }
  }, [getWorkspacesRes]);

  const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchor(anchor ? null : event.currentTarget);
  };

  return (
    <PubNubProvider client={pubnub}>
      <BrowserRouter>
        <div className="app-container">
          <div
            style={{
              width: '100%',
              height: '100%',
            }}
          >
            {/* <Button
              onClick={handleClick}
              ref={setAnchor}
              aria-describedby="placement-popper"
              style={{
                position: 'fixed',
                bottom: 20,
                right: 30,
              }}
            >
              Open Chat
            </Button> */}
            {/* <BasePopup
              id="placement-popper"
              open={Boolean(anchor)}
              anchor={anchor}
              placement={'top-end'}
              offset={4}
            > */}
            <MobileWhatsappSimulator />
            {/* </BasePopup> */}
          </div>
        </div>
      </BrowserRouter>
    </PubNubProvider>
  );
};
