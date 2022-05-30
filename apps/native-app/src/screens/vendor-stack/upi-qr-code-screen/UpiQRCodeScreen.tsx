import {
  colors,
  fontConfig,
  LinearBackgroundWrapper,
  SVGS,
} from '@zonofi/design-system';
import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Config from 'react-native-config';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import CountDown from 'react-native-countdown-component';
import { Strings } from '@zonofi/helpers';

export const UpiQRCodeScreen: React.FC<
  VendorStackNavProps<'UpiQRCodeScreen'>
> = () => {
  const FIVE_MINUTES = 300;

  const svgList = [
    SVGS.GooglePay,
    SVGS.PhonePeLogo,
    SVGS.PaytmLogo,
    SVGS.BhimUpi,
  ];
  return (
    <LinearBackgroundWrapper
    //   style={{ flex: 1, alignItems: 'center', justifyContent: 'space-evenly' }}
    >
      <View style={{alignItems: 'center' }}>
        <Text
          style={{
            color: colors.zonoWhite.color,
            ...fontConfig.default.circularStdMedium,
            fontSize: 16,
            textAlign: 'center',
            paddingHorizontal: wp(10),
          }}
        >{`Please wait while your payment is being processed`}</Text>
        <Image
          source={{
            uri: Config.NX_BASE_64,
            width: wp(60),
            height: hp(60),
          }}
          style={{ marginBottom: -hp(12), marginTop: -hp(12) }}
          resizeMode={'contain'}
        />
        <CountDown
          until={FIVE_MINUTES}
          digitStyle={styles.digitBackgroundStyle}
          digitTxtStyle={styles.digitTextStyle}
          onFinish={() => {}}
          separatorStyle={styles.seperatorStyle}
          timeToShow={['M', 'S']}
          showSeparator
          timeLabels={{ m: '', s: '' }}
        />
        <Text style={styles.expireText}>{Strings.QR_CODE_WILL_EXPIRE}</Text>
        <View>
          <Text
            style={{
              color: colors.zonoWhite.color,
              ...fontConfig.default.circularStdRegular,
              fontSize: 14,
              textAlign: 'center',
              paddingHorizontal: wp(5),
              paddingTop: hp(5),
            }}
          >
            {
              "Scan the QR Code from one of the Below-mentioned Supported UPI apps, Pay before it's timeout!"
            }
          </Text>
          <View style={{ flexDirection: 'row', marginTop: hp(5) }}>
            {/* <View style={{paddingHorizontal:20}}>
            
            </View>
          
          <SVGS.PaytmLogo height={35} width={35}/>
          <SVGS.BhimUpi height={35} width={35}/> */}
            {svgList.map((SVG) => (
              <View style={{ paddingHorizontal: wp(5) }}>
                <SVG height={35} width={35} />
              </View>
            ))}
          </View>
        </View>
      </View>

      <TouchableOpacity>
        <Text style={styles.cancel}>{Strings.CANCEL_PAYMENT}</Text>
      </TouchableOpacity>
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  digitBackgroundStyle: {
    backgroundColor: 'transparent',
    width: 'auto',
    height: 'auto',
  },
  digitTextStyle: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontSize: 30,
  },
  seperatorStyle: { color: 'white', marginTop: -4 },
  expireText: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontSize: 8,
  },
  cancel: {
    fontSize: 16,
    ...fontConfig.default.circularStdMedium,
    color: colors.zonoGreen.color,
    alignSelf: 'center',
  },
});
