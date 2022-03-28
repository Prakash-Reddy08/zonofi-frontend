import React from 'react';
import { Modal, Text, View, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
import { Blur } from '../blur/blur';
// import { BlurView } from 'expo-blur';
import { Card, CustomCard } from '@tsamantanis/react-glassmorphism';
// import { BlurView } from '@react-native-community/blur';

/* eslint-disable-next-line */
export interface LoadingComponentProps {
  isVisible: boolean;
}

export const LoadingComponent: React.FC<LoadingComponentProps> = ({
  isVisible,
}) => {
  return (
    <Modal visible={isVisible} animationType={'none'} transparent={true}>
      <View style={styles.container}>
        <Blur>
          <View style={styles.msgContainer}>
            <Text style={styles.msg}> Loading... </Text>
          </View>
        </Blur>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 0,
  },
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  msgContainer: {
    justifyContent: 'flex-end',
    height: hp(90),
  },
  msg: {
    backgroundColor: '#193040',
    lineHeight: hp(7),
    fontSize: 24,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
  },
});

export default LoadingComponent;
