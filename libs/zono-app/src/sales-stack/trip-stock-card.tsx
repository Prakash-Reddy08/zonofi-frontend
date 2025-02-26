import React from 'react';
import { ActionCard } from '../common';
import { SVGS } from '../assets';
import { colors, globalStyles } from '../styles';
import { useNavigation } from '@react-navigation/native';
import { Strings, ZONOAPPROUTES } from '../constants';
import {
  getCurrentTrip,
  getTripStockList,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';

interface Props {
  showClockinModal: (text?: string) => void;
}

export const TripStockCard: React.FC<Props> = ({ showClockinModal }) => {
  const navigation = useNavigation();
  const isCurrentTripPresent = !!useAppSelector(getCurrentTrip)?.tripId || '';
  const tripStockListCount = useAppSelector(getTripStockList)?.length || 0;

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
      primaryText={'Trip Stock Issue'}
      secondaryText={`${tripStockListCount} Products`}
      secondaryTextStyle={[
        globalStyles.ttHovesRegular12,
        { color: colors['lightTheme'].textPrimaryGrey },
      ]}
      actionButtonText={tripStockListCount ? 'View Stock' : 'Fill Stock'}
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
