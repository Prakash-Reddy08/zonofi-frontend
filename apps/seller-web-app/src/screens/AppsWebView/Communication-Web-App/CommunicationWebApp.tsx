import { store, useAppSelector } from '@zonofi/seller-store';
import { authenticationTokenOperations } from '@zonofi/seller-store';
import React, { Suspense } from 'react';
import { Text, View } from 'react-native';
const CommunicationWebApp = React.lazy(
  () => import('communication-web-app/Module')
);

interface CommunicationWebAppScreen {}

export const CommunicationWebAppScreen: React.FC<
  CommunicationWebAppScreen
> = ({}) => {
  const tokens = useAppSelector(authenticationTokenOperations.getTokens);
  return (
    <Suspense fallback={<Text>...LOADING</Text>}>
      <View style={{ flex: 1, backgroundColor: 'red', height: 600 }}>
        <CommunicationWebApp passedValue={234} tokens={tokens} />
      </View>
    </Suspense>
  );
};
