// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { View, FlatList, TextInput } from 'react-native';
import { connect } from 'react-redux';

// removed seller store

// import {
//   userOperations,
//   threadOperations,
//   pubnubOperations,
//   dispatch,
// } from '@zonofi/seller-store';
import { isWeb } from '@zonofi/seller-helpers';
import ThreadsHeader from './ThreadsHeader';
import ThreadsItem from './ThreadsItem';
import { ActivityIndicator } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import CreateNewThread from './CreateNewThread';
import Icon from 'react-native-easy-icon';

const ThreadContainer = (props) => {
  const [isloading, setIsLoading] = useState(false);
  const [pageNumberCurrent, setPageNumberCurrent] = useState(1);
  // const {
  //   threadsData,
  //   user,
  //   onChannelPress,
  //   threadChannels,
  //   getThreadsFromServer,
  //   page,
  //   selectedThreadChannelID,
  // } = props;

  // const headerSearchForMobile = () => {
  //   if (!isWeb()) {
  //     return <ThreadsHeader user={user.firstName} goBack={goBack} />;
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
  // const goBack = () => {
  //   if (isWeb()) {
  //     window.history.back();
  //   } else {
  //     props.navigation.goBack();
  //   }
  // };
  // const renderFooter = () => {
  //   return (
  //     isloading && (
  //       <View
  //         style={{
  //           width: 50,
  //           height: 50,
  //           borderRadius: 25,
  //           alignItems: 'center',
  //           justifyContent: 'center',
  //           alignSelf: 'center',
  //           marginBottom: 100,
  //           marginTop: -34,
  //         }}
  //       >
  //         <ActivityIndicator size="large" color="#1ebf7e" />
  //       </View>
  //     )
  //   );
  // };

  // const handleLoadMore = () => {
  //   setIsLoading(true);

  //   setPageNumberCurrent(pageNumberCurrent + 1);
  // };
  // const renderThreadChannels = ({ item, index }) => {
  //   return (
  //     <>
  //       {item && (
  //         <View style={{ marginTop: 5 }}>
  //           <ThreadsItem
  //             key={index}
  //             threadObj={item}
  //             onChannelPress={onChannelPress}
  //           />
  //         </View>
  //       )}
  //     </>
  //   );
  // };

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

  // //// Layouttt code here

  // useEffect(() => {
  //   if (threadChannels?.length) {
  //     if (!selectedThreadChannelID && !!threadChannels?.length) {
  //       console.log('before that I came here');
  //     } else if (selectedThreadChannelID) {
  //       //@ts-ignore
  //       let channels = threadsData ? threadOperations.getAllThreads() : [];
  //       let defaultChannel = channels.filter(
  //         (channel) => channel?.id === selectedThreadChannelID
  //       );

  //       if (selectedThreadChannelID) {
  //         const nowUtc = new Date().valueOf() * 10000;
  //         dispatch(
  //           pubnubOperations.updateLastUnreadMessegeTimetoken({
  //             channelsId: selectedThreadChannelID,
  //             time: nowUtc,
  //           })
  //         );
  //       }
  //       onChannelPress(defaultChannel[0] ?? channels[0]);
  //     }
  //   }
  // }, [selectedThreadChannelID]);

  return (
    <>
      <View style={{ flex: 1 }}>
        {/* <View>{headerSearchForMobile()}</View>
        {threadChannels?.length > 0 ? (
          <FlatList
            data={threadChannels}
            keyExtractor={(item, index) => `key-${item?.id}`}
            renderItem={renderThreadChannels}
            ListFooterComponent={renderFooter}
            onEndReached={handleLoadMore}
            showsHorizontalScrollIndicator={false}
            onEndReachedThreshold={0.5}
          />
        ) : (
          <LinearGradient
            colors={['#21222b', '#000000']}
            start={{ y: 0.0, x: 0.0 }}
            end={{ y: 1.0, x: 0.0 }}
            style={{
              backgroundColor: 'yellow',
              justifyContent: 'center',
              alignItems: 'center',
              flex: 1,
            }}
          >
            <View
              style={
                threadChannels?.length > 0
                  ? {
                      position: 'relative',
                    }
                  : {
                      position: 'relative',
                      top: '-7%',
                    }
              }
            >
              <CreateNewThread />
            </View>
          </LinearGradient>
        )} */}
      </View>
    </>
  );
};

const mapStateToProps = (props) => {
  // let { sessionData } = props;
  // let user = userOperations.getUser();
  // let page = threadOperations.getTotalRecordsThreads();
  // console.log('user maps', user, sessionData);
  // //@ts-ignore
  // let threadChannels = threadOperations.getAllThreads();
  // return {
  //   user,
  //   threadChannels,
  //   page,
  // };
};

const mapDispatchToProps = {
  // getThreadsFromServer: threadOperations.getThreadsFromServer,
};

export default connect(mapStateToProps, mapDispatchToProps)(ThreadContainer);
