import _ from 'lodash';
import { forwardRef } from 'react';
import { Dimensions, ScrollView } from 'react-native';

interface ScrollCarouselProps {
  onScroll?: (index: number) => void;
  children: React.ReactNode;
}
const ACTUAL_WIDTH = Dimensions.get('screen').width;

export const ScrollCarousel = forwardRef(
  (props: ScrollCarouselProps, ref: React.LegacyRef<ScrollView>) => {
    const { onScroll, children } = props;
    return (
      <ScrollView
        ref={ref}
        horizontal
        snapToInterval={ACTUAL_WIDTH}
        disableIntervalMomentum
        decelerationRate={'fast'}
        bounces
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScrollEndDrag={(event) => {
          if (!_.isUndefined(onScroll)) {
            const index = event.nativeEvent.contentOffset.x / ACTUAL_WIDTH;
            onScroll(Math.ceil(index));
          }
        }}
      >
        {children}
      </ScrollView>
    );
  }
);
