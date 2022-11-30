import React from 'react';
import { Platform, View, Text, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import { useTheme } from 'react-native-paper';
import ProgressiveImage from '../../ProgressiveImage';

const MultipleImagesLayout = (props) => {
  const theme = useTheme() as any;
  const { fonts, colors, fontSize } = theme;
  //@ts-ignore
  const renderLayout = (item, index) => {
    if (index < 3) {
      return (
        <ProgressiveImage
          {...props}
          imageStyle={styles.images}
          mediaID={item._id}
          messageId={props.currentMessage._id}
        />
      );
    } else if (index === 3) {
      return (
        <View>
          {props.currentMessage.media.length > 4 && (
            <View
              style={[
                styles.images,
                {
                  position: 'absolute',
                  top: 0,
                  zIndex: 999,
                  backgroundColor: '#21222b',
                  opacity: 0.6,
                  marginLeft: 2,
                },
              ]}
            >
              <Text
                style={[fonts.regular, { fontSize: 40, color: colors.white }]}
              >
                {' '}
                +{props.currentMessage.media.length - 4}
              </Text>
            </View>
          )}
          <ProgressiveImage
            {...props}
            imageStyle={styles.images}
            mediaID={item._id}
            messageId={props.currentMessage._id}
          />
        </View>
      );
    }
  };
  return (
    <View>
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
        {props.currentMessage.media.map((item, index) => {
          return renderLayout(item, index);
        })}
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: '6rem',
    backgroundColor: '#21222b',
    flexWrap: 'wrap',
    paddingVertical: '2rem',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      web: {
        width: 318,
        height: 318,
      },
      default: {
        width: '300rem',
        height: '300rem',
      },
    }),
  },
  images: {
    borderRadius: '6rem',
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

export default MultipleImagesLayout;
