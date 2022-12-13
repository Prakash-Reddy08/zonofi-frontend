import React from 'react';
import { Text, View, Platform, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { ProgressiveImage } from '../../lib';
import { useTheme } from 'react-native-paper';

export const OneImageLayout = (props) => {
  const theme = useTheme() as any;
  const { fonts, fontSize, colors } = theme;
  return (
    <View>
      <ProgressiveImage
        {...props}
        imageStyle={styles.images}
        mediaID={props.currentMessage?.media[0]?._id}
        messageId={props.currentMessage?._id}
      />
      {props?.currentMessage?.media[0].sSts === 'UF' && (
        <View
          style={[
            styles.images,
            {
              backgroundColor: '#21222b',
              alignItems: 'center',
              justifyContent: 'center',
            },
          ]}
        >
          <TouchableOpacity
            style={{ alignItems: 'center', justifyContent: 'center' }}
          >
            <Icon type="antdesign" name="upload" size={24} color="#9295a5" />
            <Text style={[fonts.regular, fontSize.p2, { color: colors.white }]}>
              Retry
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  images: {
    resizeMode: 'contain',
    borderRadius: '6rem',
    ...Platform.select({
      web: {
        width: 322,
        height: 198,
      },
      default: {
        width: '300rem',
        height: '184rem',
      },
    }),
  },
});
