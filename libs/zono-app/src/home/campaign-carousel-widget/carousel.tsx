import { CumulativeCampaignDetails } from '@zonofi/seller-rtk-store';
import React, { useEffect } from 'react';
import { StyleSheet, View, StyleProp, ViewStyle } from 'react-native';
import {
  default as RNACarousel,
  ICarouselInstance,
} from 'react-native-reanimated-carousel';
import { ACTUAL_WIDTH } from '../../constants';
import { globalStyles } from '../../styles';

interface RenderItemProps {
  item: CumulativeCampaignDetails;
  index: number;
}

interface CarousalProps {
  dataItem: CumulativeCampaignDetails[];
  autoPlayInterval?: number;
  renderItem: (props: RenderItemProps) => React.ReactElement;
  paginationStyle?: StyleProp<ViewStyle>;
  dotStyle?: StyleProp<ViewStyle>;
  activeDotStyle?: StyleProp<ViewStyle>;
  onSnapToItem?: (index: number) => void;
  requirePagination?: boolean;
  currentIndex?: number;
  loop?: boolean;
  autoPlay?: boolean;
  onScrollBegin?: () => void;
}

export const Carousal: React.FC<CarousalProps> = ({
  dataItem,
  autoPlayInterval = 1500,
  renderItem,
  paginationStyle = defaultStyles.pagination,
  dotStyle = defaultStyles.dot,
  activeDotStyle = defaultStyles.activeDot,
  onSnapToItem = () => {},
  requirePagination = true,
  currentIndex = 0,
  loop = true,
  autoPlay = true,
  onScrollBegin,
}) => {
  const ref = React.useRef<ICarouselInstance>(null);
  const baseOptions = {
    vertical: false,
    width: ACTUAL_WIDTH * 0.85,
    height: ACTUAL_WIDTH / 1.5,
  } as const;

  useEffect(() => {
    return () => {
      if (ref.current && ref.current.scrollTo) {
        ref.current?.scrollTo({ index: 0 });
      }
    };
  }, []);

  return (
    <View>
      <RNACarousel
        {...baseOptions}
        ref={ref}
        loop={loop}
        style={[globalStyles.width100]}
        autoPlay={autoPlay}
        autoPlayInterval={autoPlayInterval}
        data={dataItem}
        pagingEnabled={true}
        onScrollBegin={onScrollBegin}
        onSnapToItem={onSnapToItem}
        renderItem={renderItem}
      />
      {requirePagination && (
        <View style={[paginationStyle]}>
          {dataItem?.map((_, index: React.Key) => {
            const isActive = index === currentIndex;
            return (
              <View
                key={index}
                style={[
                  dotStyle,
                  isActive && activeDotStyle,
                  { opacity: isActive ? 1 : 0.8 },
                ]}
              />
            );
          })}
        </View>
      )}
    </View>
  );
};

const defaultStyles = StyleSheet.create({
  pagination: {
    position: 'absolute',
    top: 190,
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 20,
    marginHorizontal: 5,
    backgroundColor: 'gray',
  },
  activeDot: {
    width: 9,
    backgroundColor: 'white',
  },
});
