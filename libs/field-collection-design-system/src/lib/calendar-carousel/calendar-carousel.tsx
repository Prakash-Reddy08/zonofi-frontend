import { useFocusEffect } from '@react-navigation/native';
import { CalendarCarouselObject } from '@zonofi/helpers';
import React from 'react';

import { Dimensions, StyleSheet } from 'react-native';
import Carousel, { ICarouselInstance } from 'react-native-reanimated-carousel';
import { ItemCalendarCarousel } from '../item-calendar-carousel/item-calendar-carousel';

/* eslint-disable-next-line */
export interface CalendarCarouselProps {
  height: number;
  width: number;
  count: number;
  days: CalendarCarouselObject[];
  focusDay?: string;
}

const PAGE_WIDTH = Dimensions.get('window').width;

export const CalendarCarousel: React.FC<CalendarCarouselProps> = ({
  width,
  height,
  count,
  days,
  focusDay,
}) => {
  const carouselRef = React.useRef<ICarouselInstance>(null);

  const currentIndex = carouselRef.current?.getCurrentIndex();

  React.useEffect(() => {
    const focusedIndex = days.findIndex((val) => val.date === focusDay);
    carouselRef.current?.scrollTo({
      index: focusedIndex,
      animated: true,
    });
  }, [carouselRef]);

  return (
    <Carousel
      ref={carouselRef}
      loop={true}
      style={[styles.container, { width: width, height: height }]}
      width={PAGE_WIDTH / count}
      height={height}
      data={days}
      renderItem={({ item, index, animationValue }) => {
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

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
