import React, { memo } from 'react';
import { Text, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import moment from 'moment';

import EStyleSheet from 'react-native-extended-stylesheet';

const Item = (props) => {
  const theme = useTheme() as any;

  const { fonts } = theme;
  const { id, date, weekday, renderEvents } = props;

  return (
    <View style={styles.item}>
      <View style={styles.titleView}>
        <Text style={[styles.title, fonts.semiBold]}>{date}</Text>
        <Text style={[styles.title, fonts.regular]}>{weekday}</Text>
        {id === moment().format('MM-DD-YYYY') && (
          <Text style={[styles.todayText, fonts.semiBold]}> TODAY </Text>
        )}
      </View>
      {renderEvents(id)}
    </View>
  );
};

const styles = EStyleSheet.create({
  item: {
    marginTop: 15,
    marginLeft: 17,
  },
  titleView: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    marginRight: 5,
  },
  todayText: {
    fontSize: 12,
    color: '#ffffff',
    backgroundColor: '#e85b49',
    width: 64,
    height: 25,
    borderRadius: 6,
    marginLeft: 9,
    textAlign: 'center',
    paddingTop: 5,
  },
});

const preventReRender = (prevProps, nextProps) =>
  prevProps.eventCount === nextProps.eventCount;

export default memo(Item, preventReRender);
