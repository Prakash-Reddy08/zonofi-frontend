import React, { useContext, useEffect, useState } from 'react';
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
import { ThemeContext } from '@zonofi/shared';
import { PNGS, SVGS } from '../../Assets';

export interface TimeLineProps {
  getEvents?: any;
  workSpaceId: string;
  lastRefreshedDateTime?: number;
  events?: any;
  entityTypes?: EntityType[];
  selectedPrincipal?: string;
  workspaceObject: {};
  height?: string;
}

export const TimeLine: React.FC<TimeLineProps> = ({
  workSpaceId,
  lastRefreshedDateTime,
  entityTypes,
  selectedPrincipal,
  workspaceObject,
  events,
  height,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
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
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.feed.background,
          height: height ? height : '100vh',
        },
      ]}
    >
      <Text style={[styles.headingText, { color: theme.text.primary }]}>
        Feeds
      </Text>
      {/* <Divider style={styles.divider} /> */}
      {/* <OnHoverScrollContainer
        className={undefined}
        style={{ rightPosition: '-6px', height: '95vh' }}
      > */}
      {/* <ClassnameWrapper> */}
      {data && (
        <FlatList
          data={data}
          renderItem={({ item }) => (
            <TimelineItem item={item} selectedPrincipal={selectedPrincipal} />
          )}
          onEndReached={onFetchNewData}
          extraData={data}
        />
      )}
      {_.isEmpty(data) && (
        <View
          style={{
            alignItems: 'center',
            height: '100%',
            backgroundColor: theme.feed.background,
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
              src={
                theme.enableEdit
                  ? SVGS.EmptyFeedDarkTheme
                  : SVGS.EmptyFeedLightTheme
              }
              style={{
                height: 80,
                width: 80,
                color: theme.text.primary,
              }}
            />
            <Text
              style={{
                color: theme.text.primary,
                fontSize: 18,
                fontFamily: 'Fira Sans',
                fontWeight: '400',
                paddingTop: '10px',
              }}
            >
              No feeds
            </Text>

            <Text
              style={{
                color: '#808285',
                fontSize: 12,
                fontFamily: 'Fira Sans',
                fontWeight: '400',
                paddingTop: '5px',
              }}
            >
              You don't have any feeds at this time
            </Text>
          </View>
        </View>
      )}
      {/* </ClassnameWrapper> */}

      {/* </OnHoverScrollContainer> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 6,
    width: '100%',
    margin: '1%',
    padding: '1%',
    paddingBottom: '3%',
    paddingTop: '3%',
  },
  headingText: {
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
