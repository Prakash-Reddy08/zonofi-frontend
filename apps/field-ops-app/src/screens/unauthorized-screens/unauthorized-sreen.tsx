import React from 'react';
import './unauthorized-screen.scss';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  CommonButton,
  SELLER_WEBAPP_ROUTES,
  SVGS,
  Text,
  View,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../layout';

export const UnauthorizedScreen: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isError = location.pathname === SELLER_WEBAPP_ROUTES.ERROR_SCREEN;

  return (
    <ScreenWrapper>
      <View className="unauthorized-container">
        <img src={SVGS.UrlErrorIcon} alt="" />
        <Text className="unauthorized-container-error-text font-semibold">
          {isError ? 'ERROR' : '404 ERROR'}
        </Text>

        <Text className="unauthorized-container-error-text font-regular">
          {isError
            ? 'Link is valid for 24 hours only. To get a fresh link, please message us again on WhatsApp.'
            : `The requested URL\n“${location.pathname}”\n was not found on this server.`}
        </Text>
        <View>
          <CommonButton
            text="Back"
            onPress={() => {
              navigate(-1);
              // navigate(SELLER_WEBAPP_ROUTES.LOGIN);
            }}
            style={{
              width: 100,
              padding: '10px 0',
            }}
          />
        </View>
      </View>
    </ScreenWrapper>
  );
};
