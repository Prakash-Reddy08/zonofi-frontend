import _ from 'lodash';
import { getToday } from '../../Events';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Divider } from 'react-native-paper';
import { EntityType } from '@zonofi/seller-store';
import { Colors } from '../colors';
import { PaymentTimelineItem } from './PaymentTimelineItem';
import OnHoverScrollContainer from '../../CustomScrollDiv';

export interface TimeLineProps {
  getEvents: any;
  workSpaceId: string;
  entityTypes?: EntityType[];
  headerText?: string;
  lastRefreshedDateTime?: number;
  events: any;
}

export const TimeLine: React.FC<TimeLineProps> = ({
  getEvents,
  workSpaceId,
  entityTypes,
  headerText,
  lastRefreshedDateTime,
  events,
}) => {
  const [data, setData] = useState([]);
  const [pageNo, setPageNo] = useState(1);
  const [stopFetching, setStopFetching] = useState(false);

  useEffect(() => {
    if (workSpaceId) {
      getEventsFromServer();
    }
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

  const getEventsFromServer = async () => {
    const response = await getEvents({
      workspaceId: workSpaceId,
      pageNo,
      startDate: getToday().id,
    });
    if (!response?.payload?.length) {
      setStopFetching(true);
    }
  };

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
    <View style={styles.container}>
      <Text style={styles.headingText}>{headerText}</Text>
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
