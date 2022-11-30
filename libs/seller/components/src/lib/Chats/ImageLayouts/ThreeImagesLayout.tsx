import React from 'react';
import { Platform, View, TouchableOpacity, Text } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import ProgressiveImage from '../../ProgressiveImage';

const ThreeImagesLayout = (props) => {
  const theme = useTheme() as any;
  const { fonts, fontSize, colors } = theme;
  return (
    <View style={styles.container}>
      {props?.currentMessage.storageStatus === 'UF' && (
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
      {props.currentMessage.media.map((item, index) => (
        <ProgressiveImage
          {...props}
          imageStyle={
            index === 0 ? styles.styleForOddImages : styles.styleForEvenImages
          }
          mediaID={item}
          messageId={props.currentMessage._id}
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
    paddingVertical: '2rem',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      web: {
        width: 330,
        height: 330,
      },
      default: {
        width: '300rem',
        height: '300rem',
      },
    }),
  },
  styleForOddImages: {
    borderRadius: '6rem',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      web: {
        width: 318,
        height: 153,
      },
      default: {
        width: '292rem',
        height: '144rem',
      },
    }),
  },
  styleForEvenImages: {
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
        height: '144rem',
      },
    }),
  },
});

export default ThreeImagesLayout;
