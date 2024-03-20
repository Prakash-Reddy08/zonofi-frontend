import React from 'react';
import { Text, View } from 'react-native';
import { SVGS } from './../assets';
import { NofiticationBell } from './notification-bell';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { globalStyles, fonts, colors } from '../styles';

interface Props {
  navigateToFeeds?: () => void;
  isShowNotification?: boolean;
  headerText?: string;
  headerSubText?: string;
}

export const ZonoDistributorHomeScreenHeader: React.FC<Props> = ({
  navigateToFeeds,
  isShowNotification = false,
  headerText = 'Ankit Kumar',
  headerSubText = 'Agri Tech Pvt Ltd.',
}) => {
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);

  return (
    <View
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pH16,
        globalStyles.pV20,
        {
          backgroundColor: colors['lightTheme'].white,
        },
      ]}
    >
      <View style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}>
        <SVGS.MenuDrawerIcon />
        <View>
          <Text
            style={[
              {
                ...fonts.ttHovesDemiBold,
                fontSize: 20,
                color: colors['lightTheme'].textPrimary,
              },
            ]}
          >
            {headerText}
          </Text>
          <Text
            style={[
              {
                ...fonts.ttHovesRegular,
                fontSize: 12,
                color: colors['lightTheme'].grey,
                letterSpacing: -0.12,
              },
            ]}
          >
            {headerSubText}
          </Text>
        </View>
      </View>
      {isShowNotification && (
        <NofiticationBell
          onPress={() => navigateToFeeds?.()}
          selectedPrincipalAccount={selectedPrincipalAccount}
        />
      )}
    </View>
  );
};
