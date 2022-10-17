import React, { memo } from 'react';
import moment from 'moment';
import { Text, ScrollView } from 'react-native';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import LoadingOverlay from '../LoadingOverlay';
import { isWeb } from '@zonofi/seller-helpers';

const isWebPlatform = isWeb();

const SingleDayEvent = (props) => {
  const { selectedDate, isLoading, children, eventCount } = props;
  const theme = useTheme() as any;
  const { fonts } = theme;
  const isToday = selectedDate === moment().format('YYYY-MM-DD');

  let title;
  if (isToday) {
    title = 'TODAY';
  } else {
    title = moment(selectedDate).format('MMM DD, YYYY');
  }

  return (
    <>
      <Text style={[styles.eventsDate, fonts.regular]}>{title}</Text>
      {!!isLoading && eventCount === 0 && <LoadingOverlay />}
      {
        <ScrollView
          style={styles.eventsContainer}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      }
    </>
  );
};

const styles = EStyleSheet.create({
  eventsDate: {
    marginLeft: 20,
    marginBottom: 15,
    marginTop: isWebPlatform ? 26 : 16,
    color: '#fff',
    fontSize: 16,
    letterSpacing: 3.2,
  },
});

const preventReRender = (prevProps, nextProps) => {
  const isSameDay = prevProps.selectedDate === nextProps.selectedDate;
  const isSameEventCount = prevProps.eventCount === nextProps.eventCount;
  const isSameLoading = prevProps.isLoading === nextProps.isLoading;
  return isSameDay && isSameEventCount && isSameLoading;
};

export default memo(SingleDayEvent, preventReRender);
