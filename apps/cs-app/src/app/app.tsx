import {
  clearAllMessageData,
  clearSimulatorData,
  dispatch,
  getCustomer,
  getWorkspaceId,
  logOut,
  persistor,
  store,
  updateTypebotCustomerId,
  updateTypebotId,
  updateWorkspaceId,
} from '@zonofi/simulator-store';

import { Provider as ReduxProvider } from 'react-redux';
import './fonts.css';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';
import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';
import { ChatWidgetWrapper } from '@zonofi/simulator';
import './app.scss';
import React, { useEffect } from 'react';
import { PersistGate } from 'redux-persist/integration/react';

import { BrowserRouter } from 'react-router-dom';
import { useIframeParams } from '../hooks/useIframeParams';

export default function App() {
  return (
    <ReduxProvider store={store}>
      <PersistGate loading={<div>Loading...</div>} persistor={persistor}>
        <Simulator />
      </PersistGate>
    </ReduxProvider>
  );
}

interface LauncherMessage {
  type: string;
  payload: Record<string, string | number | boolean>;
}

const Simulator = () => {
  // Use the custom hook to get iframe parameters
  const customerDetails = getCustomer(store.getState());
  const { urlParams } = useIframeParams();
  const currentWorkspaceId = getWorkspaceId(store.getState());

  // const sellerWorkspaceId = urlParams?.sellerWorkspaceId;
  const workspaceId = urlParams?.workspaceId;
  const typebotCustomerId = urlParams?.customerId;
  const typebotId = urlParams?.typebotId;

  const pubnub = new PubNub({
    publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
    subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
    secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
    userId: 'unknown-web-user',
    suppressLeaveEvents: true,
    // logVerbosity: true,
  });

  useEffect(() => {
    if (workspaceId) {
      // if (currentWorkspaceId !== workspaceId) {
      //   dispatch(logOut());
      // }
      dispatch(updateWorkspaceId(workspaceId || ''));
    }
    if (typebotId) {
      dispatch(updateTypebotId(typebotId || ''));
    }
    if (typebotCustomerId) {
      dispatch(updateTypebotCustomerId(typebotCustomerId || ''));
    }
  }, [typebotCustomerId, typebotId, workspaceId]);

  useEffect(() => {
    if (
      !(
        customerDetails?.id &&
        customerDetails?.token &&
        customerDetails?.channelId
      )
    ) {
      dispatch(clearAllMessageData());
      dispatch(clearSimulatorData());
    }
  }, []);

  useEffect(() => {
    const handleMessage = (event: MessageEvent<LauncherMessage>) => {
      if (event.data.type === 'RESET_SESSION_DATA') {
        if (event?.data?.payload?.clearSessionData) {
          dispatch(clearAllMessageData());
          dispatch(clearSimulatorData());
        }
      }
    };

    // Add event listener
    window.addEventListener('message', handleMessage);

    // Cleanup
    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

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
            <ChatWidgetWrapper />
          </div>
        </div>
      </BrowserRouter>
    </PubNubProvider>
  );
};
