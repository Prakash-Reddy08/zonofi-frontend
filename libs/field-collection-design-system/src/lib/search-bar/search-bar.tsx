import React from 'react';
import { fontConfig } from '@zonofi/design-system';
import { colors } from '../colors/colors';
import { filterList } from '@zonofi/store';

import {
  View,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  StyleProp,
  TextStyle,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import Animated, {
  Easing,
  FadeIn,
  FadeOut,
  SlideInRight,
  SlideOutRight,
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

  return (
    <View style={{ backgroundColor: colors.chineseBlack.color }}>
      {!show && (
        <Animated.View
          exiting={FadeOut.easing(Easing.linear).delay(200)}
          entering={FadeIn.easing(Easing.linear).delay(200)}
          style={styles.container}
        >
          {left}
          <TouchableOpacity
            style={styles.buttonContainer}
            onPress={() => {
              setShow(true);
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
        <Animated.View
          entering={SlideInRight.easing(Easing.linear).delay(500).springify()}
          exiting={SlideOutRight.easing(Easing.linear).delay(500).springify()}
          style={styles.searchBar}
        >
          <TouchableOpacity
            onPress={() => {
              setShow(false);
              dispatch(filterList(''));
            }}
          >
            <Icon
              name="chevron-left"
              type="entypo"
              color={colors.white.color}
              size={20}
            />
          </TouchableOpacity>
          {
            <TextInput
              placeholder={placeholder}
              style={inputTextStyle}
              placeholderTextColor={colors.white.color}
              onChangeText={(text) => {
                dispatch(filterList(text.toLowerCase()));
              }}
            />
          }
        </Animated.View>
      )}
    </View>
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
    marginHorizontal: wp(2),
    alignItems: 'center',
  },
  inputText: {
    color: colors.white.color,
    ...fontConfig.default.circularStdRegular,
    fontSize: 16,
  },
});
