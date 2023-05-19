import React from 'react';
import { ImageBackground, Text, View } from 'react-native';
import { Z_SVGS } from '../assets';
import { colors, fontConfig } from '@zonofi/shared';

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
      style={{
        flex: 1,
        backgroundColor: colors.ghostWhite.color,
        padding: 10,
        justifyContent: 'center',
        alignItems: 'center',
      }}
      resizeMode="repeat"
    >
      {children}
      {showFooter && (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 20,
          }}
        >
          <Text
            style={{
              ...fontConfig.default.segoeRegular,
              fontSize: 12,
              color: colors.eerieBlack.teritiary,
              lineHeight: 21,
            }}
          >
            Powered by
          </Text>
          <img src={Z_SVGS.PharmarackHorizontal} style={{ paddingLeft: 10 }} />
        </View>
      )}{' '}
    </ImageBackground>
  );
};

export default PatternedBackdrop;
