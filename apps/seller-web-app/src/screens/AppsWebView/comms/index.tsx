import React, { Suspense, useContext } from 'react';
import { View } from 'react-native';
import { LoadingSpinner, ThemeContext } from '@zonofi/shared';
import { loadRemote } from '@module-federation/enhanced/runtime';

const RemoteApp = React.lazy(() => loadRemote('comms/Module') as any);

const CommsWebAppScreen: React.FC = () => {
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
        <RemoteApp />
      </Suspense>
    </View>
  );
};

export default CommsWebAppScreen;
