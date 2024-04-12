import { Invoice } from '@zonofi/seller-rtk-store';
import React from 'react';
import { View, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import moment from 'moment';
import { getFormattedAmount } from '../helpers';

interface InvoiceInfoCardProps {
  item: Invoice;
}

export const InvoiceInfoCard: React.FC<InvoiceInfoCardProps> = ({ item }) => {
  const invoiceStatus = {
    PD: { color: colors['lightTheme'].cashyGreen, text: Strings.PAID },
    PP: { color: colors['lightTheme'].tangerine, text: Strings.PARTIALLY_PAID },
    P: { color: colors['lightTheme'].tangerine, text: Strings.PENDING },
    UD: { color: colors['lightTheme'].tangerine, text: Strings.UNPAID },
    OD: { color: colors['lightTheme'].cherryRed, text: Strings.OVERDUE },
    C: { color: colors['lightTheme'].cherryRed, text: Strings.CANCELLED },
  };
  return (
    <View
      style={[
        { backgroundColor: colors['lightTheme'].secondary },
        globalStyles.pH12,
        globalStyles.pV15,
        globalStyles.borderRd8,
        globalStyles.mV6,
      ]}
    >
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pV1]}>
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            { color: colors['lightTheme'].textSecondary },
          ]}
        >
          {Strings.INVOICE_ON_X.replace(
            'X',
            moment(item?.invoiceDate).format('DD MMMM YYYY, h:mm A')
          )}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            { color: colors['lightTheme'].textSecondary },
          ]}
        >
          {invoiceStatus[item?.invoiceStatus]?.text}
        </Text>
      </View>
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pV1]}>
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            { color: colors['lightTheme'].primaryTextBlack },
          ]}
        >
          {item?.docNumber}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            { color: invoiceStatus[item?.invoiceStatus]?.color },
          ]}
        >
          {getFormattedAmount(item?.invoiceAmount)}
        </Text>
      </View>
    </View>
  );
};
