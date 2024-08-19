import React, { Suspense, useContext } from 'react';
import { View } from 'react-native';
import { LoadingSpinner, ThemeContext } from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';
// import RemoteApp from 'commerce-web-app/Module';

const CommerceWebApp: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  // const CommerceWebApp = React.lazy(
  //   async () => await import('commerce-web-app/Module')
  // );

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
        {/* <RemoteApp /> */}
      </Suspense>
    </LinearGradient>
  );
};

export default CommerceWebApp;
