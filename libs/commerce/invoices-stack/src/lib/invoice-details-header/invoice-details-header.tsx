import React, { useContext } from 'react';
import { LinearGradientCard, ThemeContext } from '@zonofi/shared';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import InvoiceDownloadAction from '../invoice-download-action/invoice-download-action';
import { useSearchParams } from 'react-router-dom';
import { InvoiceStatusTags } from '@zonofi/seller-design-system';
import EStyleSheet from 'react-native-extended-stylesheet';

/* eslint-disable-next-line */
export interface InvoiceDetailsHeaderProps {
  title?: string;
  goBack: () => void;
  status?: string;
}

export const InvoiceDetailsHeader: React.FC<InvoiceDetailsHeaderProps> = ({
  title,
  goBack,
  status,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [searchParams] = useSearchParams();
  const invoiceId = searchParams.get('id') ?? '';

  return (
    <LinearGradientCard cardStyle={styles.container}>
      <View style={styles.left}>
        <Icon
          type={'entypo'}
          name={'chevron-thin-left'}
          style={{ marginRight: 12 }}
          onPress={() => goBack()}
          size={16}
        />
        <Text
          style={{
            color: theme.text.primary,
            fontSize: 16,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
          onPress={() => goBack()}
        >
          {title}
        </Text>
        {status && (
          <View style={{ marginLeft: 20 }}>
            <InvoiceStatusTags invoiceStatus={status} />
          </View>
        )}
      </View>
      <View style={styles.right}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <InvoiceDownloadAction
            fromDetails={true}
            selectedInvoiceIds={[]}
            docNumber={title}
            downLoadOptions={{
              invoiceIds: [invoiceId],
              downloadType: 'IL',
              downloadFormat: 'text/csv',
              includePayment: true,
              startDate: '',
              endDate: '',
            }}
          />
          <Text
            style={{
              color: theme.enableEdit ? theme.text.primary : '#4481B4',
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 16,
              marginLeft: 0,
            }}
          >
            Download
          </Text>
        </View>
      </View>
    </LinearGradientCard>
  );
};

const styles = EStyleSheet.create({
  container: {
    borderRadius: 4,
    marginTop: 10,
    // marginHorizontal: 10,
    height: 56,
    alignItems: 'center',
    paddingHorizontal: 10,
    flexDirection: 'row',
    maxWidth: '110vw',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 5,
  },
  button: {
    paddingVertical: 9,
    paddingHorizontal: 15,
    marginVertical: 10,
    marginHorizontal: 7,
    borderRadius: 6,
    borderWidth: 1,
    cursor: 'pointer',
  },
  reorderButton: {
    paddingVertical: 9,
    paddingHorizontal: 15,
    marginVertical: 10,
    marginHorizontal: 7,
  },
});
export default InvoiceDetailsHeader;
