import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { LedgerEntry } from './ledger-entry';
import { Divider } from 'react-native-paper';
import { getFormattedAmount } from '../helpers';
import React from 'react';

interface OrderLedgerDetailsProps {
  legderData: {
    totalOrderValue: number;
    schemeSavings: number;
    grossOrderValue: number;
    netOrderValue: number;
    tax: number;
  };
  isLoading?: boolean;
}

export const OrderLedgerDetails: React.FC<OrderLedgerDetailsProps> = ({
  legderData,
  isLoading = true,
}) => {
  const [isLoadingS, setIsLoadingS] = React.useState(false);
  React.useEffect(() => {
    setTimeout(() => {
      setIsLoadingS(isLoading);
    }, 800);
  }, [isLoading]);
  return (
    <View>
      <Text
        style={[
          globalStyles.poppinBold12,

          globalStyles.pT10,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {Strings.ORD_SUMM}
      </Text>
      <LedgerEntry
        amount={getFormattedAmount(legderData.totalOrderValue)}
        entry={Strings.TOTAL_ORDER_VAL}
        isLoading={isLoadingS}
      />
      <LedgerEntry
        amount={getFormattedAmount(legderData.schemeSavings)}
        entry={Strings.SCHEME_SAV}
        credit={true}
        isLoading={isLoadingS}
      />
      <Divider
        style={[globalStyles.divider, globalStyles.mT8, globalStyles.mB8]}
      />
      <LedgerEntry
        amount={getFormattedAmount(legderData.grossOrderValue)}
        entry={Strings.GROSS_ORD_VAL}
        isLoading={isLoadingS}
      />
      <LedgerEntry
        amount={getFormattedAmount(legderData.tax)}
        entry={Strings.TAX}
        isLoading={isLoadingS}
      />
      <Divider
        style={[globalStyles.divider, globalStyles.mT8, globalStyles.mB8]}
      />
      <LedgerEntry
        amount={getFormattedAmount(legderData.netOrderValue)}
        entry={Strings.NET_ORD_VAL}
        isLoading={isLoadingS}
      />
      <Divider
        style={[globalStyles.divider, globalStyles.mT8, globalStyles.mB8]}
      />
    </View>
  );
};
