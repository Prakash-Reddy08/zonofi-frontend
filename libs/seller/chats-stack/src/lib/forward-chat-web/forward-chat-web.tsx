/* eslint-disable no-debugger */
import React, { useState, useContext } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { v4 as uuidv4 } from 'uuid';
import { Button, useTheme } from 'react-native-paper';
import {
  dispatch,
  getAllChannels,
  getCustomerChannelGroups,
  getMessageById,
  getUserData,
  getWorkspace,
  mediaApi,
  store,
  unreadMessegeCountMyChannels,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { usePubNubService } from '@zonofi/seller-utilities';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-easy-icon';
import moment from 'moment';
import { ChannelTitle, CustomerChannels } from '@zonofi/seller-channels-stack';
import { ForwardChatChannelItem } from '../forward-chat-channel-item/ForwardChatChannelItem';
import { useAppSelector } from '@zonofi/shared';
import { isWeb, SELLER_NATIVE_APP_ROUTES, ThemeContext } from '@zonofi/shared';

export interface ForwardChatPropsWeb {
  selectedMessage: any;
  setForwardModal: any;
  selectedMessageId: any;
  navigation: any;
}

enum ChannelType {
  MyChannels = 'T',
  PrincipalChannels = 'P',
  CustomerChannels = 'C',
  NONE = '',
}

export const ForwardChatWeb: React.FC<ForwardChatPropsWeb> = ({
  selectedMessage,
  setForwardModal,
  selectedMessageId,
  navigation,
}) => {
  const [selectedChannels, setSelectedChannels] = React.useState(new Map());
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const themeOld = useTheme() as any;
  const { colors, fonts, fontSize } = themeOld;
  const { addChannelMessages } = usePubNubService();

  const [selectedChannel, setSelectedChannel] = useState(
    ChannelType.MyChannels
  );

  const user = getUserData(store?.getState());
  const workspaceData = getWorkspace(store?.getState());
  const channels = useAppSelector(getAllChannels);
  const customerGroupChannels = useAppSelector(getCustomerChannelGroups);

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
        return orderedChannels?.filter(
          (x) => x?.channelType === ChannelType.PrincipalChannels
        );
      }
      default:
        return orderedChannels?.filter(
          (x) => x.channelType === ChannelType.CustomerChannels
        );
        break;
    }
  };

  const channelHeader = (channelType: ChannelType) => {
    switch (channelType) {
      case ChannelType.MyChannels:
        return 'My Channels';
      case ChannelType.PrincipalChannels:
        return 'Principal Channels';
      default:
        return 'Customer Channels';
    }
  };

  const onChannelClicked = (item) => {
    const oldSelectedChannels = new Map(selectedChannels);
    if (oldSelectedChannels.get(`${item.id}`)) {
      oldSelectedChannels.delete(`${item.id}`);
    } else {
      oldSelectedChannels.set(`${item.id}`, item);
    }
    setSelectedChannels(oldSelectedChannels);
  };

  const onForwardClick = async () => {
    const messageID = selectedMessageId;

    const storeMessage = getMessageById(messageID);

    const message = _.cloneDeep(storeMessage);
    const newMsgId = uuidv4();

    Array.from(selectedChannels.keys()).map(async (channelID) => {
      const channel = selectedChannels.get(channelID);
      message._id = newMsgId;
      message.sSts = 'toBeSent';
      message.cId = channel.id;
      message.chnType = channel.channelType;
      message.cAt = moment().valueOf();
      message.media?.forEach((x) => {
        x._id = uuidv4();
        x.cId = channel.id;
        x.sSts = 'P';
        x.isL = true;
      });
      message.sType = 'FRWD';

      if (message.media) {
        const response: any = await dispatch(
          mediaApi.endpoints.copyMedia.initiate({
            sourceChannelId: storeMessage?.media[0].cId,
            destinationMessageId: newMsgId,
            sourceMessageId: storeMessage?._id,
            destinationChannelId: channelID,
          })
        );

        if (response?.data) {
          addChannelMessages({
            channelID,
            messages: [message],
            updateCount: true,
          });
        }
      } else {
        addChannelMessages({
          channelID,
          messages: [message],
          updateCount: true,
        });
      }
    });
    if (selectedChannels.size > 1) {
      setForwardModal({ status: false, selectedMsgId: null });
    } else {
      if (isWeb()) {
        console.log(Array.from(selectedChannels.keys())[0], 'plp0');
        navigation(
          `/admin/communication/channels?channelId=${
            Array.from(selectedChannels.keys())[0]
          }`
        );
        setForwardModal({ status: false, selectedMsgId: null });
      }
    }
    setForwardModal({ status: false, selectedMsgId: null });
  };
  const canSend = selectedChannels.size;

  const renderChannels = (channelType: ChannelType) => {
    if (channels?.length > 0) {
      return (
        <TouchableOpacity
          style={{ marginHorizontal: 15 }}
          onPress={() => {
            selectedChannel === channelType
              ? setSelectedChannel(ChannelType.NONE)
              : setSelectedChannel(channelType);
          }}
        >
          <ChannelTitle
            forward={undefined}
            title={channelHeader(channelType)}
            unreadCountTotal={unreadMessegeCountMyChannels(
              workspaceData?.channels
            )}
            isOpen={selectedChannel === channelType}
          />

          {selectedChannel === channelType &&
            selectedChannel === ChannelType.MyChannels && (
              <View style={{ marginTop: -10, marginBottom: 10 }}>
                {getChannels(channelType).map((channel, index) => {
                  return (
                    channel.id !== selectedMessageId && (
                      <View>
                        <ForwardChatChannelItem
                          key={index}
                          selectedChannels={selectedChannels}
                          channel={channel}
                          onChannelPress={onChannelClicked}
                          // selectedChannelId={selectedChannelId}
                        />
                      </View>
                    )
                  );
                })}
              </View>
            )}

          {selectedChannel === channelType &&
            channelType === ChannelType.PrincipalChannels && (
              <View style={{ marginTop: -10, marginBottom: 10 }}>
                <View style={styles.mainViewPrincipal}>
                  {selectedChannel === ChannelType.PrincipalChannels && (
                    <>
                      {getChannels(channelType).map((channel, index) => {
                        console.log(channel, 'nmilogerrrrr');
                        return (
                          <View>
                            {channel.id !== selectedMessageId && (
                              <ForwardChatChannelItem
                                key={index}
                                selectedChannels={selectedChannels}
                                channel={channel}
                                onChannelPress={onChannelClicked}
                                // selectedChannelId={selectedChannelId}
                              />
                            )}
                          </View>
                        );
                      })}
                    </>
                  )}
                </View>
              </View>
            )}

          {selectedChannel === channelType &&
            channelType === ChannelType.CustomerChannels && (
              <View>
                {customerGroupChannels.length > 0 &&
                  customerGroupChannels?.map((group, index) => {
                    return (
                      <CustomerChannels
                        key={index}
                        index={index}
                        item={group}
                        onChannelPress={onChannelClicked}
                        // onselectSubGroupId={onselectSubGroupId}
                        // setOnSelectSubGroupId={setOnSelectSubGroupId}
                        // handleLeaveChannel={""}
                        // selectedChannelId={selectedChannelId}
                        forward={false}
                        forwardSelectedChannels={selectedChannels}
                        selectedMessageId={selectedMessageId}
                      />
                    );
                  })}
              </View>
            )}

          <View style={styles.dividerLine} />
        </TouchableOpacity>
      );
    }
    return;
  };

  return (
    <>
      <View
        style={{
          flex: 1,
          backgroundColor: theme.communication.foreground,
          borderRadius: 10,
        }}
      >
        <View
          style={{ alignSelf: 'center', marginTop: 25, flexDirection: 'row' }}
        >
          <Text
            style={[fonts.regular, fontSize.h1, { color: theme.text.primary }]}
          >
            Forward to...
          </Text>
          <TouchableOpacity
            onPress={() =>
              setForwardModal({
                state: false,
                selectedMsgId: null,
              })
            }
            style={{
              position: 'relative',
              backgroundColor: theme.communication.foreground,
              width: 32,
              height: 32,
              left: '72%',
              borderRadius: 20,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                color: theme.text.primary,
                fontWeight: '500',
                fontSize: 18,
              }}
            >
              X
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.container}
          showsVerticalScrollIndicator={false}
        >
          <View
            style={{
              top: 20,
              paddingLeft: 30,
              paddingRight: 30,
            }}
          >
            {renderChannels(ChannelType.MyChannels)}
            {renderChannels(ChannelType.PrincipalChannels)}
            {customerGroupChannels.length > 0 &&
              renderChannels(ChannelType.CustomerChannels)}
          </View>
        </ScrollView>
      </View>
      {canSend ? (
        <View>
          <LinearGradient
            colors={['#50c9ff', '#007ab2']}
            start={{ y: 0.0, x: 0.0 }}
            end={{ y: 0.0, x: 1.0 }}
            style={styles.linearGradient}
          >
            <Button
              uppercase={false}
              style={[styles.forwardButton]}
              disabled={false}
              onPress={onForwardClick}
            >
              <Icon
                type="entypo"
                name="forward"
                style={styles.editIcon}
                color="#fff"
              />
              <Text
                style={[
                  fonts.semiBold,
                  fontSize.p2,
                  styles.forwardText,
                  { color: colors.white, justifyContent: 'center' },
                ]}
              >
                {`Forward to ${selectedChannels.size} chat${
                  selectedChannels.size > 1 ? 's' : ''
                }`}
              </Text>
            </Button>
          </LinearGradient>
        </View>
      ) : null}
    </>
  );
};

const styles = EStyleSheet.create({
  // ModalBackground: {
  //   width: '100%',
  //   height: '100%',
  //   backgroundColor: 'rgba(0, 0, 0, 0.9)',
  //   paddingBottom: 20,
  // },
  // Modal: {
  //   borderRadius: 6,
  //   width: '42%',
  //   //height: '60%',
  //   margin: 'auto',
  //   backgroundColor: 'rgba(52, 52, 52, 1)',
  //   shadowColor: '#000',
  // },
  container: {
    flex: 1,
    marginBottom: '90rem',
  },
  linearGradientweb: {
    borderRadius: '5rem',
    marginTop: '10rem',
    position: 'absolute',
    bottom: '15rem',
    right: 0,
    marginHorizontal: '30rem',
    justifyContent: 'center',
    width: '52.5%',
    left: '22%',
  },
  linearGradient: {
    borderRadius: '5rem',
    marginTop: '10rem',
    position: 'absolute',
    bottom: '15rem',
    left: 0,
    right: 0,
    marginHorizontal: '30rem',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  forwardButton: {
    width: '363rem',
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
    alignSelf: 'center',
  },
});
