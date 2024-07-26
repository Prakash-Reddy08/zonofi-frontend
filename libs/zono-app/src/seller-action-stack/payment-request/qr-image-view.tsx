import React, { useLayoutEffect, useState } from 'react';
import { StyleSheet, Image, View, TouchableOpacity, Text } from 'react-native';
import Animated, {
  useAnimatedStyle,
  interpolate,
  SharedValue,
} from 'react-native-reanimated';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  Strings,
  colors,
  globalStyles,
} from '@zonofi/zono-app';

interface QRImageViewProps {
  handleSelect?: (index: number) => void;
  onManagePress?: (item: any) => void;
  item: any;
  x: SharedValue<number>;
  index: number;
  size: number;
  spacer: number;
}

export const QRImageView: React.FC<QRImageViewProps> = ({
  item,
  x,
  index,
  size,
  spacer,
  handleSelect,
  onManagePress,
}) => {
  const [aspectRatio, setAspectRatio] = useState(1);
  console.log('index-------->', index, item.filename);
  useLayoutEffect(() => {
    if (item.file) {
      setAspectRatio(ACTUAL_WIDTH / (ACTUAL_HEIGHT - 350));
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
          onPress={() => handleSelect(item)}
        >
          <View
            style={[
              globalStyles.posAbsolute,
              globalStyles.flexRowAlCenter,
              globalStyles.width100,
              index === 1 ? globalStyles.p16 : globalStyles.p18,
              index === 1
                ? globalStyles.justifyContentSpcbtwn
                : globalStyles.justifyContentFlexEnd,
              {
                zIndex: 999,
              },
            ]}
          >
            {index === 1 && (
              <View
                style={[
                  globalStyles.pH6,
                  globalStyles.pV4,
                  globalStyles.borderRd4,
                  globalStyles.borderWidth1,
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
            source={{ uri: item.file }}
            style={[styles.image, { aspectRatio: aspectRatio }]}
            resizeMode="cover"
          />
        </TouchableOpacity>
        <Divider style={[globalStyles.divider]} />
        <View
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.p20,
            globalStyles.borderRdBottom16,
            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
        >
          <Text
            numberOfLines={1}
            style={[
              globalStyles.ttHovesMedium16,
              {
                color: colors['lightTheme'].secondaryBlack,
                maxWidth: '75%',
              },
            ]}
          >
            {item.filename}
          </Text>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => onManagePress(item)}
          >
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                {
                  color: colors['lightTheme'].brandiesBlue,
                },
              ]}
            >
              {Strings.MANAGE}
            </Text>
          </TouchableOpacity>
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
