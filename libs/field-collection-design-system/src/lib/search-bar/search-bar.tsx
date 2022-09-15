import React from 'react';
import { fontConfig, colors as DColors } from '@zonofi/design-system';
import { colors } from '../colors/colors';
import { filterList } from '@zonofi/store';

import {
  TouchableOpacity,
  StyleSheet,
  TextInput,
  StyleProp,
  TextStyle,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface SearchBarProps {
  left:
    | React.ReactChildren
    | React.ReactChild
    | React.ReactChild[]
    | React.ReactChildren[];
  placeholder: string;
  inputTextStyle?: StyleProp<TextStyle>;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  left,
  placeholder,
  inputTextStyle = styles.inputText,
}) => {
  const [show, setShow] = React.useState(false);
  const dispatch = useDispatch();

  const offset = useSharedValue(1);

  const offset1 = useSharedValue(1);

  const WIDHT = Dimensions.get('screen').width;

  const animatedStyles = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX: withSpring(offset.value * WIDHT),
        },
      ],
    };
  });

  const animatedStyles1 = useAnimatedStyle(() => {
    const opacity = interpolate(offset1.value, [1, 0], [1, 0]);
    return {
      opacity: opacity,
    };
  }, [offset]);

  const setTrue = () => {
    setShow(true);
  };

  return (
    <React.Fragment>
      {!show && (
        <Animated.View style={[styles.container, animatedStyles1]}>
          {left}
          <TouchableOpacity
            style={styles.buttonContainer}
            onPress={() => {
              offset1.value = withTiming(0, {
                duration: 500,
                easing: Easing.linear,
              });
              setTrue();
              offset.value = withTiming(0, {
                duration: 500,
                easing: Easing.linear,
              });
            }}
          >
            <Icon
              name="search1"
              type="antdesign"
              color={colors.white.color}
              size={18}
            />
          </TouchableOpacity>
        </Animated.View>
      )}
      {show && (
        <Animated.View style={[styles.searchBar]}>
          <TouchableOpacity
            onPress={() => {
              offset.value = withTiming(1, {
                duration: 500,
                easing: Easing.linear,
              });
              setShow(false);
              offset1.value = withTiming(1, {
                duration: 500,
                easing: Easing.linear,
              });
              dispatch(filterList(''));
            }}
            style={styles.buttonStyle}
          >
            <Icon
              name="chevron-left"
              type="entypo"
              color={colors.white.color}
              size={25}
            />
          </TouchableOpacity>
          {
            <TextInput
              placeholder={placeholder}
              style={inputTextStyle}
              placeholderTextColor={colors.GraniteGray.color}
              onChangeText={(text) => {
                dispatch(filterList(text.toLowerCase()));
              }}
              selectionColor={colors.GraniteGray.color}
              underlineColorAndroid={colors.GraniteGray.color}
              autoFocus={true}
            />
          }
        </Animated.View>
      )}
    </React.Fragment>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.chineseBlack.color,
    height: hp(8),
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: wp(3),
    paddingBottom: hp(1),
    width: wp(100),
  },
  buttonContainer: {
    paddingHorizontal: hp(2),
    paddingVertical: hp(1),
    flexDirection: 'row',
    backgroundColor: colors.charlestonGrey.color,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
  },
  searchBar: {
    height: hp(8),
    backgroundColor: colors.chineseBlack.color,
    flexDirection: 'row',
    paddingHorizontal: wp(2),
    alignItems: 'center',
  },
  inputText: {
    color: colors.white.color,
    ...fontConfig.default.circularStdRegular,
    fontSize: 16,
    width: wp(86),
    height: hp(7),
  },
  buttonStyle: {
    backgroundColor: DColors.zonoBlack.color,
    borderColor: DColors.backButtonBorder.color,
    borderStyle: 'solid',
    borderWidth: 0.5,
    height: 30,
    width: 30,
    borderRadius: 30 / 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(1),
    marginLeft: wp(1.2),
  },
});
