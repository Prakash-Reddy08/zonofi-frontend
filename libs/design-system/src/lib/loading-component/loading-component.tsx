import React from 'react';
import { Modal, Text, View, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
import { Blur } from '../blur/blur';

/* eslint-disable-next-line */
export interface LoadingComponentProps {
  isVisible: boolean;
  text: string;
}

export const LoadingComponent: React.FC<LoadingComponentProps> = ({
  isVisible,
  text,
}) => {
  return (
    <Modal visible={isVisible} animationType={'none'} transparent={true}>
      <Blur>
        <View style={styles.container}>
            <Text style={styles.msg}>{text}</Text>
        </View>
      </Blur>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 0,
    height: hp(98),
    justifyContent: 'flex-end',
  },
  msg: {
    backgroundColor: '#193040',
    paddingHorizontal: wp(5),
    lineHeight: hp(7),
    fontSize: 24,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
  },
});

export default LoadingComponent;
