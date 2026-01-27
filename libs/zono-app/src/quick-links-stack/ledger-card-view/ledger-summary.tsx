import React from 'react';
import { ScrollView, View } from 'react-native';
import { IconInfoBox } from '../../bottom-navigation-stack';
import { SVGS } from '../../assets';
import { colors, globalStyles } from '../../styles';
import { getCalculatedAmount } from '@zonofi/common';
import { Strings } from '../../locales';
import { formatWithCrDr } from './format-value';

interface LedgerSummaryVM {
  creditLimit: number;
  openingBalance: number;
  closingBalance: number;
}

interface LedgerSummaryProps {
  summaryVM: LedgerSummaryVM | null;
  isLoading: boolean;
}

export const LedgerSummary: React.FC<LedgerSummaryProps> = ({
  summaryVM,
  isLoading,
}) => {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View
        style={[
          isLoading ? globalStyles.pV14 : globalStyles.pV6,
          globalStyles.mR12,
          globalStyles.mL4,
          globalStyles.flexRow,
        ]}
      >
        {/* Credit Limit */}
        <IconInfoBox
          Icon={<SVGS.SpeedoMeter />}
          headerText={Strings.CREDIT_LIMIT}
          subText={getCalculatedAmount(
            summaryVM?.creditLimit?.toString() || '0',
            true
          )}
          subTextColor={colors.lightTheme.textPrimary}
          isLoading={isLoading}
        />

        {/* Opening Balance */}
        <IconInfoBox
          Icon={<SVGS.OpeningBalance />}
          headerText={Strings.OPEN_BALN}
          subText={formatWithCrDr(summaryVM?.openingBalance ?? 0)}
          subTextColor={colors.lightTheme.textPrimary}
          isLoading={isLoading}
        />

        {/* Closing Balance */}
        <IconInfoBox
          Icon={<SVGS.LendMoney />}
          headerText={Strings.CLOSE_BALN}
          subText={formatWithCrDr(summaryVM?.closingBalance ?? 0)}
          subTextColor={colors.lightTheme.textPrimary}
          isLoading={isLoading}
        />
      </View>
    </ScrollView>
  );
};
