import { isWeb } from '@zonofi/shared';
import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  ActivityIndicator,
  FlatList,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { ThreadListItem, ThreadSearchList } from '@zonofi/seller-threads-stack';
import { Conversation, ChatHeader } from '@zonofi/seller-chats-stack';
import LinearGradient from 'react-native-linear-gradient';
import { colors } from '@zonofi/shared';
import {
  useLazyGetThreadsQuery,
  getAllThreads,
  useAppSelector,
  getThreadById,
  getUserData,
  getSelectedChannel,
  useLazyGetChannelMembersQuery,
  dispatch,
  updateThread,
} from '@zonofi/seller-rtk-store';

interface ThreadsContainerProps {
  setForwardModal: any;
  setOpenDetails: (state: boolean) => void;
  navigate?: () => void;
  channelID: string;
  navigateToChannelDetailsScreen: () => void;
  navigateToThreadsDetailsScreen: (id: string) => void;
}

const ThreadsContainer: React.FC<ThreadsContainerProps> = ({
  setForwardModal,
  setOpenDetails,
  navigateToChannelDetailsScreen,
  channelID,
  navigate,
  navigateToThreadsDetailsScreen,
}) => {
  const [threadSearch, setThreadSearch] = useState('');
  const [pageNumberCurrent, setPageNumberCurrent] = useState(1);
  const [fetchThreadsList, response] = useLazyGetThreadsQuery();
  const threadsList = useAppSelector(getAllThreads);
  const user = useAppSelector(getUserData);
  const selectedChannel = useAppSelector(getSelectedChannel);
  const channel = getThreadById(selectedChannel.id);

  const [fetchChannelMembers, channelResponse] =
    useLazyGetChannelMembersQuery();

  useEffect(() => {
    fetchThreadsList(pageNumberCurrent);
  }, [pageNumberCurrent]);

  useEffect(() => {
    if (channelID) {
      // fetchChannelMembers({
      //   id: channelID,
      // });
    }
  }, [channelID]);

  useEffect(() => {
    dispatch(updateThread(channelResponse?.data));
  }, [channelResponse]);

  const handleKeyDown = (e: any) => {
    if (e.nativeEvent.key === 'Enter') {
      setThreadSearch(threadSearch);
    }
  };

  const renderFooter = () => {
    return response?.isLoading ? (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#1ebf7e" />
      </View>
    ) : null;
  };

  const handleLoadMore = () => {
    setPageNumberCurrent(pageNumberCurrent + 1);
  };

  const renderThreadChannels = ({ item, index }: any) => {
    return (
      <View>
        {item && (
          <View style={styles.mainContainerThread}>
            <ThreadListItem
              key={item?.id}
              thread={item}
              navigateToThreadsDetailsScreen={navigateToThreadsDetailsScreen}
            />
            {isWeb() ? (
              <>
                {item?.id === channelID && (
                  <Text style={styles.selectedThreadShow} />
                )}
                {index === 0 && !channelID && (
                  <Text style={styles.selectedThreadShow} />
                )}
              </>
            ) : (
              <></>
            )}
          </View>
        )}
      </View>
    );
  };

  const renderChatComponent = () => {
    if (isWeb()) {
      return (
        <LinearGradient
          colors={[
            colors.darkGunmetal.color,
            colors.backgroundLinearGradient.secondColor,
          ]}
          start={{ y: 0.0, x: 0.0 }}
          end={{ y: 1.0, x: 0.0 }}
          style={styles.linearGradStyle}
        >
          {channel && (
            <>
              <ChatHeader
                channel={channel}
                navigateToChannelDetailsScreen={() => {
                  navigateToChannelDetailsScreen();
                  setOpenDetails(true);
                }}
                // navigateToChannelDetailsScreen={navigateToChannelDetailsScreen}
              />
              <Conversation
                user={user}
                channelItem={channel}
                setForwardModal={setForwardModal}
              />
            </>
          )}
        </LinearGradient>
      );
    }
  };
  const headerSearchForWeb = () => {
    if (isWeb()) {
      return (
        <>
          <View style={styles.inputView}>
            <TextInput
              style={[
                threadsList?.length > 0
                  ? styles.textINputWithThread
                  : styles.textINputWithoutThread,
              ]}
              onChangeText={setThreadSearch}
              value={threadSearch}
              placeholder={'Search'}
              placeholderTextColor="#9295a5"
              onKeyPress={handleKeyDown}
            />
            {!threadSearch ? (
              <Icon
                type="entypo"
                onPress={() => handleKeyDown}
                name="magnifying-glass"
                color="#9295a5"
                size={19}
                style={[
                  threadsList?.length > 0
                    ? styles.threadSearchIconWithThreadPresent
                    : styles.threadSearchIconNoThreadPresent,
                ]}
              />
            ) : (
              <Icon
                type="entypo"
                onPress={() => setThreadSearch('')}
                name="cross"
                color="#9295a5"
                size={19}
                style={[
                  threadsList?.length > 0
                    ? styles.threadSearchIconWithThreadPresent
                    : styles.threadSearchIconNoThreadPresent,
                ]}
              />
            )}
          </View>
          <Text></Text>
        </>
      );
    }
  };
  return (
    <View style={styles.mainView}>
      <View style={{ width: isWeb() ? '30%' : '100%' }}>
        <View style={{ height: isWeb() ? 77 : 10 }}>
          {headerSearchForWeb()}
        </View>
        {threadSearch ? (
          <ThreadSearchList
            threadSearch={threadSearch}
            setThreadSearch={setThreadSearch}
          />
        ) : (
          <FlatList
            data={
              threadsList.filter(
                (x) => x?.id !== undefined && x.channelType === 'TH'
              ) ?? []
            }
            keyExtractor={(item, index) => `key-${item?.id}`}
            renderItem={renderThreadChannels}
            ListFooterComponent={renderFooter}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.5}
            showsHorizontalScrollIndicator={false}
          />
        )}
      </View>
      {renderChatComponent()}
      {/* <LinearGradient
        colors={[
          colors.darkGunmetal.color,
          colors.backgroundLinearGradient.secondColor,
        ]}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 1.0, x: 0.0 }}
        style={styles.linearGradStyle}
      >
        {channel && (
          <>
            <ChatHeader
              channel={channel}
              // navigateToChannelDetailsScreen={() => {
              //   navigateToChannelDetailsScreen();
              //   // setOpenDetails(true);
              // }}
              navigateToChannelDetailsScreen={navigateToChannelDetailsScreen}
            />
            <Conversation
              user={user}
              channelItem={channel}
              setForwardModal={setForwardModal}
            />
          </>
        )}
      </LinearGradient> */}
    </View>
  );
};

const styles = StyleSheet.create({
  mainView: {
    flexDirection: 'row',
    height: '100%',
  },
  loader: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 100,
    marginTop: -34,
  },

  threadSearchIconWithThreadPresent: {
    backgroundColor: 'transparent',
    position: 'absolute',
    right: 19,
    top: 7.5,
  },

  threadSearchIconNoThreadPresent: {
    backgroundColor: 'transparent',
    marginLeft: -33,
    marginTop: 7,
  },
  threadHeaderWeb: {
    color: '#ffffff',
    fontWeight: 400,
    position: 'relative',
    height: 24,
    // fontWeight: 'bold',
    font: 'normal normal 600 20px/25px Fira Sans',
    top: 20,
    justifyContent: 'center',
    alignContent: 'center',
    alignSelf: 'center',
  },
  inputView: {
    flexDirection: 'row',
    top: 30,
    justifyContent: 'center',
  },
  mainContainerThread: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  selectedThreadShow: {
    backgroundColor: '#64C280',
    width: 3,
    height: 49,
    marginTop: 2,
    position: 'relative',
  },
  textINputWithThread: {
    color: 'white',
    // border: '2px solid rgb(52, 53, 62)',
    justifyContent: 'center',
    border: '1px solid #34353E',
    borderRadius: 6,
    height: '35px',
    width: '92%',
    padding: 10,
  },
  textINputWithoutThread: {
    color: 'white',
    border: '2px solid rgb(52, 53, 62)',
    justifyContent: 'center',
    //Todo
    // border: '1px solid #34353E',
    borderRadius: 6,
    height: '35px',
    width: '43.4%',
    padding: 12,
  },
  viewSwitcher: {
    display: 'flex',
    justifyContent: 'space-around',
    width: '100%',
    height: '8%',
    backgroundColor: '#2D2F39',
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  viewSwitcherIcon: {
    borderRadius: 6,
    width: '50%',
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    color: '#FFFFFF',
  },
  linearGradStyle: {
    width: '73%',
    marginTop: '-6.5%',
    height: '101%',
    backgroundColor: 'black',
  },
});
export default ThreadsContainer;
