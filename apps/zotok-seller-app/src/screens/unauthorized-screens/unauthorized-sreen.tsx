import React from 'react';
export * from './unauthorized-screen.scss';
import { useLocation } from 'react-router-dom';
import { ScreenWrapper, SVGS, Text, View } from '@zonofi/zotok-app';

export const UnauthorizedScreen: React.FC = () => {
  const location = useLocation();

  return (
    <ScreenWrapper>
      <View className="unauthorized-container">
        <img src={SVGS.UrlErrorIcon} />
        <Text className="unauthorized-container-error-text font-semibold">
          {'404 ERROR'}
        </Text>

        <Text className="unauthorized-container-error-text font-regular">{`The requested URL\n“${location.pathname}”\n was not found on this server.`}</Text>
      </View>
    </ScreenWrapper>
  );
};
