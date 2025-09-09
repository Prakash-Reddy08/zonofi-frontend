import {
  addWorkspace,
  authenticate,
  dispatch,
  getIsAuthenticated,
  persistor,
  store,
  updateRefreshToken,
  updateToken,
} from '@zonofi/seller-rtk-store';
import { SimplePopup } from './simple-popup';
import { Provider as ReduxProvider } from 'react-redux';
import './fonts.css';
import './widget.scss';
import { useAppSelector, getUserId } from '@zonofi/seller-rtk-store';
import PubNub from 'pubnub';
import { PubNubProvider } from 'pubnub-react';
import { getConfigValue } from '@zonofi/common';
import { MobileWhatsappSimulator } from '@zonofi/simulator';
import React, { useEffect } from 'react';
import { PersistGate } from 'redux-persist/integration/react';
import { WidgetConfig } from '../types/widget';

interface AppWidgetProps {
  config?: WidgetConfig;
}

export default function AppWidget({ config = {} }: AppWidgetProps) {
  return (
    <ReduxProvider store={store}>
      <PersistGate loading={<div>Loading...</div>} persistor={persistor}>
        <Simulator config={config} />
      </PersistGate>
    </ReduxProvider>
  );
}

const Simulator = ({ config }: { config: WidgetConfig }) => {
  const userId = useAppSelector(getUserId);
  const isAuthenticated = useAppSelector(getIsAuthenticated);

  // Use config values or fallback to environment
  const pubnubConfig = config.pubnubConfig || {
    publishKey: getConfigValue('PUBNUB_PUBLISH_KEY'),
    subscribeKey: getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
    secretKey: getConfigValue('PUBNUB_SECRET_KEY'),
  };

  const pubnub = new PubNub({
    publishKey: pubnubConfig.publishKey,
    subscribeKey: pubnubConfig.subscribeKey,
    secretKey: pubnubConfig.secretKey,
    userId: userId || 'unknown-web-user',
    suppressLeaveEvents: true,
  });

  useEffect(() => {
    if (!isAuthenticated && (config.authToken || config.workspaceData)) {
      dispatch(authenticate());

      if (config.authToken) {
        dispatch(updateToken(config.authToken));
      }

      if (config.refreshToken) {
        dispatch(updateRefreshToken(config.refreshToken));
      }

      if (config.workspaceData) {
        // Create a workspace object - use type assertion to handle complex type requirements
        const workspaceForStore = {
          id: config.workspaceData.id,
          spaceName: config.workspaceData.spaceName,
          location: [],
          userId: config.workspaceData.userId,
          createdDate: new Date().toISOString(),
          updatedDate: new Date().toISOString(),
          updatedBy: config.workspaceData.userId,
          profilePic: config.workspaceData.profilePic || '',
          timeZone: config.workspaceData.timeZone || 'UTC',
          defaultCurrencyCode:
            config.workspaceData.defaultCurrencyCode || 'USD',
          isoLanguageCode: config.workspaceData.isoLanguageCode || 'en',
          isoCountryCode: config.workspaceData.isoCountryCode || 'US',
          role: config.workspaceData.role || 'user',
          isBuyer: config.workspaceData.isBuyer ?? null,
          isSeller: config.workspaceData.isSeller ?? true,
          code: config.workspaceData.code || '',
          workspaceMembers: [],
          client: [],
          principal: [],
          isSelfService: true,
          isSellerTeamOwner: true,
          ...config.workspaceData, // Override with any additional provided data
        } as const;

        // Use type assertion for dispatch
        dispatch(addWorkspace([workspaceForStore] as never));
      }
    }
  }, [isAuthenticated, config]);

  const [anchor, setAnchor] = React.useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchor(anchor ? null : event.currentTarget);
  };

  const defaultButtonStyle: React.CSSProperties = {
    position: 'fixed',
    bottom: 20,
    right: 30,
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '50px',
    padding: '12px 24px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(0, 123, 255, 0.3)',
    transition: 'all 0.3s ease',
    zIndex: 1000,
    pointerEvents: 'auto',
    ...config.buttonStyle,
  };

  return (
    <PubNubProvider client={pubnub}>
      <div className="zonofi-widget-container">
        <button
          onClick={handleClick}
          ref={setAnchor}
          aria-describedby="zonofi-chat-popup"
          style={defaultButtonStyle}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.boxShadow =
              '0 6px 16px rgba(0, 123, 255, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow =
              '0 4px 12px rgba(0, 123, 255, 0.3)';
          }}
        >
          {config.buttonText || '💬 Chat'}
        </button>
        <SimplePopup
          open={Boolean(anchor)}
          anchor={anchor}
          placement={config.popupPlacement || 'top-end'}
          offset={4}
          style={{ zIndex: 10000, pointerEvents: 'auto' }}
        >
          <div
            className="zonofi-chat-popup"
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
              overflow: 'hidden',
              maxWidth: '400px',
              maxHeight: '600px',
            }}
          >
            <MobileWhatsappSimulator />
          </div>
        </SimplePopup>
      </div>
    </PubNubProvider>
  );
};
