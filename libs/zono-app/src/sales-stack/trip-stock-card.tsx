import React from 'react';
import { ActionCard } from '../common';
import { SVGS } from '../assets';
import { colors, globalStyles } from '../styles';
import { useNavigation } from '@react-navigation/native';
import { ZONOAPPROUTES } from '../constants';
import { getCurrentTrip, useAppSelector } from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { Strings } from '../locales';

interface Props {
  showClockinModal: (text?: string) => void;
}

export const TripStockCard: React.FC<Props> = ({ showClockinModal }) => {
  const navigation = useNavigation();
  const trip = useAppSelector(getCurrentTrip);
  const isCurrentTripPresent = !!trip.tripId;
  const tripStockListCount = trip.stock.length;

  return (
    <ActionCard
      showDivider={true}
      onCardPress={() => {}}
      leftIcon={<SVGS.TripStockIssue />}
      rightIcon={
        Boolean(tripStockListCount) && (
          <Icon
            name={'right'}
            type="antdesign"
            color={colors['lightTheme'].lynxBlue}
            style={[globalStyles.mT2, globalStyles.ttHovesBold14]}
          />
        )
      }
      primaryText={Strings.TRIP_STOCK_ISSUE}
      secondaryText={`${tripStockListCount} Products`}
      secondaryTextStyle={[
        globalStyles.ttHovesRegular12,
        { color: colors['lightTheme'].textPrimaryGrey },
      ]}
      actionButtonText={
        tripStockListCount ? Strings.VIEW_STOCK : Strings.FILL_STOCK
      }
      actionButtonVariant={tripStockListCount ? 'inlined' : 'outlined'}
      onActionPress={() => {
        if (isCurrentTripPresent) {
          // @ts-ignore
          navigation.navigate(ZONOAPPROUTES.SALES_STACK, {
            screen:
              ZONOAPPROUTES[
                tripStockListCount
                  ? 'PRODUCT_STOCK_LIST_SCREEN'
                  : 'PRODUCT_STOCK_SCREEN'
              ],
          });
        } else {
          showClockinModal(Strings.CLOCKIN_HEADING_TEXT_TO_FILL_STOCK);
        }
      }}
      isLoading={false}
    />
  );
};
