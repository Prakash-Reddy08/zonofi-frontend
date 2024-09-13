import React from 'react';
import { View, NativeSyntheticEvent, TextLayoutEventData } from 'react-native';
import { colors, globalStyles } from '../styles';
import Animated, {
  Easing,
  useAnimatedRef,
  useDerivedValue,
  useSharedValue,
  withSpring,
  withTiming,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { mix } from '@shopify/react-native-skia';
import { AccordionTouchable } from './accordion-touchable';
import Icon from 'react-native-easy-icon';
import { AccordionT } from './accordion-t';
import { Text } from './text';

interface ExpandableTextProps {
  text: string;
}

export const ExpandableText: React.FC<ExpandableTextProps> = ({ text }) => {
  const animatedRef = useAnimatedRef<View>();
  const open = useSharedValue(false);
  const [showMore, setShowMore] = React.useState(false);
  const [more, setMore] = React.useState(true);
  const progress = useDerivedValue(() =>
    open.value
      ? withSpring(1)
      : withTiming(0, { duration: 400, easing: Easing.linear })
  );
  const height = useSharedValue(0);
  const animatedStyle = {
    //@ts-ignore
    icon: useAnimatedStyle(() => {
      return {
        transform: [{ rotateZ: `${mix(progress.value, 0, Math.PI)}rad` }],
      };
    }),
  };

  const onTextLayout = (event: NativeSyntheticEvent<TextLayoutEventData>) => {
    const { lines } = event.nativeEvent;
    setShowMore(lines.length > 2);
  };

  return showMore ? (
    <>
      <AccordionT animatedRef={animatedRef} height={height} open={open}>
        <Text
          style={[
            globalStyles.ttHovesRegular10,
            globalStyles.flex1,
            { color: colors['lightTheme'].textSecondary },
          ]}
          onTextLayout={onTextLayout}
        >
          {text}
        </Text>
      </AccordionT>
      <View style={[globalStyles.flexRowAlFlexEnd]}>
        {more && (
          <Text
            numberOfLines={2}
            ellipsizeMode="tail"
            style={[
              globalStyles.ttHovesRegular10,
              globalStyles.flex1,
              { color: colors['lightTheme'].textSecondary },
            ]}
            onTextLayout={onTextLayout}
          >
            {text}
          </Text>
        )}
        <AccordionTouchable
          animatedRef={animatedRef}
          height={height}
          open={open}
          touchableStyle={[globalStyles.flexRowAlCenter]}
          sideEffects={() => {
            setMore(!more);
          }}
        >
          <Text
            style={[
              globalStyles.ttHovesRegular10,
              globalStyles.textUnderline,
              { color: colors['lightTheme'].crayolaBlue },
            ]}
          >
            {more ? 'More' : 'Less'}
          </Text>
          <Animated.View style={[animatedStyle.icon]}>
            <Icon
              name="down"
              type="antdesign"
              color={colors['lightTheme'].crayolaBlue}
              size={12}
            />
          </Animated.View>
        </AccordionTouchable>
      </View>
    </>
  ) : (
    <Text
      style={[
        globalStyles.ttHovesRegular10,
        globalStyles.flex1,
        { color: colors['lightTheme'].textSecondary },
      ]}
      onTextLayout={onTextLayout}
    >
      {text}
    </Text>
  );
};
