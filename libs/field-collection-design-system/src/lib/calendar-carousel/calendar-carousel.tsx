import { CalendarCarouselObject } from '@zonofi/helpers';
import React from 'react';

import { Dimensions } from 'react-native';
import Carousel, { ICarouselInstance } from 'react-native-reanimated-carousel';
import { ItemCalendarCarousel } from '../item-calendar-carousel/item-calendar-carousel';

/* eslint-disable-next-line */
export interface CalendarCarouselProps {
  height: number;
  width: number;
  count: number;
  days: CalendarCarouselObject[];
}

const PAGE_WIDTH = Dimensions.get('window').width;
const PAGE_HEIGHT = Dimensions.get('window').height;

export const CalendarCarousel: React.FC<CalendarCarouselProps> = ({
  width,
  height,
  count,
  days,
}) => {
  const carouselRef = React.useRef<ICarouselInstance>(null);

  const currentIndex = carouselRef.current?.getCurrentIndex()

  return (
    <Carousel
      ref={carouselRef}
      loop={true}
      style={{
        width: width,
        height: height,
        justifyContent: 'center',
        alignItems: 'center',
      }}
      width={PAGE_WIDTH / count}
      height={height}
      data={days}
      renderItem={({ item, index, animationValue }) => {
       console.log(index, item, 'opo')
        return (
          <ItemCalendarCarousel
            animationValue={animationValue}
            item={item}
            index={index}
            currentIndex={currentIndex}
            onPress={() => {
              carouselRef.current?.scrollTo({
                count: animationValue.value,
                animated: true,
              });
            }}
          />
        );
      }}
    />
  );
};
