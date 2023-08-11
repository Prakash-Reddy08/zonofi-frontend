import React from 'react';

import { StyleSheet } from 'react-native';
import { colors } from '../styles';
import { SVGS } from '../assets';
import { ScrollView } from 'react-native';
import { IconInfoBox } from './icon-info-box';
import { Strings } from '../constants';

/* eslint-disable-next-line */
export interface LedgerInfoScrollProps {}

export const LedgerInfoScroll: React.FC<LedgerInfoScrollProps> = ({}) => {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <IconInfoBox
        Icon={<SVGS.SpeedoMeter />}
        headerText={Strings.CREDIT_LIMIT}
        subText="₹1,10,701"
        subTextColor={colors['lightTheme'].textPrimary}
      />
      <IconInfoBox
        Icon={<SVGS.LendMoney />}
        headerText={Strings.TO_PAY}
        subText="₹39,299"
        subTextColor={colors['lightTheme'].cherryRed}
      />
      <IconInfoBox
        Icon={<SVGS.OpeningBalance />}
        headerText={Strings.OPEN_BALN}
        subText="₹39,299"
        subTextColor={colors['lightTheme'].textPrimary}
      />
      <IconInfoBox
        Icon={<SVGS.CreditCash />}
        headerText={Strings.CREDIT_AMT}
        subText="₹39,299"
        subTextColor={colors['lightTheme'].tangerine}
      />
      <IconInfoBox
        Icon={<SVGS.DebitCash />}
        headerText={Strings.DEBIT_AMT}
        subText="₹39,299"
        subTextColor={colors['lightTheme'].cashyGreen}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({});
