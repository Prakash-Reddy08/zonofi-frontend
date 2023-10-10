import React from 'react';
import { ScrollView } from 'react-native';
import { IconInfoBox } from '../bottom-navigation-stack';
import { SVGS } from '../assets';
import { Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import { getFormattedAmount } from '../helpers';

interface LedgerSummaryProps {
  creditAmount: number;
  debitAmount: number;
  closingBalance: number;
  isLoading: boolean;
}

export const LedgerSummary: React.FC<LedgerSummaryProps> = ({
  closingBalance,
  creditAmount,
  debitAmount,
  isLoading,
}) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={[globalStyles.mR12]}
    >
      <IconInfoBox
        Icon={<SVGS.LendMoney />}
        headerText={
          creditAmount > debitAmount ? Strings.TO_PAY : Strings.TO_RECEIVE
        }
        subText={getFormattedAmount(closingBalance)}
        subTextColor={colors['lightTheme'].cherryRed}
        isLoading={isLoading}
      />
      <IconInfoBox
        Icon={<SVGS.TotalCredit />}
        headerText={Strings.TOTAL_CREDIT}
        subText={getFormattedAmount(creditAmount)}
        subTextColor={colors['lightTheme'].textPrimary}
        isLoading={isLoading}
      />
      <IconInfoBox
        Icon={<SVGS.DebitCash />}
        headerText={Strings.TOTAL_DEBIT}
        subText={getFormattedAmount(debitAmount)}
        subTextColor={colors['lightTheme'].cashyGreen}
        isLoading={isLoading}
      />
    </ScrollView>
  );
};
