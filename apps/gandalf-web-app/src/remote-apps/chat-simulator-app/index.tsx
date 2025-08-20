import React, { Suspense } from 'react';
// import { LoadingSpinner, ThemeContext } from '@zonofi/shared';
// import LinearGradient from 'react-native-linear-gradient';

// @ts-expect-error - Module federation remote import
const RemoteApp = React.lazy(() => import('chat-simulator-app/Module'));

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
        <div style={{ height: '100vh' }}>
          {/* <LoadingSpinner size={'large'} /> */}
          <div>Loading Chat Simulator...</div>
        </div>
      }
    >
      <RemoteApp />
    </Suspense>
    // </LinearGradient>
  );
};

export default ChatSimulatorApp;
