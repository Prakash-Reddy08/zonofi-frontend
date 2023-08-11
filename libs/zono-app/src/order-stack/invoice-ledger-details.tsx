import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { LedgerEntry } from './ledger-entry';
import { Divider } from 'react-native-paper';

interface InvoiceLedgerDetailsProps {}
export const InvoiceLedgerDetails: React.FC<InvoiceLedgerDetailsProps> = () => {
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
        amount={Strings.RUPEE_X.replace('X', '4,44,500')}
        entry={Strings.TOTAL_INVD_VAL}
      />
      <LedgerEntry
        amount={Strings.RUPEE_X.replace('X', '10,000')}
        entry={Strings.SCHEME_SAV}
        credit={true}
      />
      <Divider
        style={[globalStyles.divider, globalStyles.mT8, globalStyles.mB8]}
      />
      <LedgerEntry
        amount={Strings.RUPEE_X.replace('X', '4,34,500')}
        entry={Strings.GROSS_INVD_VAL}
      />
      <LedgerEntry
        amount={Strings.RUPEE_X.replace('X', '34,500')}
        entry={Strings.TAX}
      />
      <Divider
        style={[globalStyles.divider, globalStyles.mT8, globalStyles.mB8]}
      />
      <LedgerEntry
        amount={Strings.RUPEE_X.replace('X', '4,34,500')}
        entry={Strings.NET_INVD_VAL}
      />
      <Divider
        style={[globalStyles.divider, globalStyles.mT8, globalStyles.mB8]}
      />
    </View>
  );
};
