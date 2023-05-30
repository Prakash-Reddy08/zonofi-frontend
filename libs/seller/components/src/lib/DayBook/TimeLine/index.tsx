import _ from 'lodash';
import moment from 'moment';
import React, { useContext, useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Divider } from 'react-native-paper';
import { Colors } from '../colors';
import { PaymentTimelineItem } from './PaymentTimelineItem';
import OnHoverScrollContainer from '../../CustomScrollDiv';
import {
  getDayBookLastRefreshedDateTime,
  useAppSelector,
  useLazyGetEventsQuery,
  getEvents,
  EntityType,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

export interface TimeLineProps {
  workSpaceId: string;
  entityTypes?: EntityType[];
  headerText?: string;
}

export const TimeLine: React.FC<TimeLineProps> = ({
  workSpaceId,
  entityTypes,
  headerText,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [data, setData] = useState([]);
  const [pageNo, setPageNo] = useState(1);
  const [stopFetching, setStopFetching] = useState(false);

  const lastRefreshedDateTime = useAppSelector(getDayBookLastRefreshedDateTime);
  const events = useAppSelector(getEvents);
  const [fetchEvents, response] = useLazyGetEventsQuery();

  useEffect(() => {
    fetchEvents({
      workspaceId: workSpaceId,
      params: {
        startDate: moment().format('MM-DD-YYYY'),
        pageNo: pageNo,
      },
    });
  }, [workSpaceId, pageNo]);

  useEffect(() => {
    if (!_.isUndefined(events) && !_.isEmpty(events)) {
      const eventValues: any = _.flatten(Object.values(events));
      const notifications = applyReadNotification(
        !_.isUndefined(entityTypes)
          ? eventValues?.filter((x) => entityTypes.includes(x.entity))
          : eventValues
      );
      setData(notifications);
    }
  }, [events]);

  useEffect(() => {
    if (!response?.data?.length) {
      setStopFetching(true);
    }
  }, [response?.data]);

  const applyReadNotification = (data: any) => {
    return data?.map((item) => ({
      ...item,
      isRead: moment(lastRefreshedDateTime).diff(item?.date) < 0,
    }));
  };

  const onFetchNewData = () => {
    if (!stopFetching) {
      setPageNo(pageNo + 1);
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.dropDown.background,
        },
      ]}
    >
      <Text style={[styles.headingText, { color: theme.text.primary }]}>
        {headerText}
      </Text>
      <Divider style={styles.divider} />
      <OnHoverScrollContainer
        className={undefined}
        style={{ rightPosition: '-6px', height: '97%' }}
      >
        <FlatList
          data={data}
          renderItem={({ item }) => <PaymentTimelineItem item={item} />}
          onEndReached={onFetchNewData}
          extraData={data}
        />
      </OnHoverScrollContainer>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 6,
    height: '100%',
    width: '28%',
    backgroundColor: Colors.zonoPrimaryDark,
    padding: '1%',
  },
  headingText: {
    color: Colors.zonoWhite,
    fontSize: 14,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
  },
  divider: {
    borderColor: Colors.zonoMidnightSkyBackground,
    borderWidth: 1,
    marginVertical: '1%',
  },
});
