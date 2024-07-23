import { StyleSheet, Image, View, TouchableOpacity, Text } from 'react-native';
import React, { useLayoutEffect, useState } from 'react';
import Animated, {
  useAnimatedStyle,
  interpolate,
} from 'react-native-reanimated';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
export const CustomImage = ({ item, x, index, size, spacer }) => {
  const [aspectRatio, setAspectRatio] = useState(1);

  useLayoutEffect(() => {
    if (item.file) {
      setAspectRatio(ACTUAL_WIDTH / (ACTUAL_HEIGHT - 300));
    }
  }, [item.file]);

  const style = useAnimatedStyle(() => {
    const scale = interpolate(
      x.value,
      [(index - 2) * size, (index - 1) * size, index * size],
      [0.9, 0.9, 0.9]
    );
    return {
      transform: [{ scale }],
    };
  });

  if (!item.file) {
    return <View style={{ width: spacer - 30 }} key={index} />;
  }

  return (
    <View style={{ width: size }} key={index}>
      <Animated.View style={[styles.imageContainer, style]}>
        <TouchableOpacity key={index} activeOpacity={0.7} onPress={() => {}}>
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
            globalStyles.p16,
            globalStyles.borderRdBottom16,
            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
        >
          <TouchableOpacity
            onPress={() => {}}
            activeOpacity={0.7}
            style={[globalStyles.flexRowAlCenter]}
          >
            <Icon
              type={'entypo'}
              name={'share'}
              size={16}
              color={colors['lightTheme'].brandiesBlue}
            />
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                globalStyles.mL6,
                {
                  color: colors['lightTheme'].brandiesBlue,
                },
              ]}
            >
              {Strings.SHARE}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.7}>
            <Text
              style={[
                globalStyles.ttHovesMedium14,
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
  imageContainer: {
    overflow: 'hidden',
    borderRadius: 16,
  },
  image: {
    width: '100%',
    height: undefined,
  },
});
