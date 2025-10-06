import {
  clearAllMessageData,
  clearSimulatorData,
  dispatch,
  getCustomer,
  persistor,
  store,
  updateWorkspaceId,
} from '@zonofi/simulator-store';

import { Provider as ReduxProvider } from 'react-redux';
import './fonts.css';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';
import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';
import { MobileWhatsappSimulator } from '@zonofi/simulator';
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

const Simulator = () => {
  // Use the custom hook to get iframe parameters
  const customerDetails = getCustomer(store.getState());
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

  // const sellerWorkspaceId = urlParams?.sellerWorkspaceId;
  const workspaceId = urlParams?.workspaceId;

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
      dispatch(updateWorkspaceId(workspaceId || ''));
    }
  }, [workspaceId]);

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
            <MobileWhatsappSimulator />
          </div>
        </div>
      </BrowserRouter>
    </PubNubProvider>
  );
};
