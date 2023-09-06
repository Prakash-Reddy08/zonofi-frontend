import React, {
  MutableRefObject,
  useContext,
  useEffect,
  useState,
} from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Divider } from 'react-native-paper';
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
  tourRef?: MutableRefObject<any>;
}

export const TimeLine: React.FC<TimeLineProps> = ({
  workSpaceId,
  lastRefreshedDateTime,
  entityTypes,
  selectedPrincipal,
  workspaceObject,
  events,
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
    if (response.isSuccess && _.isEmpty(response.data)) {
      setStopFetching(true);
    }
  }, [response]);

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
      ref={tourRef}
    >
      <Text style={[styles.headingText, { color: theme.text.primary }]}>
        Your feed
      </Text>
      <Divider style={[styles.divider, { borderColor: '#ddd' }]} />

      {/* <OnHoverScrollContainer
        className={undefined}
        style={{ rightPosition: '-6px', height: '95vh' }}
      > */}
      {/* <ClassnameWrapper> */}
      {data?.length !== 0 && (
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
    padding: 15,
    flex: 1,
  },
  headingText: {
    fontSize: 14,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    marginBottom: 10,
  },
  divider: {
    borderWidth: 1,
    marginTop: '1%',
    marginBottom: '2%',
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
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  horizontalLine: {
    height: 2,
    backgroundColor: '#292933',
    marginBottom: 20,
  },
});
