import React from 'react';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import { Z_SVGS } from '../assets';
import { SHARED_SVGS, Strings, colors, fontConfig } from '@zonofi/shared';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface PatternedBackdropProps {
  children: React.ReactNode;
  showFooter?: boolean;
}

export const PatternedBackdrop: React.FC<PatternedBackdropProps> = ({
  children,
  showFooter = false,
}) => {
  return (
    <ImageBackground
      // @ts-ignore
      source={Z_SVGS.PharmarackLogo}
      style={styles.background}
      resizeMode="repeat"
    >
      <View style={styles.outerContainer}>
        {children}
        {showFooter && (
          <View style={styles.container}>
            <Text style={styles.text}>{Strings.POWERED_BY}</Text>
            <img
              src={SHARED_SVGS.brandLogoPoweredBy}
              style={{ paddingLeft: 10 }}
            />
            {/* <img
              src={Z_SVGS.PharmarackHorizontal}
              style={{ paddingLeft: 10 }}
            /> */}
          </View>
        )}
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: colors.ghostWhite.color,
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  outerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: hp(5),
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 20,
  },
  text: {
    ...fontConfig.default.segoeRegular,
    fontSize: 12,
    color: colors.eerieBlack.teritiary,
    lineHeight: 21,
  },
});

export default PatternedBackdrop;
