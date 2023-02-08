import React, { useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  AddChannel,
  ChannelsContainer,
  CreateChannelMain,
} from '@zonofi/seller-channels-stack';
import { ThreadsContainer } from '@zonofi/seller-threads-stack';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { COMMUNICATION_WEB_APP_ROUTES, isWeb } from '@zonofi/shared';
import { getAllChannelIds } from '@zonofi/seller-rtk-store';
import { ChatContainer, ForwardChatWeb } from '@zonofi/seller-chats-stack';
import Drawer from 'react-modern-drawer';
import { ChannelDetailsScreen } from '../channel-details-screen/ChannelDetailsScreen';

export const ChannelsScreen = ({}) => {
  const navigation = useNavigate();
  const [query, setQuery] = useState({ id: '', name: '' });
  const [queryParameters] = useSearchParams();
  const channelID =
    queryParameters.get('channelId') || queryParameters.get('threadChannelID');

  const [openDetailsDrawer, setOpenDetailsDrawer] = useState(false);
  const [forwardModal, setForwardModal] = useState({
    state: false,
    selectedMsgId: null,
  });
  const navigateToScreen = (id, name) => {
    setQuery({ ...query, id: id, name: name });
  };
  const [toggleUi, setToggleUi] = useState('channels');
  const navigate = useNavigate();
  const [openChannelModal, setOpenChannelModal] = useState(false);
  const getAllChannelIdsW = getAllChannelIds();

  const toggleSwitch = (screen) => {
    switch (screen) {
      case 'channels':
        setToggleUi('channels');
        navigate(
          `${COMMUNICATION_WEB_APP_ROUTES.CHANNELS_DETAILS_SCREEN}?channelId=${getAllChannelIdsW[0]}`
        );
        break;
      case 'thread':
      default:
        setToggleUi('thread');
        navigate(`${COMMUNICATION_WEB_APP_ROUTES.THREADS_SCREEN}`);
        break;
    }
  };

  const renderToggleHeader = () => {
    return (
      <View
        style={{
          position: 'relative',
          justifyContent: 'center',
          height: '8%',
          backgroundColor: '#2D2F39',
        }}
      >
        {isWeb() && (
          <View style={styles.viewSwitcher}>
            <TouchableOpacity
              onPress={() => {
                toggleSwitch('channels');
              }}
            >
              <Text
                style={[
                  {
                    color: toggleUi === 'channels' ? '#e85b49' : 'white',
                    textTransform: 'capitalize',
                    paddingBottom: 6,
                  },
                ]}
              >
                Channels
              </Text>
              {toggleUi === 'channels' && (
                <View
                  style={{
                    width: '100%',
                    height: 3,
                    backgroundColor: '#e85b49',
                    borderRadius: 3,
                  }}
                />
              )}
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                toggleSwitch('thread');
              }}
            >
              <Text
                style={[
                  {
                    color: toggleUi === 'thread' ? '#e85b49' : 'white',
                    textTransform: 'capitalize',
                  },
                ]}
              >
                Threads
              </Text>
              {toggleUi === 'thread' && (
                <View
                  style={{
                    width: '100%',
                    height: 3,
                    backgroundColor: '#e85b49',
                    borderRadius: 3,
                  }}
                />
              )}
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flexDirection: 'row', flex: 1 }}>
        <View
          style={{
            backgroundColor: '#21222b',
            minWidth: 260,
          }}
        >
          {renderToggleHeader()}
          {toggleUi === 'channels' && (
            <ChannelsContainer
              navigation={navigate}
              setOpenChannelModal={setOpenChannelModal}
              setToggleUi={setToggleUi}
              toggleUi={toggleUi}
            />
          )}

          {toggleUi === 'thread' && (
            <ThreadsContainer selectedChannelId={channelID} />
          )}
        </View>
        {toggleUi === 'channels' && (
          <ChatContainer
            setForwardModal={setForwardModal}
            setOpenDetails={setOpenDetailsDrawer}
            channelID={channelID}
            navigateToChannelDetailsScreen={() => {
              navigation(
                `${COMMUNICATION_WEB_APP_ROUTES.CHANNELS_DETAILS_SCREEN}?channelId=${channelID}`
              );
            }}
          />
        )}
        {toggleUi === 'threads' && <Text></Text>}
      </View>
      <Modal transparent visible={openChannelModal}>
        <View style={styles.blur} />
        <View
          style={{
            width: 547,
            height: '80%',
            alignSelf: 'center',
            marginVertical: '5%',
            backgroundColor: 'rgb(33, 34, 43)',
            borderRadius: 12,
          }}
        >
          {!query?.id ? (
            <CreateChannelMain
              navigation={navigateToScreen}
              setOpenChannelModal={setOpenChannelModal}
            />
          ) : (
            <AddChannel
              id={query.id}
              name={query.name}
              goBackOnModal={() => setQuery({ id: null, name: '' })}
              setOpenChannelModal={setOpenChannelModal}
            />
          )}
        </View>
      </Modal>
      <Modal transparent visible={!openChannelModal && forwardModal.state}>
        <View style={styles.blur} />
        <View
          style={{
            width: 547,
            height: '80%',
            backgroundColor: 'rgb(33, 34, 43)',
            borderRadius: 12,
          }}
        >
          <ForwardChatWeb
            selectedMessage={{}}
            setForwardModal={setForwardModal}
            selectedMessageId={forwardModal.selectedMsgId}
            navigation={navigation}
          />
        </View>
      </Modal>
      <Drawer
        open={openDetailsDrawer}
        onClose={() => setOpenDetailsDrawer(false)}
        direction="right"
        style={styles.drawer}
        overlayOpacity={0.2}
      >
        <ChannelDetailsScreen setOpenDetails={setOpenDetailsDrawer} />
      </Drawer>
    </View>
  );
};

const styles = StyleSheet.create({
  viewSwitcher: {
    display: 'flex',
    justifyContent: 'space-around',
    width: '100%',
    // height: '8%',
    backgroundColor: '#2D2F39',
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backdropFilter: 'saturate(180%) blur(12px)',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
  },
  drawer: {
    width: '34vw',
    backgroundColor: 'rgb(27, 28, 35)',
  },
});
