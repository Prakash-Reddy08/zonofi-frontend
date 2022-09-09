import React from 'react';
import { Pressable, Text, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
//Todo
import { RFPercentage } from 'react-native-responsive-fontsize';
import { InvoiceHelp } from './Model';
import InvoiceHelpSectionButton from './InvoiceHelpSectionButton';
import InvoiceDoc from '../../Assets/invoice_doc.svg';
import {
  envConfig,
  DocumentDownloader,
  DocumentPickerWeb as DocumentPicker,
} from '@zonofi/seller-helpers';
import { useNavigation } from '@react-navigation/native';
import { AlertMessage } from '../AlertMessage';
import { paymentInvoiceOperations } from '@zonofi/seller-store';
import { connect } from 'react-redux';
import TallyLogo from '../../Assets/tallyLogo.png';

interface InvoiceHelpSingleSectionContentProps {
  data: InvoiceHelp;
  isSummaryPage?: boolean;
  setTabIndex?: any;
  tabIndex?: number;
  isMiddleOne?: boolean;
  uploadInvoices: any;
}

const InvoiceHelpSingleSectionContent = (
  props: InvoiceHelpSingleSectionContentProps
) => {
  const { data, isMiddleOne } = props;
  const theme = useTheme() as any;
  const { fonts, colors } = theme;
  const navigation = useNavigation();

  const downloadFile = () => {
    if (data.downloadLinkLabel === 'Share payment link') {
      navigation.reset({
        //@ts-ignore
        routes: [{ name: 'payments' }],
      });
      //@ts-ignore
      navigation.navigate('payments', { screen: 'invoices' });
    } else if (data.downloadLinkLabel === 'View payment receipts') {
      navigation.reset({
        //@ts-ignore
        routes: [{ name: 'payments' }],
      });
      //@ts-ignore
      navigation.navigate('payments', { screen: 'transactions' });
    } else {
      const publicLink = envConfig.getConfigValue('S3_BUCKET_PUBLIC');
      DocumentDownloader.downloadFile(
        `${publicLink}${data.downloadLink}`,
        data.downloadFileName
      );
    }
  };

  const handlePaymentInvoiceUpload = async () => {
    const fileUploadResult = await pickPaymentInvoiceDocuments();
    const notAllowedStatuses = ['PRPD', 'PAID'];
    if (fileUploadResult.type !== 'fail') {
      if (
        fileUploadResult.output.some((file: { data: any[] }) =>
          file.data.some((d) => notAllowedStatuses.includes(d.invoiceStatus))
        )
      ) {
        AlertMessage(
          'Invoice Upload Issue',
          'Please upload invoices which are not paid yet'
        );
      } else {
        await props.uploadInvoices(
          {
            files: fileUploadResult.output,
            onSuccess: AlertMessage('Invoice Upload', 'Upload Started', true),
          },
          'Invoice'
        );
      }
    } else {
      AlertMessage('Invoice Upload Issue', 'Please upload csv file only');
    }
  };
  const UploadInvoiceKeyMapper = [
    {
      key: 'Mobile Number',
      value: 'phoneNumber',
    },
    {
      key: 'Customer Name',
      value: 'customerName',
    },
    {
      key: 'Invoice Number',
      value: 'refInvoiceNumber',
    },
    {
      key: 'Due Date of Payment',
      value: 'dueDate',
    },
    {
      key: 'Invoice Amount',
      value: 'invoiceAmount',
    },
    {
      key: 'Invoice_Date',
      value: 'invoiceDate',
    },
    {
      key: 'Invoice_Status',
      value: 'invoiceStatus',
    },
  ];

  const pickPaymentInvoiceDocuments = async () => {
    let result = await DocumentPicker.getCSVDocumentAsync({
      type: 'text/csv',
      multiple: false,
      convertHeaderToCamelCase: true,
      mapper: UploadInvoiceKeyMapper,
    });
    return result;
  };

  const onPressButton = (type) => {
    switch (type) {
      case 'Upload Customer':
        //@ts-ignore
        navigation.navigate('invites');
        break;
      case 'View Invoice':
        //@ts-ignore
        navigation.navigate('payments', { screen: 'invoices' });
        break;
      case 'Upload Invoice':
        handlePaymentInvoiceUpload();
        break;
    }
  };

  return (
    <View
      style={[
        isMiddleOne ? styles.marginTwentyForTwoButton : styles.marginTwenty,
      ]}
    >
      <Text
        style={[fonts.bold, styles.whiteColor, { fontSize: RFPercentage(1.4) }]}
      >
        {data.header}
      </Text>
      <Text
        style={[
          fonts.regular,
          { fontSize: RFPercentage(1) },
          styles.whiteColor,
          { marginTop: 10 },
        ]}
      >
        {data.description}{' '}
      </Text>
      {(data.downloadLinkLabel ||
        data.buttonLabelOne === 'Integrate Tally') && (
        <View style={{ flex: 1, flexDirection: 'row', marginTop: 15 }}>
          {data.buttonLabelOne && (
            <img
              src={
                data.buttonLabelOne === 'Integrate Tally'
                  ? TallyLogo
                  : InvoiceDoc
              }
              height={RFPercentage(2.9)}
            />
          )}
          <View
            style={{
              flex: 1,
              flexDirection: 'column',
              marginLeft: data.buttonLabelOne ? 20 : '',
            }}
          >
            <Text
              style={{
                color: colors.white,
              }}
            >
              {data.actionHeader}
            </Text>
            <Pressable onPress={downloadFile}>
              <Text
                style={{
                  color: colors.blue,
                  textDecorationLine: 'underline',
                  marginTop: data.buttonLabelOne && 10,
                }}
                onPress={downloadFile}
              >
                {data.downloadLinkLabel}
              </Text>
            </Pressable>
          </View>
        </View>
      )}
      <View
        style={{
          flex: 1,
          flexDirection: 'row',
          justifyContent:
            isMiddleOne && data.buttonLabelTwo ? 'space-between' : 'flex-start',
          height: !data.buttonLabelTwo ? (isMiddleOne ? '50%' : '90%') : '100%',
          marginTop: !data.buttonLabelTwo && isMiddleOne ? 0 : 15,
        }}
      >
        {data.buttonLabelOne && (
          <InvoiceHelpSectionButton
            label={data.buttonLabelOne}
            onPress={onPressButton}
            isHeaderAvailable={data.downloadLinkLabel?.length > 0}
            isButtonTwoAvailable={data.buttonLabelTwo?.length > 0}
            isMiddleOne={isMiddleOne}
          />
        )}
        {data.buttonLabelTwo && (
          <InvoiceHelpSectionButton
            label={data.buttonLabelTwo}
            onPress={onPressButton}
            isHeaderAvailable={data.downloadLinkLabel?.length > 0}
            isMiddleOne={isMiddleOne}
          />
        )}
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  flexOne: {
    flex: 1,
  },
  flexDirectionRow: {
    flexDirection: 'row',
  },
  animatedMainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25,
    marginBottom: 0,
  },
  tab: {
    color: '#FFFFFF',
    textTransform: 'capitalize',
    paddingBottom: 6,
  },
  selectedTab: {
    color: '#FFFFFF',
    textTransform: 'capitalize',
    paddingBottom: 6,
  },
  selectedTabHighlighter: {
    height: 3,
    backgroundColor: '#50C9FF',
    borderRadius: 3,
  },
  dividerLine: {
    marginLeft: '8rem',
    height: '1rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  tabView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: '15rem',
  },
  paddingLeftTwenty: {
    paddingLeft: 20,
  },
  marginLeftTwenty: {
    marginLeft: 20,
  },
  marginTwenty: {
    marginLeft: 20,
    marginTop: 25,
  },
  marginTwentyForTwoButton: {
    marginTop: 20,
  },
  whiteColor: {
    color: '#FFFFFF',
  },
  action: {
    color: '#FFFFFF',
    marginLeft: 20,
  },
});

const mapDispatchToProps = {
  uploadInvoices: paymentInvoiceOperations.uploadCSVFile,
};

export default connect(
  null,
  mapDispatchToProps
)(InvoiceHelpSingleSectionContent);
