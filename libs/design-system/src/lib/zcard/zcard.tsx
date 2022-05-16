import { isWeb } from '@zonofi/helpers';
import _ from 'lodash';
import React, { Fragment } from 'react';
import {
  StyleProp,
  ViewStyle,
  ImageBackground,
  ImageStyle,
  ImageResizeMode,
} from 'react-native';
import { Card } from 'react-native-paper';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export enum ZCardVariant {
  image = 'image',
}

/* eslint-disable-next-line */
export interface ZCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  variant?: 'image';
  imgSrc?: string;
  imgStyle?: StyleProp<ImageStyle>;
  imgCardStyle?: StyleProp<ViewStyle>;
  imgMode?: ImageResizeMode;
  trigger?: () => void;
}

export const ZCard: React.FC<ZCardProps> = ({
  style,
  children,
  variant,
  imgSrc,
  imgStyle,
  imgCardStyle,
  imgMode,
  trigger,
}) => {
  return (
    <Card
      style={[
        {
          width: wp(90),
        },
        style,
      ]}
      mode="outlined"
      onPress={trigger}
    >
      {variant === ZCardVariant.image && isWeb() ? (
        <ImageBackground
          source={{ uri: imgSrc }}
          imageStyle={imgStyle}
          style={imgCardStyle}
          resizeMode={!_.isUndefined(imgMode) ? imgMode : 'cover'}
        >
          {children}
        </ImageBackground>
      ) : (
        // eslint-disable-next-line react/jsx-no-useless-fragment
        <Fragment>{children}</Fragment>
      )}
    </Card>
  );
};

export default ZCard;
