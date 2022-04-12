import { isWeb } from '@zonofi/helpers';
import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';

/* eslint-disable-next-line */
export interface SvgAssetProps {
  SVGComponent: string;
  height: number;
  width: number;
}

export const SvgAsset: React.FC<SvgAssetProps> = ({
  SVGComponent,
  height,
  width,
}) => {
  return  isWeb() ? (
    // eslint-disable-next-line jsx-a11y/alt-text
    <img src={SVGComponent} height={height} width={width} />
  ) : (
    //@ts-ignore
    <SVGComponent height={height} width={width} />
  );
};
