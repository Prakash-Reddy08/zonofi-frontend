import React from 'react';
import { ActionCard } from '../common';
import { SVGS } from '../assets';
import { colors, globalStyles } from '../styles';
import { useNavigation } from '@react-navigation/native';
import { ZONOAPPROUTES } from '../constants';

export const TripStockCard: React.FC = () => {
  const navigation = useNavigation();

  return (
    <ActionCard
      showDivider={true}
      onCardPress={() => {}}
      leftIcon={<SVGS.TripStockIssue />}
      primaryText={'Trip Stock Issue'}
      secondaryText={'6 Products'}
      secondaryTextStyle={[
        globalStyles.ttHovesRegular12,
        { color: colors['lightTheme'].textPrimaryGrey },
      ]}
      actionButtonText={'Fill Stock'}
      actionButtonVariant={'outlined'}
      onActionPress={() => {
        // @ts-ignore
        navigation.navigate(ZONOAPPROUTES.SALES_STACK, {
          screen: ZONOAPPROUTES.PRODUCT_STOCK_SCREEN,
        });
      }}
      isLoading={false}
    />
  );
};
