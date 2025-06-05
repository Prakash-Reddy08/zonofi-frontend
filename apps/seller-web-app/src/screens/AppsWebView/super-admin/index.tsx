import React, { Suspense, useContext } from 'react';
import { View } from 'react-native';
import { LoadingSpinner, ThemeContext } from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';
import { loadRemoteComponent } from '../../../utils/load-remote-component';

const RemoteApp = React.lazy(() =>
  loadRemoteComponent({
    remoteName: 'super-admin-web-app',
    remoteEntry: 'https://dn7mvfq2zxejd.cloudfront.net/remoteEntry.js',
    exposedModule: './Module',
  })
);

const SuperAdminWebApp: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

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
        <RemoteApp />
      </Suspense>
    </LinearGradient>
  );
};

export default SuperAdminWebApp;
