import { store } from '@zonofi/seller-rtk-store';
import { Provider as ReduxProvider } from 'react-redux';
import './fonts.css';
import { useAppSelector, getUserId } from '@zonofi/seller-rtk-store';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';
import { getConfigValue } from '@zonofi/common';
import { MobileWhatsappSimulator } from '@zonofi/simulator';
import './app.scss';

export default function App() {
  return (
    <ReduxProvider store={store}>
      <Simulator />
    </ReduxProvider>
  );
}

const Simulator = () => {
  const userId = useAppSelector(getUserId);

  const pubnub = new PubNub({
    publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
    subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
    secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
    userId: userId || 'unknown-web-user',
    suppressLeaveEvents: true,
    // logVerbosity: true,
  });

  return (
    <PubNubProvider client={pubnub}>
      <div className="app-container">
        <MobileWhatsappSimulator />
      </div>
    </PubNubProvider>
  );
};
