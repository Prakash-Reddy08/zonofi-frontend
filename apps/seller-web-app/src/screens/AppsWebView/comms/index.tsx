import React, { Suspense, useContext, useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { LoadingSpinner, ThemeContext } from '@zonofi/shared';
import { loadRemoteComponent } from '../../../utils/load-remote-component';

const RemoteApp = React.lazy(() =>
  loadRemoteComponent({
    remoteName: 'comms-web-app',
  })
);

export const CommsWebAppScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  // const [RemoteApp, setRemoteApp] = useState<React.ComponentType | null>(null);
  const [error, setError] = useState<boolean>(false);

  // useEffect(() => {
  //   const loadRemoteModule = async () => {
  //     try {
  //       // Try to import the remote module
  //       const module = await import('comms-web-app/Module');
  //       setRemoteApp(() => module.default);
  //     } catch (err) {
  //       console.error('Failed to load comms-web-app:', err);
  //       setError(true);
  //     }
  //   };

  //   loadRemoteModule();
  // }, []);

  const FallbackContent = () => (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {error ? (
        <Text style={{ color: theme.text.primary, textAlign: 'center', padding: 20 }}>
          Communications module is currently unavailable. Please ensure the communications service is running.
        </Text>
      ) : (
        <LoadingSpinner size={'large'} />
      )}
    </View>
  );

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
        {RemoteApp ? <RemoteApp /> : <FallbackContent />}
      </Suspense>
    </View>
  );
};

export default CommsWebAppScreen;
