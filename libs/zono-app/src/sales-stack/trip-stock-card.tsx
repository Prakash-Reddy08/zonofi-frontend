import React from 'react';
import { ActionCard } from '../common';
import { SVGS } from '../assets';
import { colors, globalStyles } from '../styles';
import { useNavigation } from '@react-navigation/native';
import { ZONOAPPROUTES } from '../constants';
import { getTripStockList, useAppSelector } from '@zonofi/seller-rtk-store';

export const TripStockCard: React.FC = () => {
  const navigation = useNavigation();
  const tripStockListCount = useAppSelector(getTripStockList)?.length || 0;

  return (
    <ActionCard
      showDivider={true}
      onCardPress={() => {}}
      leftIcon={<SVGS.TripStockIssue />}
      primaryText={'Trip Stock Issue'}
      secondaryText={`${tripStockListCount} Products`}
      secondaryTextStyle={[
        globalStyles.ttHovesRegular12,
        { color: colors['lightTheme'].textPrimaryGrey },
      ]}
      actionButtonText={tripStockListCount ? 'Fill Stock' : 'View Stock'}
      actionButtonVariant={'outlined'}
      onActionPress={() => {
        // @ts-ignore
        navigation.navigate(ZONOAPPROUTES.SALES_STACK, {
          screen:
            ZONOAPPROUTES[
              tripStockListCount
                ? 'PRODUCT_STOCK_LIST_SCREEN'
                : 'PRODUCT_STOCK_SCREEN'
            ],
        });
      }}
      isLoading={false}
    />
  );
};
