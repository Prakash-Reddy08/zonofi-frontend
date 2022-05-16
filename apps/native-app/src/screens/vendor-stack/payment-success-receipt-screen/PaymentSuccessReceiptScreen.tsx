import React from 'react';
import {
  Button,
  ButtonVariants,
  colors,
  fontConfig,
  LinearBackgroundWrapper,
  LoadingComponent,
  SVGS,
} from '@zonofi/design-system';
import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { widthPercentageToDP } from 'react-native-responsive-screen';
import ReactNativeBlobUtil from 'react-native-blob-util';
import FileViewer from 'react-native-file-viewer';
import Share from 'react-native-share';
import {
  useGetPaymentTransactionDetailsByIdQuery,
  useLazyGetPaymentTransactionDetailsByIdQuery,
} from '@zonofi/store';
import { PaymentReceipt } from '@zonofi/vendor-stack';

export const PaymentSuccessReceiptScreen: React.FC<
  VendorStackNavProps<'PaymentSuccessReceiptScreen'>
> = () => {
  const [filePath, setFilePath] = React.useState('');
  const [getTransactionData, response] =
    useLazyGetPaymentTransactionDetailsByIdQuery();

  React.useEffect(() => {
    getTransactionData('68d795b0-6ec9-44b7-8be9-babb61e6b675');
  }, []);

  React.useEffect(() => {
    console.log(response)
  },[response])

  const checkResponseRecieved = (response) => {

  }

  const downloadReciept = () => {
    ReactNativeBlobUtil.config({
      fileCache: true,
      appendExt: 'pdf',
    })
      .fetch(
        'GET',
        'https://stage.zonocloud.zonoapp.com/invoiceservice/payments/download-receipt?paymentId=03121b73-567e-4eae-ad68-948c140e7bb1',
        {
          Accept: 'application/pdf',
          'Content-Type': 'application/pdf',
          Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiZjNhMjE0NTktMWEwOC00MWI0LWJmZGEtZjMwNGU5NWM3YjE0In0sImlhdCI6MTY0MTM3MjkzMn0.-57poGBEHVziJUSybaE45XzeGPpzj5-h4N1cs8GHrmc`,
        }
      )
      .then((res) => {
        // the temp file path with file extension `png`
        // console.log('The file saved to ', res.path())
        setFilePath('file://' + res.path());
        FileViewer.open('file://' + res.path())
          .then(() => {
            console.log('ON SUCESS');
          })
          .catch(() => {
            console.log('ON faile');
          });
        // Beware that when using a file path as Image source on Android,
        // you must prepend "file://"" before the file path
        // imageView = <Image source={{ uri : Platform.OS === 'android' ? 'file://' + res.path() : '' + res.path() }}/>
      })
      .catch((err) => console.log(err));
  };

  const shareFile = () => {
    Share.open({
      url: filePath,
      title: 'Pdf',
      filename: 'Reciept',
    });
  };
  return (
    <LinearBackgroundWrapper
      style={{ alignItems: 'center', flex: 1, justifyContent: 'space-between' }}
    >
      
        <PaymentReceipt 
        amountPaid='20'
        receiverPaymentDetails='suresh@onif'
        recieverName='Suresh Verma'
        transactionId='92r2e920392039293'
        />
    

      <Button
        variant={ButtonVariants.gradient_filled_action}
        gradientColors={[
          colors.teritiaryButtonBackgroundColor.firstcolor,
          colors.teritiaryButtonBackgroundColor.secondcolor,
        ]}
        text="Download Receipt"
        onPress={downloadReciept}
        style={{
          width: widthPercentageToDP(90),
          paddingHorizontal: 0,
          marginBottom: 30,
        }}
      />
      {/* <Button
        variant={ButtonVariants.gradient_filled_action}
        gradientColors={[
          colors.teritiaryButtonBackgroundColor.firstcolor,
          colors.teritiaryButtonBackgroundColor.secondcolor,
        ]}
        text="Share"
        onPress={shareFile}
        style={{
          width: widthPercentageToDP(90),
          paddingHorizontal: 0,
          marginBottom: 30,
        }}
      /> */}
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  regularText: {
    ...fontConfig.default.circularStdRegular,
    color: colors.zonoWhite.color,
    fontSize: 16,
  },
  green: { color: colors.zonoGreen.color },
  center: { alignItems: 'center' },
  row: { flexDirection: 'row' },
  fontSize13: { fontSize: 13 },
  fontSize14: { fontSize: 14 },
  fontSize45: { fontSize: 45 },
});
