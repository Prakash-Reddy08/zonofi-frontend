import React from 'react';

import { StyleSheet } from 'react-native';
import { colors } from '../styles';
import { SVGS } from '../assets';
import { ScrollView } from 'react-native';
import { IconInfoBox } from './icon-info-box';

/* eslint-disable-next-line */
export interface LedgerInfoScrollProps {}

export const LedgerInfoScroll: React.FC<LedgerInfoScrollProps> = ({}) => {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <IconInfoBox
        Icon={<SVGS.SpeedoMeter />}
        headerText="Credit Limit"
        subText="₹1,10,701"
        subTextColor={colors['lightTheme'].textPrimary}
      />
      <IconInfoBox
        Icon={<SVGS.LendMoney />}
        headerText="To Pay"
        subText="₹39,299"
        subTextColor={colors['lightTheme'].cherryRed}
      />
      <IconInfoBox
        Icon={<SVGS.OpeningBalance />}
        headerText="Opening Balance"
        subText="₹39,299"
        subTextColor={colors['lightTheme'].textPrimary}
      />
      <IconInfoBox
        Icon={<SVGS.CreditCash />}
        headerText="Credit Amount"
        subText="₹39,299"
        subTextColor={colors['lightTheme'].tangerine}
      />
      <IconInfoBox
        Icon={<SVGS.DebitCash />}
        headerText="Debit Amount"
        subText="₹39,299"
        subTextColor={colors['lightTheme'].cashyGreen}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({});
