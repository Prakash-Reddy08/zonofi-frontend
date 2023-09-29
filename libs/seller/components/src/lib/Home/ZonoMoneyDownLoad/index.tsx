import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import { PNGS, SVGS } from '../../Assets';

const ZonoMoneyDownLoad = () => {
  const theme = useTheme() as any;
  const { fonts, fontSize, colors } = theme;
  const [isVisible, setIsVisible] = useState(true);
  const CloseModal = () => {
    setIsVisible(!isVisible);
  };
  return (
    isVisible && (
      <View style={styles.container}>
        <View style={styles.content}>
          <img
            src={PNGS.ZonoMoneyIcon}
            height={41.13}
            width={66.8}
            style={{ marginTop: '5%' }}
          />
          <Text style={styles.zonoText}>
            Now Collect Payments Digitally Faster &amp; Better
          </Text>
          <Text style={styles.additionalText}>
            Empower your field team to collect digitally
          </Text>
          {/* <TouchableOpacity
            style={styles.buttonStyle}
            onPress={() => {
              // console.log('Pressed');
            }}>
            <LinearGradient
              colors={['#CA3438', '#8645D8']}
              start={{y: 0.0, x: 0.0}}
              end={{y: 0.0, x: 1.0}}
              style={styles.linearGradient}>
              <Text
                style={[
                  fonts.semiBold,
                  fontSize.p0,
                  {color: colors.white, letterSpacing: 0},
                ]}>
                Download
              </Text>
            </LinearGradient>
          </TouchableOpacity> */}
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <img src={SVGS.Switch} height={40} width={110} />
            <Text style={styles.zonoMoney}>ZONO</Text>
            <Text style={styles.zonoMoneyText}>.money</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <img src={SVGS.Phone} height={7} width={7} />
            <Text style={styles.phoneText}>+91 7993854276</Text>
            <img src={SVGS.Phone} height={7} width={7} />
            <Text style={styles.phoneText}>+91 9676801453</Text>
          </View>
        </View>
        <View style={styles.flex}>
          <img src={PNGS.HomeBanner} />
        </View>
        <View style={styles.icon}>
          <TouchableOpacity onPress={CloseModal}>
            <img src={SVGS.Cancel} />
          </TouchableOpacity>
        </View>
      </View>
    )
  );
};

const styles = EStyleSheet.create({
  container: {
    backgroundColor: '#21222B',
    borderRadius: 6,
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: '2%',
    minHeight: 250,
    minWidth: '60%',
  },
  content: {
    display: 'flex',
    justifyContent: 'space-evenly',
    marginBottom: '2%',
    paddingLeft: '8%',
    width: '45%',
  },
  linearGradient: {
    borderRadius: 6,
    display: 'flex',
    justifyContent: 'center',
    height: '100%',
    width: '68%',
    alignItems: 'center',
  },
  buttonStyle: {
    borderRadius: 6,
    height: '18%',
    width: '68%',
    display: 'flex',
  },
  zonoText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 600,
  },
  zonoMoney: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 600,
    fontFamily: 'Fira Sans',
  },
  zonoMoneyText: {
    color: '#FFFFFF',
    fontSize: 12,
  },
  phoneText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 300,
    marginLeft: 5,
    marginRight: 7,
  },
  additionalText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontFamily: 'Poppins',
    fontWeight: 300,
    letterSpacing: '-0.48px',
  },
  flex: {
    display: 'flex',
    justifyContent: 'flex-end',
    paddingTop: '3%',
    paddingHorizontal: '4%',
  },
  icon: {
    display: 'flex',
    marginRight: '2%',
  },
});

export default ZonoMoneyDownLoad;
