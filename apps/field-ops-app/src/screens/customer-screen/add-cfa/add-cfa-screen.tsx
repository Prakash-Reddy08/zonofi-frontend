import React from 'react';
import { ScreenWrapper } from '../../layout';
import {
  HeaderWithSteps,
  NetworkStatus,
  useNetworkContext,
} from '@zonofi/seller-hub';
import { useNavigate } from 'react-router-dom';
import './add-cfa-screen.scss';
import { getWorkspace, useAppSelector } from '@zonofi/zono-money-store';

export const AddCfaScreen: React.FC = () => {
  const navigate = useNavigate();
  const { networkStatus } = useNetworkContext();
  const workspace = useAppSelector(getWorkspace);

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Add CFA',
        subtitle: workspace?.spaceName || '-',
        leftIcon: {
          onPress: () => navigate(-1),
        },
        rightIcons: [
          {
            icon: <NetworkStatus />,
            allowCustomStyle: true,
          },
        ],
      }}
    >
      <HeaderWithSteps currentStep={2} />
      <div></div>
    </ScreenWrapper>
  );
};
