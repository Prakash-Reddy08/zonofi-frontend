import React from 'react';
import { View, Text } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { Button, useTheme } from 'react-native-paper';
import { SVGS } from '../../Assets';

const QRCode = (props) => {
  const { code } = props;
  const svgList = [
    <img
      src={SVGS.GooglePay}
      height={23}
      width={27}
      style={{ paddingLeft: '0.4rem' }}
      alt=""
    />,
    <img src={SVGS.PhonePeIcon} height={23} width={27} alt="" />,
    <img src={SVGS.PaytmIcon} height={23} width={27} alt="" />,
    <img src={SVGS.BhimUpi} height={23} width={27} alt="" />,
  ];
  const theme: any = useTheme();
  const { colors, fonts, fontSize } = theme;
  return (
    <View style={styles.container}>
      <View>
        <img src={code} height={184} width={184} alt="" />
      </View>
      <View style={styles.svgs}>
        {svgList.map((SVG, index) => (
          <View style={styles.svgContainer} key={index}>
            {SVG}
          </View>
        ))}
      </View>
      {/* <View>
        <Button
          uppercase={false}
          style={[
            styles.buttonStyle,
            {
              backgroundColor: 'rgba(153, 207, 246, 0.2)',
            },
          ]}
          // onPress={onClick}
        >
          <Text
            style={[
              styles.buttonText,
              fonts.semiBold,
              fontSize.p0,
              { color: colors.white, letterSpacing: 0 },
            ]}
          >
            Share QR Code
          </Text>
        </Button>
      </View> */}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: { alignItems: 'center', paddingTop: 10 },
  svgs: {
    flexDirection: 'row',
    marginVertical: '5%',
    justifyContent: 'space-between',
  },
  svgContainer: { paddingHorizontal: '11rem' },
  alignment: { flexDirection: 'row' },
  buttonStyle: {
    height: '34rem',
    borderRadius: '4rem',
    marginvertical: '5%',
    width: '197rem',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#ffffff',
    opacity: 1,
    letterSpacing: '1.2',
    fontFamily: 'Fira Sans',
    fontWeight: 'normal',
  },
});

export default QRCode;
