import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { LedgerEntry } from './ledger-entry';
import { Divider } from 'react-native-paper';
import { getFormattedAmount } from '@zonofi/common';
import { Text } from '../common';

interface InvoiceLedgerDetailsProps {
  legderData: {
    totalValue: number;
    schemeSavings: number;
    grossValue: number;
    netValue: number;
    tax: number;
  };
}

export const InvoiceLedgerDetails: React.FC<InvoiceLedgerDetailsProps> = ({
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
        {Strings.INVD_SUMM}
      </Text>
      <LedgerEntry
        amount={getFormattedAmount(legderData?.totalValue)}
        entry={Strings.TOTAL_INVD_VAL}
      />
      <LedgerEntry
        amount={getFormattedAmount(legderData?.schemeSavings)}
        entry={Strings.SCHEME_SAV}
        credit={true}
      />
      <Divider
        style={[globalStyles.divider, globalStyles.mT8, globalStyles.mB8]}
      />
      <LedgerEntry
        amount={getFormattedAmount(legderData?.grossValue)}
        entry={Strings.GROSS_INVD_VAL}
      />
      <LedgerEntry
        amount={getFormattedAmount(legderData?.tax)}
        entry={Strings.TAX}
      />
      <Divider
        style={[globalStyles.divider, globalStyles.mT8, globalStyles.mB8]}
      />
      <LedgerEntry
        amount={getFormattedAmount(legderData?.netValue)}
        entry={Strings.NET_INVD_VAL}
      />
      <Divider
        style={[globalStyles.divider, globalStyles.mT8, globalStyles.mB8]}
      />
    </View>
  );
};
