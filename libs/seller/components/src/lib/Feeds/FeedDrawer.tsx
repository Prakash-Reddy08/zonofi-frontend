import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Modal,
  StyleSheet,
  Text,
} from 'react-native';
import Drawer from 'react-modern-drawer';
import { useContext, useState } from 'react';
import { ThemeContext } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { View } from 'react-native';
import { FeedItem } from './FeedItem';
import { Divider } from 'react-native-paper';
import moment from 'moment';
import {
  getEvents,
  getHomePageLastRefreshedDateTime,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetEventsQuery,
} from '@zonofi/seller-rtk-store';
import _, { isEmpty } from 'lodash';
import { SVGS } from '../Assets';

interface FeedDrawer {
  open: boolean;
  onCloseDrawer: () => void;
}
export const FeedDrawer: React.FC<FeedDrawer> = ({ open, onCloseDrawer }) => {
  const { theme } = useContext(ThemeContext);
  const [isHovered, setIsHovered] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedLinkedWorkSpace = useAppSelector(getSelectedPrincipalAccount);
  const events = useAppSelector(getEvents);
  const [data, setData] = useState([]);
  const [pageNo, setPageNo] = useState(1);
  const [fetchEvents, response] = useLazyGetEventsQuery();
  const lastRefreshedDateTime = useAppSelector(
    getHomePageLastRefreshedDateTime
  );
  const [stopFetching, setStopFetching] = useState(false);

  const handlePressOut = () => setIsHovered(false);
  const handlePressIn = () => setIsHovered(true);

  useEffect(() => {
    if (open) {
      getEventsFromServer();
    }
  }, [open, pageNo]);

  useEffect(() => {
    if (!_.isUndefined(events) && !_.isEmpty(events)) {
      const eventValues: any = _.flatten(Object.values(events));
      const notifications = applyReadNotification(eventValues);
      setData(notifications);
    }
  }, [events]);

  const getEventsFromServer = async () => {
    await fetchEvents({
      workspaceId: workspaceId,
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
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={() => {
          setPageNo(1);
          onCloseDrawer();
        }}
        direction="right"
        style={{
          backgroundColor: theme.drawer.background,
          width: '30%',
          zIndex: 999999,
        }}
        overlayOpacity={0.2}
      >
        <View style={{ height: '100%', paddingHorizontal: 16 }}>
          <View style={styles.header}>
            <Text
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: 22,
              }}
            >
              Feeds
            </Text>
            <div
              onMouseEnter={handlePressIn}
              onMouseLeave={handlePressOut}
              onClick={() => {
                setPageNo(1);
                onCloseDrawer();
              }}
              style={{ cursor: 'pointer' }}
            >
              <Icon
                type={'entypo'}
                name={isHovered ? 'circle-with-cross' : 'cross'}
                size={35}
                color={'#C9CCD6CC'}
              />
            </div>
          </View>
          <Divider style={[styles.divider, { borderColor: '#ddd' }]} />
          {data?.length !== 0 && (
            <FlatList
              data={data}
              renderItem={({ item }) => (
                <FeedItem
                  onCloseDrawer={onCloseDrawer}
                  item={item}
                  selectedPrincipal={selectedLinkedWorkSpace?.spaceName}
                />
              )}
              onEndReached={onFetchNewData}
              onEndReachedThreshold={0.0001}
              ListFooterComponent={
                (response.isLoading || response.isFetching) && (
                  <ActivityIndicator size={'large'} color={'grey'} />
                )
              }
              extraData={data}
            />
          )}
          {isEmpty(data) && response.isLoading && (
            <ActivityIndicator
              size={'large'}
              color={'grey'}
              style={{ flex: 1 }}
            />
          )}
          {isEmpty(data) && !response.isLoading && (
            <View style={styles.feedAndTextView}>
              <Image
                source={{
                  uri: theme.enableEdit
                    ? SVGS.EmptyFeedDarkTheme
                    : SVGS.EmptyFeedLightTheme,
                }}
                style={styles.noFeedIcon}
              />
              <Text
                style={[{ color: theme.text.primary }, styles.noFeedHeader]}
              >
                No notification
              </Text>

              <Text style={styles.noFeedText}>
                you don’t have any notification at this time
              </Text>
            </View>
          )}
        </View>
      </Drawer>
    </Modal>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 45,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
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
  feedAndTextView: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  noFeedIcon: {
    height: 80,
    width: 80,
  },
});
