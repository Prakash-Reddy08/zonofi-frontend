import React from 'react';
import { Platform, View, TouchableOpacity, Text } from 'react-native';
import Icon from 'react-native-easy-icon';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import { ProgressiveImage } from '../../lib';
import { Message } from '@zonofi/seller-rtk-store';

export const TwoImagesLayout = (props) => {
  console.log(props.currentMessage, 'TWOIMAGES');
  const theme = useTheme() as any;
  const message: Message = props.currentMessage;
  const { fonts, fontSize, colors } = theme;
  return (
    <View style={styles.container}>
      {message.sSts === 'UF' && (
        <TouchableOpacity
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            position: 'absolute',
          }}
        >
          <Icon type="antdesign" name="upload" size={24} color="#9295a5" />
          <Text style={[fonts.regular, fontSize.p2, { color: colors.white }]}>
            Retry
          </Text>
        </TouchableOpacity>
      )}
      {message?.media?.map((item) => (
        <ProgressiveImage
          {...props}
          imageStyle={styles.images}
          mediaID={item?._id}
          messageId={props.currentMessage?._id}
        />
      ))}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: '6rem',
    backgroundColor: '#21222b',
    // paddingVertical: '4rem',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      web: {
        width: 318,
        height: 161,
      },
      default: {
        width: '300rem',
        height: '194rem',
      },
    }),
  },
  images: {
    borderRadius: '6rem',
    // marginHorizontal: '1rem',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      web: {
        width: 153,
        height: 153,
      },
      default: {
        width: '144rem',
        height: '184rem',
      },
    }),
  },
});
