import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Divider } from 'react-native-paper';
import { Colors } from '../colors';
import { TimelineItem } from './TimelineItem';
import moment from 'moment';
import {
  useLazyGetEventsQuery,
  EntityType,
  useAppSelector,
  getEvents,
} from '@zonofi/seller-rtk-store';

import _ from 'lodash';
import OnHoverScrollContainer, {
  ClassnameWrapper,
} from '../../CustomScrollDiv';
import { PNGS } from '../../Assets';

export interface TimeLineProps {
  getEvents?: any;
  workSpaceId: string;
  lastRefreshedDateTime?: number;
  events?: any;
  entityTypes?: EntityType[];
  selectedPrincipal?: string;
  workspaceObject: {};
}

export const TimeLine: React.FC<TimeLineProps> = ({
  workSpaceId,
  lastRefreshedDateTime,
  entityTypes,
  selectedPrincipal,
  workspaceObject,
  events,
}) => {
  const [data, setData] = useState([]);
  const [pageNo, setPageNo] = useState(1);
  const [fetchEvents, response] = useLazyGetEventsQuery();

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
          ? eventValues?.filter(
              (x) =>
                entityTypes.includes(x.entity) && x.workspaceId === workSpaceId
            )
          : eventValues
      );
      setData(notifications);
    }
  }, [events]);

  const getEventsFromServer = async () => {
    await fetchEvents({
      workspaceId: workSpaceId,
      params: {
        startDate: moment().format('MM-DD-YYYY'),
        pageNo: pageNo,
      },
    });
  };

  useEffect(() => {
    if (_.isEmpty(response.data)) {
      setStopFetching(true);
    }
  }, [response]);

  const applyReadNotification = (data: any) => {
    console.log('events47', data);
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
      <Text style={styles.headingText}>Feeds</Text>
      <Divider style={styles.divider} />

      {/* <OnHoverScrollContainer
        className={undefined}
        style={{ rightPosition: '-6px', height: '95vh' }}
      > */}
      {/* {data ? (
        <ClassnameWrapper>
          <FlatList
            data={data}
            renderItem={({ item }) => (
              <TimelineItem item={item} selectedPrincipal={selectedPrincipal} />
            )}
            onEndReached={onFetchNewData}
            extraData={data}
          />
        </ClassnameWrapper>
      ) : ( */}
      <View
        style={{
          alignItems: 'center',
          backgroundColor: 'white',
          height: '100%',
        }}
      >
        <View
          style={{
            paddingTop: '35%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <img
            src={PNGS.EmptyFeed}
            style={{
              height: 80,
              width: 80,
            }}
          />
          <Text
            style={{
              color: Colors.zonoBlack,
              fontSize: 14,
              fontFamily: 'Fira Sans',
              fontWeight: '400',
            }}
          >
            You don't have any feeds at this time
          </Text>
        </View>
      </View>
      {/* )} */}

      {/* </OnHoverScrollContainer> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 6,
    height: '100vh',
    width: '100%',
    backgroundColor: Colors.darkGunMetal,
    margin: '1%',
    padding: '1%',
    paddingBottom: '3%',
    paddingTop: '3%',
  },
  headingText: {
    color: Colors.white,
    fontSize: 14,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
  },
  divider: {
    borderColor: Colors.onyx,
    borderWidth: 1,
    marginVertical: '1%',
    marginTop: '1%',
  },
});
