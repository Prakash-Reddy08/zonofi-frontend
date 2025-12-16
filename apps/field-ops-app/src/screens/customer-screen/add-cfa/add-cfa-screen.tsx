import React from 'react';
import { ScreenWrapper } from '../../layout';
import { NetworkStatus, useNetworkContext } from '@zonofi/seller-hub';
import { useNavigate } from 'react-router-dom';
import './add-cfa-screen.scss';

export const AddCfaScreen: React.FC = () => {
  const navigate = useNavigate();
  const { networkStatus } = useNetworkContext();

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Add Cfa',
        subtitle: '',
        leftIcon: {
          onPress: () => {
            navigate(-1);
          },
        },
        rightIcons: [
          {
            icon: <NetworkStatus />,
            allowCustomStyle: true,
          },
        ],
      }}
    >
      <></>
    </ScreenWrapper>
  );
};
