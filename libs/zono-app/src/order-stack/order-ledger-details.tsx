import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { LedgerEntry } from './ledger-entry';
import { Divider } from 'react-native-paper';
import { getFormattedAmount } from '../helpers';

interface OrderLedgerDetailsProps {
  legderData: {
    totalOrderValue: number;
    schemeSavings: number;
    grossOrderValue: number;
    netOrderValue: number;
    tax: number;
  };
}

export const OrderLedgerDetails: React.FC<OrderLedgerDetailsProps> = ({
  legderData,
}) => {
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
      />
      <LedgerEntry
        amount={getFormattedAmount(legderData.schemeSavings)}
        entry={Strings.SCHEME_SAV}
        credit={true}
      />
      <Divider
        style={[globalStyles.divider, globalStyles.mT8, globalStyles.mB8]}
      />
      <LedgerEntry
        amount={getFormattedAmount(legderData.grossOrderValue)}
        entry={Strings.GROSS_ORD_VAL}
      />
      <LedgerEntry
        amount={getFormattedAmount(legderData.tax)}
        entry={Strings.TAX}
      />
      <Divider
        style={[globalStyles.divider, globalStyles.mT8, globalStyles.mB8]}
      />
      <LedgerEntry
        amount={getFormattedAmount(legderData.netOrderValue)}
        entry={Strings.NET_ORD_VAL}
      />
      <Divider
        style={[globalStyles.divider, globalStyles.mT8, globalStyles.mB8]}
      />
    </View>
  );
};
