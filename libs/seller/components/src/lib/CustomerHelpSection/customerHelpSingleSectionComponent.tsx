import React from 'react';
import { Pressable, Text, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { CustomerHelp } from './Model';
import InvoiceHelpSectionButton from '../InvoiceHelpSection/InvoiceHelpSectionButton';
import { SVGS } from '../Assets';
import {
  envConfig,
  DocumentDownloader,
  DocumentPickerWeb as DocumentPicker,
} from '@zonofi/seller-helpers';
import { useNavigation } from '@react-navigation/native';
import { AlertMessage } from '../AlertMessage';

// removed seller store

// import { paymentInvoiceOperations } from '@zonofi/seller-store';
import { connect } from 'react-redux';

interface CustomerHelpSingleSectionContentProps {
  data: CustomerHelp;
  isSummaryPage?: boolean;
  setTabIndex?: any;
  tabIndex?: number;
  isMiddleOne?: boolean;
  uploadInvoices: any;
  uploadCustomers: any;
}

const CustomerHelpSingleSectionContent = (
  props: CustomerHelpSingleSectionContentProps
) => {
  const { data, isMiddleOne } = props;
  const theme = useTheme() as any;
  const { fonts, colors } = theme;
  const navigation = useNavigation();

  const downloadFile = (data) => {
    const publicLink = envConfig.getConfigValue('S3_BUCKET_PUBLIC');
    DocumentDownloader.downloadFile(
      `${publicLink}${'assets/templates/customerUpload.csv'}`,
      'SampleCustomerUploadFile.csv'
    );
  };

  const handlePaymentInvoiceUpload = async () => {
    const fileUploadResult = await pickCustomersDocuments();

    if (fileUploadResult.type !== 'fail') {
      // await props.uploadCustomers(
      //   {
      //     files: fileUploadResult.output,
      //     onSuccess: onSuccess,
      //   },
      //   'Customer'
      // );
    } else {
      AlertMessage('Customer Upload Issue', 'Please upload csv file only');
    }
  };

  const onSuccess = () => {
    AlertMessage('Customer Upload', 'Upload Started', true);
  };

  const pickCustomersDocuments = async () => {
    let result = await DocumentPicker.getCSVDocumentAsync({
      type: 'text/csv',
      multiple: false,
      mapper: [],
    });
    return result;
  };

  const onPressButton = (type) => {
    handlePaymentInvoiceUpload();
  };

  return (
    <View style={[styles.marginTwenty, { marginTop: '5%' }]}>
      <View>
        <View
          style={{
            flexDirection: 'row',
          }}
        >
          <Text style={styles.numberStyle}>2</Text>
          <Text style={[styles.descriptioHeaderMiddle]}>{data.header}</Text>
        </View>
        <Text
          style={[
            fonts.regular,
            styles.descriptionOne,
            { color: 'white', marginTop: '1%' },
          ]}
        >
          Upload your CSV file which contains all the required data of your
          customers.
        </Text>
        <Text
          style={[fonts.regular, styles.descriptionOne, { color: 'white' }]}
        >
          To upload please click the below link
        </Text>
      </View>
      <View style={{ flex: 1, flexDirection: 'row', marginTop: 14 }}>
        {<img src={SVGS.InvoiceDoc} height={RFPercentage(2.9)} />}
        <View
          style={[
            {
              flex: 1,
              flexDirection: 'column',
              marginLeft: 10,
            },
          ]}
        >
          <Text
            style={[
              fonts.regular,
              styles.descriptionOne,
              {
                color: colors.white,
                marginTop: 3,
              },
            ]}
          >
            Editable CSV file
          </Text>
          <Pressable onPress={() => downloadFile(data)}>
            <Text
              style={[
                fonts.regular,
                styles.uploadButtonText,
                { color: colors.blue },
              ]}
              onPress={() => downloadFile(data)}
            >
              Download
            </Text>
          </Pressable>
        </View>
      </View>
      <View style={styles.uploadInvoiceButton}>
        {
          <InvoiceHelpSectionButton
            label={'Upload Customer'}
            onPress={onPressButton}
            isHeaderAvailable={data.downloadLinkLabel?.length > 0}
            isMiddleOne={isMiddleOne}
          />
        }
      </View>

      <Text style={(fonts.regular, [styles.tabText])}>
        Before uploading the CSV file,Please fill all the mandatory fields
        listed in the given CSV file.
      </Text>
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
  tabText: {
    color: 'white',
    marginTop: 20,
    fontSize: RFPercentage(1.2),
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
  descriptionOne: {
    flexWrap: 'wrap',
    fontSize: RFPercentage(1),
    color: 'white',
  },
  uploadButtonText: {
    flexWrap: 'wrap',
    fontSize: RFPercentage(1),
    color: 'white',
    textDecorationLine: 'underline',
    marginTop: 4,
  },
  customerHeaderView: {
    marginLeft: 20,
    marginTop: 25,
    fontWeight: 900,
  },
  numberStyle: {
    fontSize: RFPercentage(3.8),
    fontWeight: '600',
    color: '#ffffff',
    textAlign: 'left',
    opacity: 0.1,
    marginTop: '-1.2%',
  },
  descriptioHeaderMiddle: {
    fontSize: RFPercentage(2.3),
    color: 'white',
    flexWrap: 'wrap',
  },
  uploadInvoiceButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: '100%',
    width: '60%',
    marginTop: '1%',
  },
});

const mapDispatchToProps = {
  // uploadInvoices: paymentInvoiceOperations.uploadCSVFile,
  // uploadCustomers: paymentInvoiceOperations.uploadCSVFile,
};

export default connect(
  null,
  mapDispatchToProps
)(CustomerHelpSingleSectionContent);
