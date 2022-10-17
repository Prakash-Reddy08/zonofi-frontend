import React, { memo, useRef } from 'react';
import { Text, View, Animated } from 'react-native';
import { useTheme } from 'react-native-paper';
import moment from 'moment';

import EStyleSheet from 'react-native-extended-stylesheet';

const Item = (props) => {
  const theme = useTheme() as any;

  const { fonts } = theme;
  const { id, date, weekdayShort, renderEvents, events, noNotificationIndex } =
    props;

  const fadeAnim = useRef(new Animated.Value(0)).current;

  const fadeIn = () => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      delay: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };

  const fadeOut = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      // delay: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };

  const isActive = id === moment().format('MM-DD-YYYY');
  const selectedClass = isActive ? styles.selectedMobileDate : {};

  if (Array.isArray(noNotificationIndex) && noNotificationIndex.includes(id)) {
    fadeIn();
  } else {
    fadeOut();
  }

  const eventOpacity = events?.[id] ? 1 : 0;

  return (
    <View key={id} style={[styles.itemMobile]}>
      <View style={styles.sideBar}>
        <View style={[styles.titleViewMobile, selectedClass]}>
          <Text style={[styles.titleMobile, fonts.regular]}>
            {weekdayShort.toUpperCase()}
          </Text>
          <Text style={[styles.titleMobileDate, fonts.semiBold]}>{date}</Text>
        </View>
      </View>
      <Animated.View
        style={{ marginTop: 15, flex: 1, opacity: eventOpacity || fadeAnim }}
      >
        {renderEvents(id, noNotificationIndex)}
      </Animated.View>
    </View>
  );
};

const styles = EStyleSheet.create({
  itemMobile: {
    flexDirection: 'row',
    flex: 1,
  },
  sideBar: {
    width: '65rem',
    // flex: 0.18,
    backgroundColor: '#262831',
    marginBottom: -1,
  },
  titleViewMobile: {
    marginTop: 16,
    alignSelf: 'flex-end',
    width: 35,
    height: 47,
    borderRadius: 4,
    justifyContent: 'center',
    marginRight: 8,
  },
  titleMobile: {
    color: '#fff',
    fontSize: 9,
    textAlign: 'center',
    marginBottom: -8,
  },
  titleMobileDate: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
  },
  selectedMobileDate: {
    backgroundColor: '#4a4c58',
    borderRadius: 4,
  },
});

const preventReRender = (prevProps, nextProps) => {
  const isSameEventCount = prevProps.eventCount === nextProps.eventCount;
  return isSameEventCount && nextProps.eventCount > 0;
};

export default memo(Item, preventReRender);
