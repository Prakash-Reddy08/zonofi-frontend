import React from 'react';
import { View, useWindowDimensions } from 'react-native';
import ContentLoader, { Rect } from 'react-content-loader/native';
import { colors } from '@zonofi/zono-app';

export const QRImageViewSkeleton: React.FC = () => {
  const { width } = useWindowDimensions();
  const SIZE = width * 0.8;
  const SPACER = (width - SIZE) / 2;

  return (
    <View
      style={{
        width: SIZE,
        marginHorizontal: SPACER / 3,
        marginBottom: 20,
        borderRadius: 20,
        overflow: 'hidden',
      }}
    >
      <ContentLoader
        speed={1}
        width="100%"
        height={300}
        backgroundColor={colors['lightTheme'].lightGray}
        foregroundColor={colors['lightTheme'].white}
      >
        <Rect x="0" y="0" rx="4" ry="4" width="100%" height="300" />
        <Rect x="10" y="220" rx="4" ry="4" width="75%" height="20" />
        <Rect x="10" y="260" rx="4" ry="4" width="25%" height="20" />
      </ContentLoader>
    </View>
  );
};
