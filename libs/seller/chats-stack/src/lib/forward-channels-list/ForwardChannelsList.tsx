import { BottomSheetScrollView, BottomSheetView } from '@gorhom/bottom-sheet';
import { useLinkTo } from '@react-navigation/native';
import { ChannelsContainer } from '@zonofi/seller-channels-stack';
import {
  Channel,
  getAllChannels,
  getChannelById,
  getChannelsById,
  getCustomerChannelGroups,
  getLinkedWorkspacesById,
  getSelectedPrincipal,
  getUserData,
  getWorkspace,
  store,
  unreadMessegeCountCustomerChannelsHeader,
  unreadMessegeCountMyChannels,
  useLazyGetCustomerGroupChannelsQuery,
} from '@zonofi/seller-rtk-store';
import { AnalyticsService, useAppSelector } from '@zonofi/seller-utilities';
import _ from 'lodash';
import moment from 'moment';
import React from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import {
  ForwardChatChannelItem,
  ForwardPrincipalChannelsList,
} from '../../lib';
import { CustomerChannels, ChannelTitle } from '@zonofi/seller-channels-stack';

/* eslint-disable-next-line */
export interface ForwardChannelsListProps {
  onChannelPress: (channel: Channel) => void;
  forwardSelectedChannels: any;
}

enum ChannelType {
  MyChannels = 'T',
  PrincipalChannels = 'P',
  CustomerChannels = 'C',
  NONE = '',
}

export const ForwardChannelsList: React.FC<ForwardChannelsListProps> = ({
  onChannelPress,
  forwardSelectedChannels,
}) => {
  const linkTo = useLinkTo();
  const theme = useTheme();
  const { colors, fonts } = theme;
  const [data, setData] = React.useState([]);

  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const [defaultPrincipalId, setDefaultPrincipalId] = React.useState('');
  const [showChannels, setShowChannels] = React.useState('My Channels');
  const [pricipalChannelArray, setPricipalChannelArray] = React.useState();
  const user = getUserData(store?.getState());
  const workspaceData = getWorkspace(store?.getState());
  const channels = useAppSelector(getAllChannels);
  const customerGroupChannels = useAppSelector(getCustomerChannelGroups);
  // const [fetchCustomerGroups, customerGroupResponse] =
  //   useLazyGetCustomerGroupChannelsQuery();

  // React.useEffect(() => {
  //   fetchCustomerGroups({
  //     workspaceId: workspaceData?.id,
  //   });
  // }, [workspaceData]);

  // const {
  //   selectedChannelId,

  //   pendingTeamInvites,
  //   receivedPendingPrincipalInvites,
  //   onAcceptReceivedPrincipalInvite,
  //   openChannelModal,
  //   getCustomerChannels,

  //   handleLeaveChannelToServer,

  //   getThreadsFromServer,
  // } = props;

  const [worksSpaceId, setWorksSpaceId] = React.useState('');
  const getChannels = (channelType: ChannelType) => {
    const orderedChannels = _.orderBy(
      channels,
      [
        (channel) => {
          return channel?.unreadMessageCount || 0;
        },
        (channel) => {
          return channel?.latestMessageTime || 0;
        },
        (channel) => {
          return channel?.updatedDate ? moment(channel.updatedDate) : '';
        },
      ],
      ['desc', 'desc', 'desc']
    );

    switch (channelType) {
      case ChannelType.MyChannels:
        return orderedChannels?.filter(
          (x) => x?.channelType === ChannelType.MyChannels
        );
      case ChannelType.PrincipalChannels: {
        const principalChannels = orderedChannels?.filter(
          (x) => x.linkedWorkspaceId === selectedPrincipal?.id
        );
        return principalChannels?.filter(
          (x) => x.channelType === ChannelType.PrincipalChannels
        );
      }

      default:
        return orderedChannels?.filter(
          (x) => x.channelType === ChannelType.CustomerChannels
        );
        break;
    }
  };

  // const [unreadCountWorkspace, setUnreadCountWorkspace] = React.useState(0);
  // const [unreadCountPrincipal, setUnreadCountPrincipal] = React.useState(0);
  // const [unreadCountCustomer, setUnreadCountCustomer] = React.useState(0);

  const getCustomerChannelsFromStore = () => {
    // if (!(worksSpaceId === workspaceData?.id)) {
    //   setWorksSpaceId(workspaceData?.id);
    //   getCustomerChannels({ workspaceId: workspaceData?.id });
    //   if (worksSpaceId && user?.id) {
    //     getThreadsFromServer();
    //   }
    // }
    // if (!customerSet) {
    //   getCustomerChannels({workspaceId: workspaceData?.id});
    //   setCustomerSet(true);
    // }
  };
  // React.useEffect(() => {
  //   setData(workspaceData);
  //   // getCustomerChannels({workspaceId: workspaceData?.id});
  //   getCustomerChannelsFromStore();
  // }, [workspaceData]);

  // React.useEffect(() => {
  //   let id = selectedChannelId
  //     ? selectedChannelId
  //     : workspaceData?.recentlyViewedChannelId
  //     ? workspaceData?.recentlyViewedChannelId
  //     : '';
  //   let channelData = getChannelById(id);
  //   if (id !== '') {
  //     if (workspaceData?.channels.includes(id)) {
  //       setShowChannels('My Channels');
  //     } else if (_.some(principals, ['id', channelData?.linkedWorkspaceId])) {
  //       setShowChannels('Principal Channels');
  //       let selectedArray = principals.filter(
  //         (principal) => principal?.id === channelData?.linkedWorkspaceId
  //       );
  //       setDefaultPrincipalId(selectedArray[0]?.id);
  //     } else {
  //       setShowChannels('Customer Channels');
  //     }
  //   } else {
  //     if (principals?.length) {
  //       setShowChannels('Principal Channels');
  //     } else {
  //       setShowChannels('My Channels');
  //     }
  //   }
  // }, [selectedChannelId]);

  // React.useEffect(() => {
  //   if (user?.id) {
  //     getWorkspace(store?.getState());
  //   }
  // }, [receivedPendingPrincipalInvites]);

  const renderWorkspaceChannels = () => {
    console.log('111', data);
    // if (channels.length > 0) {
    let unreadCountTotal = unreadMessegeCountMyChannels(channels);
    // setUnreadCountWorkspace(unreadCountTotal);

    const MyChannels = getChannels(ChannelType.MyChannels);
    return (
      <View>
        <TouchableOpacity
          // disabled
          style={{ marginHorizontal: 15 }}
          onPress={() => {
            AnalyticsService.logEvent({
              category: 'Channel List',
              action: 'channels_list_mychannelstab_clicked',
            });
            if (showChannels === 'My Channels') {
              setShowChannels('');
            } else {
              setShowChannels('My Channels');
            }
          }}
        >
          {/* <WorkspaceTitle
            forward={forward}
            title="My Channels"
            unreadCountTotal={unreadCountTotal}
            isOpen={showChannels === 'My Channels'}
            // type="User"
            // roleType={data?.role}
          /> */}

          <ChannelTitle
            forward={true}
            title="My Channels"
            unreadCountTotal={unreadCountTotal}
            isOpen={showChannels === 'My Channels'}
          />
          <View style={styles.dividerLine} />
        </TouchableOpacity>
        {showChannels === 'My Channels' && (
          <View style={{ marginTop: -10, marginBottom: 10 }}>
            {MyChannels.map((channel, index) => {
              return (
                <View>
                  <ForwardChatChannelItem
                    key={index}
                    selectedChannels={forwardSelectedChannels}
                    channel={channel}
                    onChannelPress={onChannelPress}
                    // selectedChannelId={selectedChannelId}
                  />
                </View>
              );
            })}
          </View>
        )}
      </View>
    );
    // }
  };

  const renderPrincipals = (pricipalChannelArray) => {
    const principals = getChannels(ChannelType.PrincipalChannels);
    if (pricipalChannelArray?.length > 0) {
      //@ts-ignore
      var unreadCountTotal = unreadMessegeCountMyChannels(pricipalChannelArray);
      // setUnreadCountPrincipal(unreadCountTotal);
    }

    if (showChannels === 'Principal Channels') {
      return (
        <View style={{ marginHorizontal: 15 }}>
          <TouchableOpacity
            onPress={() => {
              setShowChannels('');
              AnalyticsService.logEvent({
                category: 'Channel List',
                action: 'principalchanneltab_clicked',
              });
            }}
          >
            <ChannelTitle
              forward={true}
              title="Principal Channels"
              unreadCountTotal={unreadCountTotal}
              isOpen={showChannels === 'Principal Channels'}
            />
          </TouchableOpacity>
          {showChannels === 'Principal Channels' && (
            <View>
              {principals.map((principal, index) => {
                return (
                  <ForwardPrincipalChannelsList
                    key={index}
                    index={index}
                    item={principal}
                    defaultId={
                      defaultPrincipalId === ''
                        ? principals[0].id
                        : defaultPrincipalId
                    }
                    onChannelPress={onChannelPress}
                    forwardSelectedChannels={forwardSelectedChannels}
                  />
                );
              })}
            </View>
          )}
          <View style={styles.dividerLine} />
        </View>
      );
    } else {
      return (
        <TouchableOpacity
          style={{ marginHorizontal: 15 }}
          onPress={() => {
            AnalyticsService.logEvent({
              category: 'Channel List',
              action: 'principalchanneltab_clicked',
            });
            if (showChannels !== 'Principal Channels') {
              setShowChannels('Principal Channels');
            }
          }}
        >
          {/* <WorkspaceTitle
            forward={forward}
            title="Principal Channels"
            isOpen={showChannels === 'Principal Channels'}
            unreadCountTotal={unreadCountTotal}
          /> */}
          <View style={styles.dividerLine} />
        </TouchableOpacity>
      );
    }
  };

  const renderCustomerChannels = () => {
    // if (customerGroupData?.length > 0) {
    //   var unreadCountTotal =
    //     unreadMessegeCountCustomerChannelsHeader(customerGroupData);
    //   // setUnreadCountCustomer(unreadCountTotal);
    // }
    const customerChannels = getChannels(ChannelType.CustomerChannels);
    if (showChannels === 'Customer Channels') {
      return (
        <View style={{ marginHorizontal: 15 }}>
          <TouchableOpacity
            onPress={() => {
              setShowChannels('');
              AnalyticsService.logEvent({
                category: 'Channel List',
                action: 'channels_list_customerchanneltab_clicked',
              });
            }}
          >
            {/* <WorkspaceTitle
              forward={forward}
              title="Customer Channels"
              isOpen={showChannels === 'Customer Channels'}
              unreadCountTotal={unreadCountTotal}
            /> */}
          </TouchableOpacity>
          {showChannels === 'Customer Channels' && (
            <View>
              {customerGroupChannels.map((group, index) => {
                if (group?.isParent) {
                  return (
                    <CustomerChannels
                      key={index}
                      index={index}
                      item={group}
                      onChannelPress={onChannelPress}
                      // onselectSubGroupId={onselectSubGroupId}
                      // setOnSelectSubGroupId={setOnSelectSubGroupId}
                      // handleLeaveChannel={handleLeaveChannel}
                      // selectedChannelId={selectedChannelId}
                      forward={true}
                      forwardSelectedChannels={forwardSelectedChannels}
                    />
                  );
                }
              })}
            </View>
          )}
          <View style={styles.dividerLine} />
        </View>
      );
    } else {
      return (
        <TouchableOpacity
          style={{ marginHorizontal: 15 }}
          onPress={() => {
            AnalyticsService.logEvent({
              category: 'Channel List',
              action: 'channels_list_customerchanneltab_clicked',
            });
            if (showChannels !== 'Customer Channels') {
              setShowChannels('Customer Channels');
            }
          }}
        >
          {/* <WorkspaceTitle
            forward={forward}
            title="Customer Channels"
            isOpen={showChannels === 'Customer Channels'}
            unreadCountTotal={unreadCountTotal}
          /> */}
          <View style={styles.dividerLine} />
        </TouchableOpacity>
      );
    }
  };

  // React.useEffect(() => {
  //   let array = [];
  //   principals &&
  //     principals.map((el) => {
  //       if (el.channels.length > 0) {
  //         el.channels.map((ch) => {
  //           array.push(ch);
  //         });
  //       }
  //     });
  //   setPricipalChannelArray(array);
  // }, []);

  return (
    // <View style={{ flex: 1 }}>
    <BottomSheetScrollView showsHorizontalScrollIndicator={false}>
      {renderWorkspaceChannels()}
      {renderPrincipals(pricipalChannelArray)}
      {/* {renderClients()} */}
      {customerGroupChannels && customerGroupChannels?.length > 0
        ? renderCustomerChannels()
        : null}
    </BottomSheetScrollView>
    // p
  );
};

const styles = EStyleSheet.create({
  dividerLine: {
    height: '2rem',
    // marginTop: '5rem',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    backgroundColor: '#34353e',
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
