import React, { Suspense, useContext } from 'react';
// import { LoadingSpinner, ThemeContext } from '@zonofi/shared';
// import LinearGradient from 'react-native-linear-gradient';
import { loadRemoteComponent } from '../utils/load-remote-component';

const RemoteApp = React.lazy(() =>
  loadRemoteComponent({
    remoteName: 'chat-simulator-app',
  })
);

const ChatSimulatorApp: React.FC = () => {
  // const currentTheme = useContext(ThemeContext);
  // const { theme } = currentTheme;

  return (
    // <LinearGradient
    //   colors={Object.values(theme.linearGradient)}
    //   style={{ flex: 1 }}
    // >
    <Suspense
      fallback={
        <div
          // @ts-ignore
          style={{ height: '100vh' }}
        >
          {/* <LoadingSpinner size={'large'} /> */}
        </div>
      }
    >
      <RemoteApp />
    </Suspense>
    // </LinearGradient>
  );
};

export default ChatSimulatorApp;
