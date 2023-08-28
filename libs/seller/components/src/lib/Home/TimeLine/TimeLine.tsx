import React, {
  MutableRefObject,
  useContext,
  useEffect,
  useState,
} from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Divider } from 'react-native-paper';
// import { TimelineItem } from './TimelineItem';
import moment from 'moment';
import { useLazyGetEventsQuery, EntityType } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { ThemeContext } from '@zonofi/shared';
import { SVGS } from '../../Assets';
import { TimelineItem } from './TimelineItem';

export interface TimeLineProps {
  getEvents?: any;
  workSpaceId: string;
  lastRefreshedDateTime?: number;
  events?: any;
  entityTypes?: EntityType[];
  selectedPrincipal?: string;
  workspaceObject: {};
  height?: string;
  tourRef?: MutableRefObject<any>;
}

export const TimeLine: React.FC<TimeLineProps> = ({
  workSpaceId,
  lastRefreshedDateTime,
  entityTypes,
  selectedPrincipal,
  workspaceObject,
  events,
  height,
  tourRef,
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
    if ( response.isSuccess && (_.isEmpty(response.data))) {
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
          backgroundColor: theme.dropDown.background,
          height: height ? height : '100vh',
        },
      ]}
      ref={tourRef}
    >
      <Text style={[styles.headingText, { color: theme.text.primary }]}>
        Your feed
      </Text>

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
        <View style={[styles.noFeedContainer]}>
          <Divider style={[styles.divider, { borderColor: '#ddd' }]} />
          <View style={styles.feedAndTextView}>
            <img
              src={
                theme.enableEdit
                  ? SVGS.EmptyFeedDarkTheme
                  : SVGS.EmptyFeedLightTheme
              }
              style={styles.noFeedIcon}
            />
            <Text style={[{ color: theme.text.primary }, styles.noFeedHeader]}>
              No notification
            </Text>

            <Text style={styles.noFeedText}>
              you don’t have any notification at this time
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
    marginTop: '8px',
    marginBottom: '1%',
    marginLeft: '1%',
    marginRight: '1%',
    padding: '1%',
    paddingBottom: '1%',
    paddingTop: '3%',
  },
  headingText: {
    fontSize: 14,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
  },
  divider: {
    borderWidth: 1,
    marginTop: '1%',
    width: '102%',
  },
  noFeedText: {
    color: '#808285',
    fontSize: 12,
    fontFamily: 'Fira Sans',
    fontWeight: '400',
    paddingTop: '5px',
  },
  noFeedHeader: {
    fontSize: 18,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    paddingTop: '16px',
    paddingLeft: '16px',
  },
  noFeedIcon: {
    height: 80,
    width: 80,
  },
  feedAndTextView: {
    paddingTop: '30%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  noFeedContainer: {
    alignItems: 'center',
    height: '100%',
  },
  horizontalLine: {
    height: 2,
    backgroundColor: '#292933',
    marginBottom: 20,
  },
});
