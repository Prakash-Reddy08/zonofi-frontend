import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import ZonoDownload from '../../../Assets/ZonoDownload.png';
import ZonoMoneyIcon from '../../../Assets/ZonoMoneyIcon.png';
import Cancel from '../../../Assets/cancel.svg';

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
            src={ZonoMoneyIcon}
            height={41.13}
            width={66.8}
            style={{ marginTop: '5%' }}
          />
          <Text style={styles.zonoText}>
            <b>Download zono</b>.money App and <b>Get ₹500 cashback</b>
          </Text>
          <Text style={styles.additionalText}>
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr,
          </Text>
          <TouchableOpacity
            style={styles.buttonStyle}
            onPress={() => {
              console.log('Pressed');
            }}
          >
            <LinearGradient
              colors={['#CA3438', '#8645D8']}
              start={{ y: 0.0, x: 0.0 }}
              end={{ y: 0.0, x: 1.0 }}
              style={styles.linearGradient}
            >
              <Text
                style={[
                  fonts.semiBold,
                  fontSize.p0,
                  { color: colors.white, letterSpacing: 0 },
                ]}
              >
                Download
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
        <View style={styles.flex}>
          <img src={ZonoDownload} height={223} width={298} />
        </View>
        <View style={styles.icon}>
          <TouchableOpacity onPress={CloseModal}>
            <img src={Cancel} />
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
  },
  additionalText: {
    fontSize: 12,
    color: '#FFFFFF',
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
