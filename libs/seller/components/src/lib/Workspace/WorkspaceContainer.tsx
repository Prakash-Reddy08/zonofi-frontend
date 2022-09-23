// @ts-nocheck
import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  View,
  Platform,
  Text,
  TouchableOpacity,
} from 'react-native';
import { useTheme, Snackbar } from 'react-native-paper';
import { connect } from 'react-redux';
import { useLinkTo, useNavigation } from '@react-navigation/native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { FloatingAction } from 'react-native-floating-action';
import Icon from 'react-native-easy-icon';
import WorkspaceTitle from './WorkspaceTitle';
import ChannelItem from './ChannelItem';
import ForwardChannelItem from '../Forward/ForwardChannelItem';
import WorkspaceHeader from './WorkspaceHeader';
import PendingTeamInviteNotification from './PendingTeamInviteModal';
import PrincipalInviteAcceptModal from './PrincipalInviteAcceptModal';
import { isWeb, AnalyticsService } from '@zonofi/seller-helpers';
import { AlertMessage } from '../AlertMessage';
import _orderBy from 'lodash/orderBy';
import _some from 'lodash/some';
import moment from 'moment';
import LinkedWorkspaceChannelList from './LinkedWorkspaceChannelList';
import CustomerChannels from './CustomerChannels';
import {
  unreadMessegeCountCustomerChannelsHeader,
  unreadMessegeCountMyChannels,
  Api,
  threadOperations,
  sessionOperations,
  groupOperations,
  userOperations,
  invitesOperations,
  workspacesOperations,
  channelsOperations,
  linkedWorkspacesOperations,
} from '@zonofi/seller-store';

const WorkspaceContainer = (props) => {
  const linkTo = useLinkTo();
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  const [data, setData] = useState([]);
  const [error, setError] = useState(false);
  const [floatingIcon, setFloatingIcon] = useState(false);
  const [showAcceptPrincipalModal, setShowAcceptPrincipalModal] =
    useState(false);
  const [defaultPrincipalId, setDefaultPrincipalId] = useState('');
  const [showChannels, setShowChannels] = useState('');
  const [acceptPricipleInvite, setAcceptPrincipalInvite] = useState(false);
  const [acceptPendingTeamInvite, setAcceptPendingTeamInvite] = useState(false);
  // const [onselectSubGroupId, setOnSelectSubGroupId] = useState('');

  const [pricipalChannelArray, setPricipalChannelArray] = useState();
  const actions = [
    {
      icon: (
        <Icon
          type="ionicon"
          name="chatbox-ellipses-outline"
          size={22}
          color="#fff"
        />
      ),
      name: 'chat',
      text: 'New Chat',
      position: 1,
      color: '#e85b49',
      buttonSize: 40,
      //@ts-ignore
      textStyle: [{ color: colors.white }, fonts.semiBold],
      textBackground: '#24252e',
    },
    {
      icon: (
        <Icon
          type="font-awesome5"
          name="broadcast-tower"
          size={18}
          color="#fff"
        />
      ),
      name: 'channel',
      position: 2,
      text: 'New Channel',
      //@ts-ignore
      textStyle: [{ color: colors.white }, fonts.semiBold],
      textBackground: '#24252e',
      color: '#137fb7',
      buttonSize: 40,
    },
  ];

  const {
    workspaceData,
    onChannelPress,
    selectedChannelId,
    principals,
    pendingTeamInvites,
    receivedPendingPrincipalInvites,
    onAcceptReceivedPrincipalInvite,
    openChannelModal,
    getCustomerChannels,
    customerGroupData,
    user,
    forward,
    handleLeaveChannelToServer,
    forwardSelectedChannels,
    getThreadsFromServer,
  } = props;
  useEffect(() => {
    // dispatch(workspacesOperations.getWorkspaceFromServer());
    // props.getWorkspace();
    console.log('component loading');
    props.getReceivedTeamInvites();
    props.getReceivedPrincipalInvites();
  }, []);

  const [worksSpaceId, setWorksSpaceId] = useState('');
  // const [unreadCountWorkspace, setUnreadCountWorkspace] = useState(0);
  // const [unreadCountPrincipal, setUnreadCountPrincipal] = useState(0);
  // const [unreadCountCustomer, setUnreadCountCustomer] = useState(0);

  const getCustomerChannelsFromStore = () => {
    if (!(worksSpaceId === workspaceData?.id)) {
      setWorksSpaceId(workspaceData?.id);
      getCustomerChannels({ workspaceId: workspaceData?.id });
      if (worksSpaceId && user?.id) {
        getThreadsFromServer();
      }
    }
    // if (!customerSet) {
    //   getCustomerChannels({workspaceId: workspaceData?.id});
    //   setCustomerSet(true);
    // }
  };
  useEffect(() => {
    setData(workspaceData);
    // getCustomerChannels({workspaceId: workspaceData?.id});
    getCustomerChannelsFromStore();
  }, [workspaceData]);
  console.log(workspaceData, 'customerrr wrk');

  useEffect(() => {
    let id = selectedChannelId
      ? selectedChannelId
      : workspaceData?.recentlyViewedChannelId
      ? workspaceData?.recentlyViewedChannelId
      : '';
    //@ts-ignore
    let channelData = channelsOperations.getChannelById(id);
    if (id !== '') {
      if (workspaceData?.channels.includes(id)) {
        setShowChannels('My Channels');
      } else if (_some(principals, ['id', channelData?.linkedWorkspaceId])) {
        setShowChannels('Principal Channels');
        let selectedArray = principals.filter(
          (principal) => principal?.id === channelData?.linkedWorkspaceId
        );
        setDefaultPrincipalId(selectedArray[0]?.id);
      } else {
        setShowChannels('Customer Channels');
      }
    } else {
      if (principals?.length) {
        setShowChannels('Principal Channels');
      } else {
        setShowChannels('My Channels');
      }
    }
  }, [props?.selectedChannelId]);

  const onAcceptInvite = async (selectInviteId) => {
    const response = await Api.put(`teaminvite/accept/${selectInviteId}`);
    if (response?.status === 200) {
      props.getReceivedTeamInvites();
    }
    if (response) {
      setAcceptPendingTeamInvite(false);
    }
  };

  useEffect(() => {
    if (user?.id) {
      props.getWorkspace();
    }
  }, [receivedPendingPrincipalInvites]);

  const handleLeaveChannel = (channel) => {
    let channelObj = {
      channelId: channel.id,
      userId: user.id,
      workspaceId: channel.workspaceId,
      linkedWorkspaceId: channel?.linkedWorkspaceId ?? '',
    };
    handleLeaveChannelToServer({ channelObj });
  };

  const renderWorkspaceChannels = () => {
    console.log('111', data);
    //@ts-ignore
    if (data?.channels?.length > 0) {
      //@ts-ignore
      let unreadCountTotal = unreadMessegeCountMyChannels(data.channels);
      // setUnreadCountWorkspace(unreadCountTotal);
      //@ts-ignore
      let channels = data?.channels
        ? //@ts-ignore
          channelsOperations.getChannelsById(data?.channels)
        : [];

      let orderedChannels = _orderBy(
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
      return (
        <TouchableOpacity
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
          <WorkspaceTitle
            forward={forward}
            title="My Channels"
            unreadCountTotal={unreadCountTotal}
            isOpen={showChannels === 'My Channels'}
            // type="User"
            // roleType={data?.role}
          />
          {showChannels === 'My Channels' && (
            <View style={{ marginTop: -10, marginBottom: 10 }}>
              {orderedChannels.map((channel, index) => {
                return (
                  <View>
                    {forward === undefined ? (
                      <ChannelItem
                        key={index}
                        channel={channel}
                        onChannelPress={onChannelPress}
                        selectedChannelId={selectedChannelId}
                        handleLeaveChannel={handleLeaveChannel}
                        forward={forward}
                      />
                    ) : (
                      <ForwardChannelItem
                        key={index}
                        selectedChannels={forwardSelectedChannels}
                        channel={channel}
                        onChannelPress={onChannelPress}
                        selectedChannelId={selectedChannelId}
                        handleLeaveChannel={handleLeaveChannel}
                        forward={forward}
                      />
                    )}
                  </View>
                );
              })}
            </View>
          )}
          <View style={styles.dividerLine} />
        </TouchableOpacity>
      );
    }
  };

  const renderPrincipals = (pricipalChannelArray) => {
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
            <WorkspaceTitle
              forward={forward}
              title="Principal Channels"
              unreadCountTotal={unreadCountTotal}
              isOpen={showChannels === 'Principal Channels'}
            />
          </TouchableOpacity>
          {showChannels === 'Principal Channels' && (
            <View>
              {principals.map((principal, index) => {
                return (
                  <LinkedWorkspaceChannelList
                    key={index}
                    index={index}
                    item={principal}
                    defaultId={
                      defaultPrincipalId === ''
                        ? principals[0].id
                        : defaultPrincipalId
                    }
                    onChannelPress={onChannelPress}
                    selectedChannelId={selectedChannelId}
                    handleLeaveChannel={handleLeaveChannel}
                    forward={forward}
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
          <WorkspaceTitle
            forward={forward}
            title="Principal Channels"
            isOpen={showChannels === 'Principal Channels'}
            unreadCountTotal={unreadCountTotal}
          />
          <View style={styles.dividerLine} />
        </TouchableOpacity>
      );
    }
  };

  const renderCustomerChannels = () => {
    if (customerGroupData?.length > 0) {
      var unreadCountTotal =
        unreadMessegeCountCustomerChannelsHeader(customerGroupData);
      // setUnreadCountCustomer(unreadCountTotal);
    }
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
            <WorkspaceTitle
              forward={forward}
              title="Customer Channels"
              isOpen={showChannels === 'Customer Channels'}
              unreadCountTotal={unreadCountTotal}
            />
          </TouchableOpacity>
          {showChannels === 'Customer Channels' && (
            <View>
              {customerGroupData.map((group, index) => {
                if (group?.isParent) {
                  return (
                    <CustomerChannels
                      key={index}
                      index={index}
                      item={group}
                      onChannelPress={onChannelPress}
                      // onselectSubGroupId={onselectSubGroupId}
                      // setOnSelectSubGroupId={setOnSelectSubGroupId}
                      handleLeaveChannel={handleLeaveChannel}
                      // selectedChannelId={selectedChannelId}
                      forward={forward}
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
          <WorkspaceTitle
            forward={forward}
            title="Customer Channels"
            isOpen={showChannels === 'Customer Channels'}
            unreadCountTotal={unreadCountTotal}
          />
          <View style={styles.dividerLine} />
        </TouchableOpacity>
      );
    }
  };

  const renderError = () => (
    <Snackbar visible={error} onDismiss={() => setError(false)}>
      Something went wrong, please try again.
    </Snackbar>
  );

  const onAcceptPrincipalInvite = async (data) => {
    const response = await onAcceptReceivedPrincipalInvite({
      workspaceId: workspaceData.id,
      ...data,
    });
    if (response) {
      setAcceptPrincipalInvite(false);
    }
    if (!(response?.payload?.status === 200)) {
      setError(true);
      setAcceptPrincipalInvite(false);
    }
    setShowAcceptPrincipalModal(false);
  };

  const renderAddChannelForWeb = () => {
    if (isWeb() && !forward) {
      return (
        <TouchableOpacity
          onPress={() => {
            //@ts-ignore
            if (data?.role === 'admin') {
              openChannelModal({
                param: 'rootModal',
                value: { visible: true, url: '/createchannel' },
              });
              // linkTo('/admin/createchannel');
            } else {
              AlertMessage('Alert', 'Only admin can add new channel');
            }
            // openChannelModal({
            //   param: 'rootModal',
            //   value: {visible: true, url: '/newChat'},
            // });
          }}
          style={{
            margin: 20,
            backgroundColor: '#34353e',
            borderRadius: 6,
            alignItems: 'center',
            justifyContent: 'center',
            height: 30,
          }}
        >
          <Text
            style={[
              fonts.regular,
              fontSize.p0,
              {
                //@ts-ignore
                color: colors.white,
                alignItems: 'center',
                justifyContent: 'center',
              },
            ]}
          >
            Create New
          </Text>
        </TouchableOpacity>
      );
    }
  };

  const renderAddChannelForMobile = () => {
    if (!isWeb() && !forward) {
      return (
        <FloatingAction
          color={floatingIcon ? '#4a4c58' : '#e85b49'}
          iconWidth={floatingIcon ? 22 : 20}
          overlayColor="rgba(37,38,48, 1)"
          onPressBackdrop={() => setFloatingIcon(false)}
          onPressMain={() => {
            setFloatingIcon(!floatingIcon);
          }}
          iconHeight={floatingIcon ? 22 : 20}
          actions={actions}
          position="right"
          onPressItem={(name) => {
            setFloatingIcon(!floatingIcon);

            if (name === 'chat') {
              linkTo('/admin/newchat');
            } else {
              //@ts-ignore
              if (data?.role === 'admin') {
                if (name === 'channel') {
                  linkTo('/admin/createchannel');
                }
              } else {
                AlertMessage('Alert', 'Only admin can add new channel');
              }
            }
          }}
        />
      );
    }
  };

  useEffect(() => {
    let array = [];
    principals &&
      principals.map((el) => {
        if (el.channels.length > 0) {
          el.channels.map((ch) => {
            array.push(ch);
          });
        }
      });
    //@ts-ignore
    setPricipalChannelArray(array);
  }, []);

  const navigation = useNavigation();

  const toggleSwitch = (screen) => {
    switch (screen) {
      case 'channels':
        //@ts-ignore
        navigation.navigate('channels');
        break;
      case 'thread':
      default:
        //@ts-ignore
        navigation.navigate('threads');
        break;
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {!forward && (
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
                  color: '#e85b49',
                  textTransform: 'capitalize',
                  paddingBottom: 6,
                },
              ]}
            >
              Channels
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
                  //@ts-ignore
                  color: colors.white,
                  textTransform: 'capitalize',
                },
              ]}
            >
              Threads
            </Text>
          </TouchableOpacity>
        </View>
      )}
      {Platform.OS !== 'web' && !forward ? (
        //@ts-ignore
        <WorkspaceHeader user={data?.spaceName} />
      ) : null}
      {receivedPendingPrincipalInvites !== undefined &&
        receivedPendingPrincipalInvites.length > 0 && (
          <PrincipalInviteAcceptModal
            invites={receivedPendingPrincipalInvites}
            onAcceptInvite={onAcceptPrincipalInvite}
            setShowAcceptModal={setShowAcceptPrincipalModal}
            showAcceptModal={showAcceptPrincipalModal}
            setAcceptPrincipalInvite={setAcceptPrincipalInvite}
            acceptPricipleInvite={acceptPricipleInvite}
          />
        )}
      {pendingTeamInvites !== undefined && pendingTeamInvites.length > 0 && (
        <PendingTeamInviteNotification
          invites={pendingTeamInvites}
          onAcceptInvite={onAcceptInvite}
          acceptPendingTeamInvite={acceptPendingTeamInvite}
          setAcceptPendingTeamInvite={setAcceptPendingTeamInvite}
        />
      )}
      <ScrollView style={{ flex: 1 }} showsHorizontalScrollIndicator={false}>
        {renderAddChannelForWeb()}
        {renderWorkspaceChannels()}
        {principals && principals?.length > 0
          ? renderPrincipals(pricipalChannelArray)
          : null}
        {/* {renderClients()} */}
        {customerGroupData && customerGroupData?.length > 0
          ? renderCustomerChannels()
          : null}
      </ScrollView>
      {renderAddChannelForMobile()}
      {renderError()}
    </View>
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

const mapStateToProps = (props) => {
  let { sessionData } = props;
  let user = userOperations.getUser();

  if (Object.keys(user).length) {
    console.log('user maps', user, sessionData);
    //@ts-ignore
    let workspaceData = workspacesOperations.getWorkspaceById(
      user?.workspaceId
    );
    let pendingTeamInvites = invitesOperations.getPendingTeamInvites();
    const receivedPendingPrincipalInvites =
      invitesOperations.getReceivedPendingPrincipalInvites() || [];
    const isLoggedOut = sessionData?.session?.isLoggedOut ?? false;
    return {
      workspaceData: workspaceData,
      user,
      receivedPendingPrincipalInvites,
      clients:
        workspaceData?.clients && workspaceData?.clients.length
          ? //@ts-ignore
            linkedWorkspacesOperations.getLinkedWorkspacesById(
              workspaceData.clients
            )
          : [],
      principals:
        workspaceData?.principals && workspaceData?.principals.length
          ? //@ts-ignore
            linkedWorkspacesOperations.getLinkedWorkspacesById(
              workspaceData.principals
            )
          : [],
      pendingTeamInvites,
      isLoggedOut,
      customerGroupData: groupOperations.getCustomerChannelItems(),
    };
  }
};

export default connect(mapStateToProps, {
  openChannelModal: sessionOperations.writeSessionData,
  getWorkspace: workspacesOperations.getWorkspacesFromServer,
  getReceivedTeamInvites: invitesOperations.getRecievedTeamInvites,
  getReceivedPrincipalInvites: invitesOperations.getReceivedPrincipalInvite,
  onAcceptReceivedPrincipalInvite:
    invitesOperations.onAcceptReceivedPrincipalInvite,
  getCustomerChannels: groupOperations.getCustomerChannels,
  handleLeaveChannelToServer: channelsOperations.leaveChannel,
  getThreadsFromServer: threadOperations.getThreadsFromServer,
})(WorkspaceContainer);
