import { HomeStackNavProps } from '../../../navigation';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { GradientView } from '@zonofi/seller-design-system';
import { LedgerPartyList } from '@zonofi/seller-home-stack';

export const LedgerScreen: React.FC<HomeStackNavProps<'LedgerScreen'>> = ({
  navigation,
}) => {
  const navigateToDetailsScreen = (id: string) => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.LEDGER_DETAILS_SCREEN, {
      partyWorkspaceId: id,
    });
  };

  return (
    <GradientView>
      <LedgerPartyList navigateToDetails={navigateToDetailsScreen} />
    </GradientView>
  );
};
