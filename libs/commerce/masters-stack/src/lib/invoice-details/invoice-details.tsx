/* eslint-disable-next-line */
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import React, { useContext, useState } from 'react';
import { Divider } from 'react-native-paper';
import {
  colors,
  DetailsItem,
  currencyFormat,
  ThemeContext,
} from '@zonofi/shared';
import { Invoice, CustomerInviteResponse } from '@zonofi/seller-rtk-store';
import InvoiceDetailsSection from '../invoice-details-section/invoice-details-section';
import moment from 'moment';
import { Z_SVGS } from '@zonofi/seller-design-system';
import Icon from 'react-native-easy-icon';
import { Loaders } from '../invoice-details-drawer/invoice-details-drawer';

export interface InvoiceDetailsProps {
  invoiceDetails: Invoice | undefined;
  paymentData: CustomerInviteResponse | undefined;
  handleDownload: () => void;
  isDownloading?: boolean;
}

export const InvoiceDetails: React.FC<InvoiceDetailsProps> = ({
  invoiceDetails,
  paymentData,
  handleDownload,
  isDownloading,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [extended, setIsExtended] = useState(false);

  function formatDate(dateString: any) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const period = date.getHours() >= 12 ? 'PM' : 'AM';

    return `${day}/${month}/${year}, ${hours}:${minutes} ${period}`;
  }

  const data = [
    {
      heading: 'Invoice Details',
      value: (
        <View style={styles.column}>
          <View style={styles.row}>
            <DetailsItem
              heading={'Invoice Amount'}
              value={invoiceDetails?.invoiceAmount}
            />
            <DetailsItem
              heading={'Received Amount'}
              value={
                currencyFormat.format(Number(invoiceDetails?.paidAmount)) ?? 0
              }
            />
            <DetailsItem
              heading={'Balance Amount'}
              value={currencyFormat.format(
                Number(invoiceDetails?.invoiceAmount) -
                  Number(invoiceDetails?.paidAmount) ?? 0
              )}
            />
          </View>
          <View style={[styles.row, { justifyContent: 'flex-start' }]}>
            <View style={{ width: '37.5%' }}>
              <DetailsItem
                heading={'Invoice Date'}
                value={invoiceDetails?.invoiceDate ? moment(invoiceDetails?.invoiceDate).format(
                  'Do MMM, YYYY' 
                ) : '-'}
              />
            </View>
            <DetailsItem
              heading={'Due Date'}
              value={invoiceDetails?.dueDate ? moment(invoiceDetails?.dueDate).format('Do MMM, YYYY') : '-'}
            />
          </View>
        </View>
      ),
      divider: true,
    },

    {
      heading: '',
      value: (
        <View style={[styles.row, { justifyContent: 'space-between' }]}>
          <View style={[styles.column]}>
            <Text
              style={{
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
                opacity: 0.5,
                marginLeft: 10,
              }}
            >
              From
            </Text>
            <DetailsItem
              heading={paymentData?.seller?.name ?? '-'}
              value={paymentData?.seller?.phone}
            />
          </View>
          <View style={styles.column}>
            <Text
              style={{
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
                opacity: 0.5,
                marginLeft: 10,
              }}
            >
              Billed
            </Text>
            <DetailsItem
              heading={paymentData?.buyer?.name ?? '-'}
              value={paymentData?.buyer?.phone}
            />
          </View>
        </View>
      ),
      divider: true,
    },
    {
      heading: 'Payment History',
      value: (
        <View
          style={[
            styles.border,
            { borderColor: extended ? '#4481B4' : '#E8E8E8', marginTop: 3 },
          ]}
        >
          <View style={[styles.row]}>
            <DetailsItem
              heading={invoiceDetails?.docNumber ?? '-'}
              value={
                invoiceDetails?.invoiceStatus === 'PD'
                  ? invoiceDetails?.payments?.length > 0
                    ? `Paid on ${formatDate(
                        invoiceDetails?.payments[
                          invoiceDetails?.payments?.length - 1
                        ].paymenDate
                      )}`
                    : `Paid on ${formatDate(invoiceDetails?.invoiceDate)}`
                  : ''
              }
            />
            <DetailsItem
              heading={invoiceDetails?.invoiceAmount.toString() ?? '-'}
              value={'-'}
            />
          </View>

          <Divider
            style={{
              backgroundColor: '#DFE0E0',
              height: 1,
              width: '100%',
              marginVertical: 4,
            }}
          />

          {extended && (
            <View style={styles.column}>
              <View style={[styles.row, { justifyContent: 'space-between' }]}>
                <DetailsItem
                  heading={'Customer Name'}
                  value={paymentData?.seller?.name}
                />
                <DetailsItem
                  heading={'Collected By'}
                  value={paymentData?.buyer?.name}
                />
              </View>
              <DetailsItem heading={'Notes'} value={'-'} />
            </View>
          )}
          <View style={[styles.row, { paddingHorizontal: 10 }]}>
            <TouchableOpacity
              onPress={() => setIsExtended(!extended)}
              style={{ flexDirection: 'row', alignItems: 'center' }}
            >
              <Text
                style={{
                  color: theme?.enableEdit ? colors?.manatee.color : '#4481B4',
                  fontSize: 16,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  marginRight: 2,
                }}
              >
                {extended ? 'Hide Details' : 'Show Details'}
              </Text>
              <Icon
                name={extended ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
                type="material"
                color={theme?.enableEdit ? colors?.manatee.color : '#4481B4'}
                size={18}
                style={{ width: 18, height: 14 }}
              />
            </TouchableOpacity>
            <Divider
              style={{
                backgroundColor: '#DFE0E0',
                height: 24,
                width: 1,
                marginVertical: 2,
                marginHorizontal: 6,
              }}
            />
            <TouchableOpacity
              onPress={() => invoiceDetails?.id && invoiceDetails?.docNumber && handleDownload()}
              style={{ flexDirection: 'row', alignItems: 'center' }}
            >
              {isDownloading ? (
                <ActivityIndicator
                  color={theme?.enableEdit ? colors?.manatee.color : '#4481B4'}
                  size={'small'}
                  style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: 4,
                  }}
                />
              ) : (
                <Image
                  resizeMode="contain"
                  source={{ uri: Z_SVGS.DownloadGrey }}
                  style={{
                    width: 16,
                    height: 16,
                    marginRight: 4,
                  }}
                />
              )}
              <Text
                style={{
                  color: theme.enableEdit ? theme.text.primary : '#4481B4',
                  fontSize: 16,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                }}
              >
                Download Transaction
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ),
      divider: false,
    },
  ];
  return (
    <ScrollView style={styles.container}>
      {data.map((item) => (
        <InvoiceDetailsSection
          heading={item.heading}
          value={item.value}
          divider={item.divider}
        />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    height: '85vh',
    paddingTop: '20px',
  },
  margin: { marginVertical: 25 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  column: {
    flexDirection: 'column',
  },
  width: {
    width: '50%',
  },
  buttonText: {
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    paddingHorizontal: '2%',
    paddingTop: '1%',
    paddingBottom: '2%',
  },
  border: {
    borderWidth: 1,
    borderStyle: 'solid',
    borderRadius: 4,
    flexDirection: 'column',
    height: 'auto',
    width: '100%',
  },
  icon: {},
});
export default InvoiceDetails;
