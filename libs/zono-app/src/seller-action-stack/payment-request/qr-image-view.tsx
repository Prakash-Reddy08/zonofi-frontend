import React, { useLayoutEffect, useState } from 'react';
import { StyleSheet, Image, View, TouchableOpacity } from 'react-native';
import Animated, {
  useAnimatedStyle,
  interpolate,
  SharedValue,
} from 'react-native-reanimated';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import { Text } from '../../common';
import { SignedUrlResponse } from '@zonofi/seller-rtk-store';
import { globalStyles, colors } from '../../styles';
import { Strings } from '../../locales';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';

interface QRImageViewProps {
  handleSelect?: (item: SignedUrlResponse) => void;
  onManagePress?: (item: any) => void;
  item: SignedUrlResponse;
  x: SharedValue<number>;
  index: number;
  size: number;
  spacer: number;
  uploadPermission?: boolean;
}

export const QRImageView: React.FC<QRImageViewProps> = ({
  item,
  x,
  index,
  size,
  spacer,
  handleSelect,
  onManagePress,
  uploadPermission = true,
}) => {
  const [aspectRatio, setAspectRatio] = useState(1);
  useLayoutEffect(() => {
    if (item.file) {
      setAspectRatio(ACTUAL_WIDTH / (ACTUAL_HEIGHT - 370));
    }
  }, [item.file]);

  const style = useAnimatedStyle(() => {
    const scale = interpolate(
      x.value,
      [(index - 2) * size, (index - 1) * size, index * size],
      [0.95, 0.95, 0.95]
    );
    return {
      transform: [{ scale }],
    };
  });

  if (!item.file) {
    return <View style={{ width: spacer - 35 }} key={index} />;
  }

  return (
    <View style={{ width: size }} key={index}>
      <Animated.View
        style={[
          style,
          globalStyles.borderWidth1,
          globalStyles.borderRd16,
          globalStyles.borderRd16,
          {
            overflow: 'hidden',
            borderColor: item.selected
              ? colors['lightTheme'].brandiesBlue
              : colors['lightTheme'].cloudedPearl,
          },
        ]}
      >
        <TouchableOpacity
          key={index}
          activeOpacity={0.7}
          onPress={() => handleSelect?.(item)}
        >
          <View
            style={[
              globalStyles.flex1,
              globalStyles.posAbsolute,
              globalStyles.flexRowAlCenter,
              globalStyles.width100,
              item.defaultQr === 'true' || item.selected
                ? globalStyles.p16
                : globalStyles.p18,
              {
                zIndex: 999,
                justifyContent:
                  item.defaultQr === 'true' ? 'space-between' : 'flex-end',
              },
            ]}
          >
            {item.defaultQr === 'true' && (
              <View
                style={[
                  globalStyles.pH6,
                  globalStyles.pV4,
                  globalStyles.borderRd4,
                  globalStyles.borderWidth1,
                  globalStyles.alignSelfFlexStart,
                  {
                    backgroundColor: colors['lightTheme'].cloudedPearl,
                    borderColor: colors['lightTheme'].grayishblue,
                  },
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    {
                      color: colors['lightTheme'].secondaryBlack,
                    },
                  ]}
                >
                  {Strings.DEFAULT}
                </Text>
              </View>
            )}

            <Icon
              type={'material-community'}
              name={
                item.selected
                  ? 'checkbox-marked-circle'
                  : 'checkbox-blank-circle-outline'
              }
              size={20}
              color={colors['lightTheme'].brandiesBlue}
            />
          </View>

          <Image
            source={{ uri: item?.file }}
            style={[styles.image, { aspectRatio: aspectRatio }]}
            resizeMode="cover"
          />
        </TouchableOpacity>
        <Divider style={[globalStyles.divider]} />
        <View
          style={[
            globalStyles.p20,
            globalStyles.borderRdBottom16,
            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
        >
          <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
            <Text
              numberOfLines={1}
              style={[
                globalStyles.ttHovesMedium16,
                {
                  color: colors['lightTheme'].secondaryBlack,
                  maxWidth: '76%',
                },
              ]}
            >
              {item.filename}
            </Text>

            {uploadPermission && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => onManagePress?.(item)}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    { color: colors['lightTheme'].brandiesBlue },
                  ]}
                >
                  {Strings.MANAGE}
                </Text>
              </TouchableOpacity>
            )}
          </View>

          <Text
            numberOfLines={1}
            style={[
              globalStyles.ttHovesMedium16,
              globalStyles.mT6,
              {
                color: colors['lightTheme'].secondaryBlack,
              },
            ]}
          >
            {`Uploaded By : ${item.userName || 'N.A.'}`}
          </Text>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: undefined,
  },
});
