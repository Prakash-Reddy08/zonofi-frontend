import React, { Suspense, useContext } from 'react';
import { View } from 'react-native';
import { LoadingSpinner, ThemeContext } from '@zonofi/shared';

const CommunicationWebApp = React.lazy(
  () => import('communication-web-app/Module')
);

export const CommunicationWebAppScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View style={{ flex: 1, backgroundColor: theme.communication.containerBg }}>
      <Suspense
        fallback={
          <View style={{ height: '100vh' }}>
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
        <CommunicationWebApp />
      </Suspense>
    </View>
  );
};

export default CommunicationWebAppScreen;
