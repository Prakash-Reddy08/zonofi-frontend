import { getToday } from '../../Events';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Divider } from 'react-native-paper';
import { Colors } from '../colors';
import { TimelineItem } from './TimelineItem';
import moment from 'moment';
import { EntityType } from '@zonofi/seller-store';
import _ from 'lodash';
import OnHoverScrollContainer, {
  ClassnameWrapper,
} from '../../CustomScrollDiv';

export interface TimeLineProps {
  getEvents: any;
  workSpaceId: string;
  lastRefreshedDateTime?: number;
  events: any;
  entityTypes?: EntityType[];
  selectedPrincipal?: string;
  workspaceObject: {};
}

export const TimeLine: React.FC<TimeLineProps> = ({
  getEvents,
  workSpaceId,
  lastRefreshedDateTime,
  events,
  entityTypes,
  selectedPrincipal,
  workspaceObject,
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
          ? eventValues?.filter(
              (x) =>
                entityTypes.includes(x.entity) && x.workspaceId === workSpaceId
            )
          : eventValues?.filter((x) => x.workspaceId === workSpaceId)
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
      <Text style={styles.headingText}>Live Feed</Text>
      <Divider style={styles.divider} />
      {/* <OnHoverScrollContainer
        className={undefined}
        style={{ rightPosition: '-6px', height: '95vh' }}
      > */}
      <ClassnameWrapper>
        <View style={{ height: '95vh' }}>
          <FlatList
            data={data}
            renderItem={({ item }) => (
              <TimelineItem item={item} selectedPrincipal={selectedPrincipal} />
            )}
            onEndReached={onFetchNewData}
            extraData={data}
          />
        </View>
      </ClassnameWrapper>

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
