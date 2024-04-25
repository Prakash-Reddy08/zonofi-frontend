import _ from 'lodash';
import React, { Ref, forwardRef } from 'react';
import { Dimensions, ScrollView, View } from 'react-native';
import Animated, {
  SharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { ScrollCarouselRef } from '../types';

interface ScrollCarouselProps {
  onScroll?: (index: number) => void;
  children: React.ReactNode;
  x?: SharedValue<number>;
}
const ACTUAL_WIDTH = Dimensions.get('screen').width;

export const ScrollCarousel = forwardRef(
  (props: ScrollCarouselProps, ref: Ref<ScrollCarouselRef>) => {
    const { onScroll, children, x } = props;
    const [userHasScrolled, setUserHasScrolled] = React.useState(false);
    const [scrollIndex, setScrollIndex] = React.useState(0);
    const sliderRef = React.useRef<Animated.ScrollView>(null);

    const getCurrentScrollIndex = () => {
      return scrollIndex;
    };

    const scrollToIndex = (index: number) => {
      sliderRef?.current?.scrollTo({
        x: ACTUAL_WIDTH * index,
        y: 0,
        animated: true,
      });
    };

    React.useImperativeHandle(ref, () => ({
      getCurrentScrollIndex,
      scrollToIndex,
    }));

    const scrollHandler = useAnimatedScrollHandler({
      // onBeginDrag(event, context) {
      //   context.x = x.value;
      // },
      onScroll(event, context) {
        x.value = event.contentOffset.x;
      },
    });

    return (
      <View style={{ flex: 1 }}>
        <Animated.ScrollView
          ref={sliderRef}
          horizontal
          snapToInterval={ACTUAL_WIDTH}
          disableIntervalMomentum
          decelerationRate={'fast'}
          bounces
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          onScroll={(event) => {
            const index = Math.ceil(
              event.nativeEvent.contentOffset.x / ACTUAL_WIDTH
            );
            if (!_.isUndefined(onScroll(index)))
              if (userHasScrolled && !_.isUndefined(x)) {
                scrollHandler(event);
              }
          }}
          onTouchStart={() => {
            setUserHasScrolled(true);
          }}
          onMomentumScrollEnd={() => {
            if (userHasScrolled) {
              setUserHasScrolled(false);
            }
          }}
          // onMomentumScrollEnd={(event) => {
          //   if (!_.isUndefined(onScroll)) {
          //     const index = Math.ceil(
          //       event.nativeEvent.contentOffset.x / ACTUAL_WIDTH
          //     );
          //     if (userHasScrolled) {
          //       // onScroll(Math.ceil(index));
          //       if (index !== scrollIndex) {
          //         onScroll(index);
          //         setScrollIndex(Math.ceil(index));
          //       }
          //       setUserHasScrolled(false);
          //     }
          //   }
          // }}
        >
          {children}
        </Animated.ScrollView>
      </View>
    );
  }
);
