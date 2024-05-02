import React, { Suspense, useContext } from 'react';
import { View } from 'react-native';
import { LoadingSpinner, ThemeContext } from '@zonofi/shared';
import RemoteApp from 'comms-web-app/Module';
import { ZoeyChat } from '@zonofi/communication-zoey-stack';
import { Avatar } from '@zonofi/communication-chats-stack';
import {
  LoginOnBehalfContent,
  LoginOnBehalfModal,
  SupportCustomersList,
} from '@zonofi/support';

// const CommunicationWebApp = React.lazy(() => import('comms-web-app/Module'));

export const CommsWebAppScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View style={{ flex: 1, backgroundColor: theme.communication.containerBg }}>
      <Suspense
        fallback={
          <View
            // @ts-ignore
            style={{ height: '100vh' }}
          >
            <View
              style={{
                borderWidth: 1,
                borderColor: theme?.table?.highlight,
                backgroundColor: theme.table.highlight,
                marginHorizontal: 10,
              }}
            ></View>
            <LoadingSpinner size={'large'} />
          </View>
        }
      >
        <div style={{ display: 'none' }}>
          <ZoeyChat />
          <Avatar id="" size="large" />
          <LoginOnBehalfContent onConfirm={null} selectedUserData={null} />
          <LoginOnBehalfModal />
          <SupportCustomersList columns={null} />
        </div>
        <RemoteApp />
      </Suspense>
    </View>
  );
};

export default CommsWebAppScreen;
