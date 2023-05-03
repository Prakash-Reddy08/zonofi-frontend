// @ts-nocheck
import React, { useEffect, useState } from 'react';
import {
  View,
  TextInput,
  FlatList,
  Text,
  TouchableOpacity,
} from 'react-native';
import { connect } from 'react-redux';
import { ActivityIndicator, useTheme } from 'react-native-paper';

// removed seller store

// import {
//   userOperations,
//   threadOperations,
//   dispatch,
//   pubnubOperations,
// } from '@zonofi/seller-store';
import { isWeb } from '@zonofi/seller-helpers';
import EStyleSheet from 'react-native-extended-stylesheet';
import ThreadsItem from './ThreadsItem';
import Icon from 'react-native-easy-icon';
import ThreadSearchAll from '../ThreadSearch/ThreadSearchAll';
import CreateNewThread from '../Mobile/CreateNewThread';
import LinearGradient from 'react-native-linear-gradient';
// import '../ThreadSearch/searchThread.css';
import { useNavigation } from '@react-navigation/native';

const ThreadContainer = (props) => {
  const theme = useTheme();
  //@ts-ignore
  const { fonts, fontSize, colors } = theme;
  const [threadSearch, setThreadSearch] = useState('');
  const [isloading, setIsLoading] = useState(false);
  const [pageNumberCurrent, setPageNumberCurrent] = useState(1);

  // const {
  //   threadsData,
  //   user,
  //   onChannelPress,
  //   selectedthread,
  //   threadChannels,
  //   selectedChannelId,
  //   getThreadsFromServer,
  //   recentlyViewedChannelId,
  //   route,
  //   params,
  //   setStreachInput,
  // } = props;
  // const channelID = route?.params?.threadChannelID ?? '';

  // const navigation = useNavigation();

  // useEffect(() => {
  //   if (user?.id) {
  //     setIsLoading(true);
  //     const response = getThreadsFromServer({
  //       page: pageNumberCurrent,
  //     });
  //     if (response) {
  //       setIsLoading(false);
  //     }
  //   }
  // }, [pageNumberCurrent]);

  // const handleKeyDown = (e) => {
  //   if (e.nativeEvent.key === 'Enter') {
  //     setThreadSearch(threadSearch);
  //   }
  // };

  // const renderFooter = () => {
  //   return (
  //     isloading && (
  //       <View style={styles.loader}>
  //         <ActivityIndicator size="large" color="#1ebf7e" />
  //       </View>
  //     )
  //   );
  // };

  // const handleLoadMore = () => {
  //   setPageNumberCurrent(pageNumberCurrent + 1);
  // };

  // const renderThreadChannels = ({ item, index }) => {
  //   if (isWeb()) {
  //     return (
  //       <View>
  //         {item && (
  //           <View style={styles.mainContainerThread}>
  //             <ThreadsItem
  //               key={item?.id}
  //               threadObj={item}
  //               onChannelPress={onChannelPress}
  //               selectedthread={selectedthread}
  //               channelID={channelID}
  //             />
  //             {item?.id === selectedChannelId && (
  //               <Text style={styles.selectedThreadShow} />
  //             )}
  //             {index === 0 && !selectedChannelId && (
  //               <Text style={styles.selectedThreadShow} />
  //             )}
  //           </View>
  //         )}
  //       </View>
  //     );
  //   } else {
  //     return (
  //       <View style={{ marginTop: -10, marginBottom: 10 }}>
  //         {/* {threadsData.map((thread, i) => {
  //           return (
  //             <View>
  //               <ThreadsItem
  //                 key={i}
  //                 threadObj={thread}
  //                 onChannelPress={onChannelPress}
  //               />
  //             </View>
  //           );
  //         })} */}
  //       </View>
  //     );
  //   }
  // };

  // const headerSearchForWeb = () => {
  //   if (isWeb()) {
  //     return (
  //       <>
  //         <View style={styles.inputView}>
  //           <TextInput
  //             style={[
  //               fonts.regular,
  //               threadChannels?.length > 0
  //                 ? styles.textINputWithThread
  //                 : styles.textINputWithoutThread,
  //             ]}
  //             onChangeText={setThreadSearch}
  //             value={threadSearch}
  //             placeholder={'Search'}
  //             placeholderTextColor="#9295a5"
  //             onKeyPress={handleKeyDown}
  //           />
  //           {!threadSearch ? (
  //             <Icon
  //               type="entypo"
  //               onPress={() => handleKeyDown}
  //               name="magnifying-glass"
  //               color="#9295a5"
  //               size={19}
  //               style={[
  //                 threadChannels?.length > 0
  //                   ? styles.threadSearchIconWithThreadPresent
  //                   : styles.threadSearchIconNoThreadPresent,
  //               ]}
  //             />
  //           ) : (
  //             <Icon
  //               type="entypo"
  //               onPress={() => setThreadSearch('')}
  //               name="cross"
  //               color="#9295a5"
  //               size={19}
  //               style={[
  //                 threadChannels?.length > 0
  //                   ? styles.threadSearchIconWithThreadPresent
  //                   : styles.threadSearchIconNoThreadPresent,
  //               ]}
  //             />
  //           )}
  //         </View>
  //         {threadChannels?.length > 0 || threadSearch ? (
  //           ''
  //         ) : (
  //           <CreateNewThread />
  //         )}
  //       </>
  //     );
  //   }
  // };
  /// moved code of Layout here

  // useEffect(() => {
  //   let { recentlyViewedChannelId: id, threadsData } = props;
  //   if (threadsData && threadsData?.length && params.startsWith('/threads')) {
  //     const nowUtc = new Date().valueOf() * 10000;

  //     if (!channelID) {
  //       onChannelPress(threadsData[0]);

  //       dispatch(
  //         pubnubOperations.updateLastUnreadMessegeTimetoken({
  //           channelsId: threadsData[0]?.id,
  //           time: nowUtc,
  //         })
  //       );
  //     } else if ((id && !channelID) || (id && channelID && channelID !== id)) {
  //       //@ts-ignore
  //       let threads = threadsData ? threadOperations.getAllThreads() : [];
  //       let defaultThread = threads.filter(
  //         (channel) => channel?.id === channelID
  //       );

  //       dispatch(
  //         pubnubOperations.updateLastUnreadMessegeTimetoken({
  //           channelsId: defaultThread[0]?.id ?? threads[0]?.id,
  //           time: nowUtc,
  //         })
  //       );
  //       onChannelPress(defaultThread[0] ?? threads[0]);
  //     }
  //   }
  //   if (channelID && channelID !== recentlyViewedChannelId) {
  //     props.updateRecentlyViewedChannelInThreads(channelID);
  //     setStreachInput(threadChannels.length);
  //   }
  // }, [channelID]);

  // useEffect(() => {
  //   setStreachInput(threadChannels.length);
  // }, [threadChannels]);

  // const toggleSwitch = (screen) => {
  //   switch (screen) {
  //     case 'channels':
  //       //@ts-ignore
  //       navigation.navigate('channels');
  //       break;
  //     case 'thread':
  //     default:
  //       //@ts-ignore
  //       navigation.navigate('threads');
  //       break;
  //   }
  // };

  return (
    <>
      <LinearGradient
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 1.0, x: 0.0 }}
        colors={['#21222b', '#000000']}
        style={{
          flex: 1,
        }}
      >
        {/* {
          <>
            <View style={styles.viewSwitcher}>
              <TouchableOpacity
                onPress={() => {
                  toggleSwitch('channels');
                }}
              >
                <Text
                  style={[
                    fonts.regular,
                    fontSize.p1,
                    {
                      //@ts-ignore
                      color: colors.white,
                      textTransform: 'capitalize',
                    },
                  ]}
                >
                  Channels
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  toggleSwitch('thread');
                }}
              >
                <Text
                  style={[
                    fonts.regular,
                    fontSize.p1,
                    {
                      color: '#e85b49',
                      textTransform: 'capitalize',
                      paddingBottom: 6,
                    },
                  ]}
                >
                  Threads
                </Text>
                {
                  <View
                    style={{
                      width: '100%',
                      height: 3,
                      backgroundColor: '#e85b49',
                      borderRadius: 3,
                    }}
                  />
                }
              </TouchableOpacity>
            </View>
            <View
              style={{
                height: 77,
              }}
            >
              {headerSearchForWeb()}
            </View>
            {threadSearch ? (
              <ThreadSearchAll
                threadSearch={threadSearch}
                setThreadSearch={setThreadSearch}
                threadChannels={threadChannels}
              />
            ) : (
              <FlatList
                data={threadChannels}
                keyExtractor={(item, index) => `key-${item?.id}`}
                renderItem={renderThreadChannels}
                ListFooterComponent={renderFooter}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.5}
                showsHorizontalScrollIndicator={false}
              />
            )}
          </>
        } */}
      </LinearGradient>
    </>
  );
};

const styles = EStyleSheet.create({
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
    right: '19rem',
    top: '7.5rem',
  },

  threadSearchIconNoThreadPresent: {
    backgroundColor: 'transparent',
    marginLeft: '-33rem',
    marginTop: '7rem',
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
    padding: '12rem',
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
});

const mapStateToProps = (props) => {
  // let user = userOperations.getUser();
  // let page = threadOperations.getTotalRecordsThreads();
  // //@ts-ignore
  // let threadsData = threadOperations.getAllThreads();
  // //@ts-ignore
  // let threadChannels = threadOperations.getAllThreads();
  // const recentlyViewedChannelId =
  //   threadOperations?.getRecentlyViewedChannelInThreads ?? '';

  // return {
  //   user,
  //   threadChannels,
  //   page,
  //   recentlyViewedChannelId,
  //   threadsData,
  // };
};

const mapDispatchToProps = {
  // getThreadsFromServer: threadOperations.getThreadsFromServer,
  // updateRecentlyViewedChannelInThreads:
  //   threadOperations.updateRecentlyViewedChannelInThreads,
};

export default connect(mapStateToProps, mapDispatchToProps)(ThreadContainer);
