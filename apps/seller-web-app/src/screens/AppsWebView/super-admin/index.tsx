import React, { Suspense, useContext, useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { LoadingSpinner, ThemeContext } from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';
import { loadRemoteComponent } from '../../../utils/load-remote-component';

const RemoteApp = React.lazy(() =>
  loadRemoteComponent({
    remoteName: 'super-admin-web-app',
  })
);

const SuperAdminWebApp: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  // const [RemoteApp, setRemoteApp] = useState<React.ComponentType | null>(null);
  const [error, setError] = useState<boolean>(false);

  // useEffect(() => {
  //   const loadRemoteModule = async () => {
  //     try {
  //       // Try to import the remote module
  //       const module = await import('super-admin-web-app/Module');
  //       setRemoteApp(() => module.default);
  //     } catch (err) {
  //       console.error('Failed to load super-admin-web-app:', err);
  //       setError(true);
  //     }
  //   };

  //   loadRemoteModule();
  // }, []);

  const FallbackContent = () => (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {error ? (
        <Text style={{ color: theme.text.primary, textAlign: 'center', padding: 20 }}>
          Super Admin module is currently unavailable. Please ensure the super admin service is running.
        </Text>
      ) : (
        <LoadingSpinner size={'large'} />
      )}
    </View>
  );

  return (
    <LinearGradient
      colors={Object.values(theme.linearGradient)}
      style={{ flex: 1 }}
    >
      <Suspense
        fallback={
          <View
            // @ts-ignore
            style={{ height: '100vh' }}
          >
            <LoadingSpinner size={'large'} />
          </View>
        }
      >
        {RemoteApp ? <RemoteApp /> : <FallbackContent />}
      </Suspense>
    </LinearGradient>
  );
};

export default SuperAdminWebApp;
