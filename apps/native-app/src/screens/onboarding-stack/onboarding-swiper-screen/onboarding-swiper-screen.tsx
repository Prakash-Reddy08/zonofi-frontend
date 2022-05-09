import React from 'react';
import { View, ScrollView } from 'react-native';
import { ROUTES, Strings } from '@zonofi/helpers';
import { LinearBackgroundWrapper, SVGS } from '@zonofi/design-system';
import { OnboardingSwiper } from '@zonofi/onboarding-stack';
import ReactNativeBlobUtil from 'react-native-blob-util'
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useLazyGetDownloadRecieptQuery } from '@zonofi/store';
import { OnboardingStackNavProps } from '../../../navigation/stack-param-list';
import _ from 'lodash';
import FileViewer from "react-native-file-viewer";

const OnboardingSlideList = [
  {
    headerText: Strings.DISTRIBUTOR_PAYMENTS,
    bodyText: Strings.ADD_DISTRIBUTORS,
    svgComponent: (
      <View style={{ marginTop: hp('4%') }}>
        <SVGS.Group96 height={hp(40)} width={wp(85)} />
      </View>
    ),
    showButton: false,
  },
  {
    headerText: Strings.GET_COINS_ON_TASK_COMPLETION,
    bodyText: Strings.BALANCE_TO_PAY_INVOICES,
    svgComponent: (
      <View>
        <SVGS.SplashScreenImage height={hp(45)} width={wp(85)} />
      </View>
    ),
    showButton: false,
  },
  {
    headerText: Strings.MANAGE_DUES_AND_PAYMENTS,
    bodyText: Strings.BALANCE_TO_PAY_INVOICES,
    svgComponent: (
      <View style={{ marginTop: hp('11%') }}>
        <SVGS.GetStarted height={hp(47)} width={wp(85)} />
      </View>
    ),
    showButton: true,
  },
];

export const OnboardingSwiperScreen: React.FC<
  OnboardingStackNavProps<'OnboardingSwiperScreen'>
> = ({ navigation }) => {
  const [downloadReciept,response] = useLazyGetDownloadRecieptQuery()
  const navigateToLoginScreen = () => {
    // navigation.navigate(ROUTES.AUTHSTACK, {
    //   screen: ROUTES.LOGIN_SCREEN,
    // });
    downloadReciept('03121b73-567e-4eae-ad68-948c140e7bb1')
    ReactNativeBlobUtil.config({
      fileCache:true,
      appendExt: 'pdf'
    }).fetch('GET', 'https://stage.zonocloud.zonoapp.com/invoiceservice/payments/download-receipt?paymentId=03121b73-567e-4eae-ad68-948c140e7bb1', {
      'Accept': 'application/pdf',
      'Content-Type': 'application/pdf',
      'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiZjNhMjE0NTktMWEwOC00MWI0LWJmZGEtZjMwNGU5NWM3YjE0In0sImlhdCI6MTY0MTM3MjkzMn0.-57poGBEHVziJUSybaE45XzeGPpzj5-h4N1cs8GHrmc`
    }).then((res) => {
      // the temp file path with file extension `png`
      // console.log('The file saved to ', res.path())
      setfilePath('file://' + res.path())
      FileViewer.open('file://' + res.path()).then(() => {
      console.log('ON SUCESS')
    }).catch(() => {
      console.log('ON faile')
    })
      // Beware that when using a file path as Image source on Android,
      // you must prepend "file://"" before the file path
      // imageView = <Image source={{ uri : Platform.OS === 'android' ? 'file://' + res.path() : '' + res.path() }}/>
    }).catch((err) =>
    console.log(err))
   
  };
  const [filePath, setfilePath] = React.useState('')
  React.useEffect(() => {
    const path = FileViewer.open('file:///data/user/0/com.nativeapp/files/ReactNativeBlobUtilTmp_y2dzf32dwwnsexcllbcb1i.pdf').then(() => {
      console.log('ON SUCESS')
    }).catch(() => {
      console.log('ON faile')
    })
  }, [])

  

  return (
    <LinearBackgroundWrapper>
      <ScrollView>
      
        <OnboardingSwiper
          navigateToLoginScreen={navigateToLoginScreen}
          slides={OnboardingSlideList}
        />
      </ScrollView>
      
      <View style={{flex: 1}}>
      {/* <PDFView
        style={{ flex: 1 }}
        resourceType='file'
        resource=''
        /> */}
      </View>
    </LinearBackgroundWrapper>
  );
};
