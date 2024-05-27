// import React, { useEffect, useRef, useState } from 'react';
// import { StyleSheet, View, useWindowDimensions, ViewToken } from 'react-native';
// import Animated, {
//   Extrapolation,
//   interpolate,
//   scrollTo,
//   useAnimatedRef,
//   useAnimatedScrollHandler,
//   useAnimatedStyle,
//   useDerivedValue,
//   useSharedValue,
//   withTiming,
// } from 'react-native-reanimated';

// interface DataItem {
//   key: number;
//   image: any;
// }

// interface CarouselProps {
//   ref: any;
//   data: DataItem[];
//   autoplay?: boolean;
//   interval?: number;
// }

// const RenderItem: React.FC<{
//   item: DataItem;
//   index: number;
//   x: Animated.SharedValue<number>;
// }> = ({ item, index, x }) => {
//   const { width } = useWindowDimensions();
//   const animatedStyle = useAnimatedStyle(() => {
//     const opacityStyle = interpolate(
//       x.value,
//       [(index - 1) * width, index * width, (index + 1) * width],
//       [0, 1, 0],
//       Extrapolation.CLAMP
//     );
//     return {
//       opacity: withTiming(opacityStyle, { duration: 100 }),
//     };
//   });
//   return (
//     <View style={{ width: width, height: width / 1.5 }}>
//       <Animated.Image
//         source={item.image}
//         style={[styles.image, animatedStyle]}
//       />
//     </View>
//   );
// };

// const Pagination: React.FC<{ currentIndex: number; totalItems: number }> = ({
//   currentIndex,
//   totalItems,
// }) => {
//   return (
//     <View style={styles.pageContainer}>
//       {Array.from({ length: totalItems }).map((_, index) => {
//         return (
//           <View
//             key={index}
//             style={currentIndex === index ? styles.dotStyle : styles.dotOpacity}
//           />
//         );
//       })}
//     </View>
//   );
// };

// const Carousel: React.FC<CarouselProps> = ({
//   ref,
//   data,
//   autoplay = true,
//   interval = 3000,
// }) => {
//   const { width } = useWindowDimensions();
//   const [paginationIndex, setPaginationIndex] = useState(0);
//   const [carouselData, setCarouselData] = useState(data);
//   const x = useSharedValue(0);
//  // const ref = useAnimatedRef<Animated.FlatList<any>>();
//   const intervalRef = useRef<NodeJS.Timeout>();
//   const offSet = useSharedValue(0);

//   const viewabilityConfig = {
//     itemVisiblePercentThreshold: 50,
//   };

//   const onViewableItemsChanged = ({
//     viewableItems,
//   }: {
//     viewableItems: ViewToken[];
//   }) => {
//     if (
//       viewableItems.length > 0 &&
//       viewableItems[0].index !== undefined &&
//       viewableItems[0].index !== null
//     ) {
//       setPaginationIndex(viewableItems[0].index % carouselData.length);
//     }
//   };

//   const viewabilityConfigCallbackPairs = useRef([
//     { viewabilityConfig, onViewableItemsChanged },
//   ]);

//   const onScroll = useAnimatedScrollHandler({
//     onScroll: (e) => {
//       x.value = e.contentOffset.x;
//     },
//     onMomentumEnd: (e) => {
//       offSet.value = e.contentOffset.x;
//     },
//   });

//   const loadMoreData = () => {
//     const newData = data.map((item) => ({
//       key: item.key + carouselData.length,
//       image: item.image,
//     }));
//     setCarouselData([...carouselData, ...newData]);
//   };

//   useDerivedValue(() => {
//     scrollTo(ref, offSet.value, 0, true);
//   });

//   useEffect(() => {
//     if (autoplay) {
//       intervalRef.current = setInterval(() => {
//         offSet.value = offSet.value + width;
//       }, interval);
//     } else {
//       clearInterval(intervalRef.current);
//     }

//     return () => {
//       clearInterval(intervalRef.current);
//     };
//   }, [autoplay, interval, offSet, width]);

//   return (
//     <View>
//       <Animated.FlatList
//         onScrollBeginDrag={() => {
//           clearInterval(intervalRef.current);
//         }}
//         onScrollEndDrag={() => {
//           if (autoplay) {
//             intervalRef.current = setInterval(() => {
//               offSet.value = offSet.value + width;
//             }, interval);
//           }
//         }}
//         ref={ref}
//         data={carouselData}
//         keyExtractor={(item) => `list_item${item.key}`}
//         renderItem={({ item, index }) => (
//           <RenderItem item={item} index={index} x={x} />
//         )}
//         onScroll={onScroll}
//         style={{ height: width, flexGrow: 0 }}
//         horizontal
//         pagingEnabled
//         bounces={false}
//         scrollEventThrottle={16}
//         showsHorizontalScrollIndicator={false}
//         viewabilityConfigCallbackPairs={viewabilityConfigCallbackPairs.current}
//         onEndReachedThreshold={0.5}
//         onEndReached={loadMoreData}
//       />
//       <Pagination
//         currentIndex={paginationIndex}
//         totalItems={carouselData.length}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   image: {
//     width: '95%',
//     height: '100%',
//     alignSelf: 'center',
//     resizeMode: 'contain',
//   },
//   pageContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     bottom: 165,
//   },
//   dotStyle: {
//     backgroundColor: 'white',
//     height: 9,
//     width: 16,
//     marginHorizontal: 4,
//     borderRadius: 10,
//   },
//   dotOpacity: {
//     backgroundColor: 'white',
//     height: 8,
//     width: 8,
//     marginHorizontal: 4,
//     borderRadius: 10,
//     opacity: 0.5,
//   },
// });

// export default Carousel;

import React, {useEffect, useRef, useState} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  useWindowDimensions,
  ViewToken,
} from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  scrollTo,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

interface DataItem {
  key: number;
  image: any;
}

const DATA: DataItem[] = [
  {
    key: 0,
    image: require('./assets/Image_1.jpeg'),
  },
  {
    key: 1,
    image: require('./assets/Image_2.jpeg'),
  },
  {
    key: 2,
    image: require('./assets/Image_3.jpeg'),
  },
  {
    key: 3,
    image: require('./assets/Image_4.jpeg'),
  },
  {
    key: 4,
    image: require('./assets/Image_5.jpeg'),
  },
  {
    key: 5,
    image: require('./assets/Image_6.jpeg'),
  },
];

const RenderItem: React.FC<{ item: DataItem; index: number; x: Animated.SharedValue<number> }> = ({ item, index, x }) => {
  const {width} = useWindowDimensions();
  const animatedStyle = useAnimatedStyle(() => {
    const opacityStyle = interpolate(
      x.value,
      [(index - 1) * width, index * width, (index + 1) * width],
      [0, 1, 0],
      Extrapolation.CLAMP,
    );
    return {
      opacity: withTiming(opacityStyle, { duration: 100 }),
    };
  });
  return (
    <View style={{width: width, height: width / 1.5}}>
      <Animated.Image
        source={item.image}
        style={[styles.image, animatedStyle]}
      />
    </View>
  );
};

const Pagination: React.FC<{ currentIndex: number }> = ({ currentIndex }) => {
  return (
    <View style={styles.pageContainer}>
      {DATA.map((_, index) => {
        return (
          <View
            key={index}
            style={currentIndex == index ? styles.dotStyle : styles.dotOpacity}
          />
        );
      })}
    </View>
  );
};

function App(): React.JSX.Element {
  const {width} = useWindowDimensions();
  const [paginationIndex, setPaginationIndex] = useState(0);
  const [data, setData] = useState(DATA);
  const x = useSharedValue(0);
  const ref = useAnimatedRef<Animated.FlatList<any>>();
  const interval = useRef<NodeJS.Timeout>();
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const offSet = useSharedValue(0);

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 50,
  };

  const onViewableItemsChanged = ({
    viewableItems,
  }: {
    viewableItems: ViewToken[];
  }) => {
    if (
      viewableItems.length > 0 &&
      viewableItems[0].index !== undefined &&
      viewableItems[0].index !== null
    ) {
      setPaginationIndex(viewableItems[0].index % DATA.length);
    }
  };

  const viewabilityConfigCallbackPairs = useRef([
    {viewabilityConfig, onViewableItemsChanged},
  ]);

  const onScroll = useAnimatedScrollHandler({
    onScroll: e => {
      x.value = e.contentOffset.x;
    },
    onMomentumEnd: e => {
      offSet.value = e.contentOffset.x;
    },
  });

  const loadMoreData = () => {
    const newData = DATA.map(item => ({
      key: item.key + data.length,
      image: item.image,
    }));
    setData([...data, ...newData]);
  };

  useDerivedValue(() => {
    scrollTo(ref, offSet.value, 0, true);
  });

  useEffect(() => {
    if (isAutoPlay) {
      interval.current = setInterval(() => {
        offSet.value = offSet.value + width;
      }, 3000);
    } else {
      clearInterval(interval.current);
    }

    return () => {
      clearInterval(interval.current);
    };
  }, [isAutoPlay, offSet, width]);

  return (
    <SafeAreaView style={styles.container}>
      <Animated.FlatList
        onScrollBeginDrag={() => {
          setIsAutoPlay(false);
        }}
        onScrollEndDrag={() => {
          setIsAutoPlay(true);
        }}
        ref={ref}
        data={data}
        keyExtractor={item => `list_item${item.key}`}
        renderItem={({item, index}) => (
          <RenderItem item={item} index={index} x={x} />
        )}
        onScroll={onScroll}
        style={{height: width, flexGrow: 0}}
        horizontal
        pagingEnabled
        bounces={false}
        scrollEventThrottle={16}
        showsHorizontalScrollIndicator={false}
        viewabilityConfigCallbackPairs={viewabilityConfigCallbackPairs.current}
        onEndReachedThreshold={0.5}
        onEndReached={loadMoreData}
      />
      <Pagination currentIndex={paginationIndex} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1014',
  },
  image: {
    width: '95%',
    height: '100%',
    alignSelf: 'center',
    resizeMode: 'contain',
  },
  pageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    bottom: 165,
  },
  dotStyle: {
    backgroundColor: 'white',
    height: 9,
    width: 16,
    marginHorizontal: 4,
    borderRadius: 10,
  },
  dotOpacity: {
    backgroundColor: 'white',
    height: 8,
    width: 8,
    marginHorizontal: 4,
    borderRadius: 10,
    opacity: 0.5,
  },
});

export default App;
