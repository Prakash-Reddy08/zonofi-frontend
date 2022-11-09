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

export const ChannelsContainer = () => {

  const renderWorkspaceChannels = () => {
    if (data?.channels?.length > 0) {
      let unreadCountTotal = unreadMessegeCountMyChannels(data.channels);
      // setUnreadCountWorkspace(unreadCountTotal);
      //@ts-ignore
      let channels = data?.channels
        ? //@ts-ignore
          channelsOperations.getChannelsById(data?.channels)
        : [];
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

        
            <View style={{ marginTop: -10, marginBottom: 10 }}>
              {orderedChannels.map((channel, index) => {
                return (
                  <View>
                    {(
                      <ChannelList
                        key={index}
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
          
          <View style={styles.dividerLine} />
        </TouchableOpacity>
      );
    }
  };


  const navigation = useNavigation();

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
