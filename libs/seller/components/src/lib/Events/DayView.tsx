import React, { useRef, useState } from 'react';
import { Pressable, FlatList } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import { isWeb } from '@zonofi/seller-helpers';
import Item from './Item';

import { getToday, populateDates } from './util';

const isWebPlatform = isWeb();

const DayView = (props) => {
  const [arrowOpacity, setArrowOpacity] = useState(0);
  const { events, fetchNewData, renderEvents, noNotificationIndex } = props;

  const flatListRef = useRef(null);

  const getDatesData = () => {
    const dateArray = Object.keys(events);
    const startDate = getToday().id;
    const endDate = dateArray?.length
      ? dateArray[dateArray.length - 1]
      : getToday().id;
    return populateDates(endDate, startDate);
  };

  const renderItem = ({ item }) => (
    <Item
      {...item}
      events={events}
      renderEvents={renderEvents}
      eventCount={events?.[item.id] ? events[item.id].length : 0}
      noNotificationIndex={noNotificationIndex}
    />
  );

  const scrollToIndex = () => {
    flatListRef.current.scrollToIndex({ animated: true, index: 0 });
  };

  // The below commented code was causing slow rerendering of Flatlist
  // Todo: Check for optimizations to enable animation on scrollToTop icon
  const checkInterval = (a, b) => (a > b ? a - b : b - a);

  const onScroll = (e) => {
    let contentOffset = e.nativeEvent.contentOffset.y;
    contentOffset = contentOffset > 400 ? 400 : contentOffset;
    const opacity = contentOffset / 400;
    if (checkInterval(opacity, arrowOpacity) > 0.1) {
      let calculatedOpacity = opacity < 0.1 ? 0 : opacity;
      calculatedOpacity = calculatedOpacity > 0.9 ? 1 : calculatedOpacity;
      setArrowOpacity(calculatedOpacity);
    }
  };

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 50,
  };

  return (
    <>
      <FlatList
        onScroll={onScroll}
        data={getDatesData()}
        ref={flatListRef}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        onEndReached={fetchNewData}
        onViewableItemsChanged={props.onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        showsVerticalScrollIndicator={false}
      />
      <Pressable
        onPress={scrollToIndex}
        style={[styles.scrollToTop, { opacity: arrowOpacity }]}
      >
        <Icon
          type="antdesign"
          style={styles.scrollToTopIcon}
          name="arrowup"
          size={20}
          color="#fff"
        />
      </Pressable>
    </>
  );
};

const styles = EStyleSheet.create({
  scrollToTop: {
    height: 30,
    width: 30,
    borderRadius: 30,
    backgroundColor: '#e85b49',
    position: 'absolute',
    right: 10,
    bottom: 20,
  },
  scrollToTopIcon: {
    // backgroundColor: 'blue',
    height: 30,
    width: 30,
    textAlignVertical: 'center',
    marginTop: isWebPlatform ? 3 : undefined,
    textAlign: 'center',
    justifyContent: 'center',
  },
});

// YKS - Avoiding implicit checks for this view
// const preventReRender = (prevProps, nextProps) => {
//   return Object.keys(prevProps.events).length === Object.keys(nextProps.events).length;
// }

export default DayView;
