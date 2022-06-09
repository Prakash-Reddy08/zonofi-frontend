import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { PermissionsAndroid, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { Header, LinearBackgroundWrapper, SVGS } from '@zonofi/design-system';
import { Receipt } from '@zonofi/vendor-stack';
import { getConfigValue } from '@zonofi/helpers';
import { getToken, store } from '@zonofi/store';
import ReactNativeBlobUtil from 'react-native-blob-util';
import Share from 'react-native-share';

export const DownloadReceiptScreen: React.FC<
  VendorStackNavProps<'DownloadReceiptScreen'>
> = ({ navigation, route }) => {

  React.useEffect(() => {
    navigation.setOptions({
      header:({navigation}) => (<Header
      navigation={navigation}
    headerRight={
        <TouchableOpacity
          onPress={() => {
            donwloadRecieptOnNative(
              '1fc4e22c-f126-49ca-94ad-3dd3ee05cc1e'
            );
          }}
        >
          <SVGS.Share />
        </TouchableOpacity>
      }
    />)
    })
  }, [])

  const donwloadRecieptOnNative = (paymentId: string) => {
    let dirs = ReactNativeBlobUtil.fs.dirs;
    const requestPermission = async () => {
      if (Platform.OS === 'android') {
        await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
        );
        await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE
        );
      }
    };
    const accessToken = getToken(store.getState());
    const baseUrl = getConfigValue('REQUEST_BASE_URL');
    requestPermission();
    ReactNativeBlobUtil.config({
      fileCache: true,
      appendExt: 'pdf',
      path: dirs.DownloadDir + '/' + 'receipt_0012.pdf',
      
      addAndroidDownloads: {
        useDownloadManager: true,
        notification: true,
        mime: 'application/pdf',
        path: dirs.DownloadDir + '/' + 'reciept_0014.pdf',
      },
    })
      .fetch(
        'GET',
        `${baseUrl}invoiceservice/payments/download-receipt?paymentId=${paymentId}`,
        {
          Accept: 'application/pdf',
          'Content-Type': 'application/pdf',
          Authorization: `Bearer ${accessToken}`,
        }
      )
      .then(async (res) => {
        console.log(res, 'RESS')
        const base64 = await res.base64();
        const base64Data = `data:application/pdf;base64,` + base64;
        Share.open({ url: base64Data });
      }).catch((error) => console.log('err',error));
  };
  
  return (
    <LinearBackgroundWrapper>
      <ScrollView>
        <Receipt
          paymentId={'1fc4e22c-f126-49ca-94ad-3dd3ee05cc1e'}
          downloadReciept={donwloadRecieptOnNative}
        />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
