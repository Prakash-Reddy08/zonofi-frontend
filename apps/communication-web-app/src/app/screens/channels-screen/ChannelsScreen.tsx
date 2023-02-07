import React, { useState } from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import {
  AddChannel,
  ChannelsContainer,
  CreateChannelMain,
} from '@zonofi/seller-channels-stack';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ChannelDetailsScreen } from '../channel-details-screen/ChannelDetailsScreen';
import { ChatContainer, ForwardChatWeb } from '@zonofi/seller-chats-stack';
import Drawer from 'react-modern-drawer';
import 'react-modern-drawer/dist/index.css';
import { COMMUNICATION_WEB_APP_ROUTES } from '@zonofi/shared';

export const ChannelsScreen = () => {
  const navigation = useNavigate();
  const [queryParameters] = useSearchParams();
  const channelID = queryParameters.get('channelId');

  const [query, setQuery] = useState({
    id: '',
    name: '',
  });
  const [forwardModal, setForwardModal] = useState({
    state: false,
    selectedMsgId: null,
  });

  const navigateToScreen = (id, name) => {
    setQuery({
      ...query,
      id: id,
      name: name,
    });
  };
  const [openChannelModal, setOpenChannelModal] = useState(false);
  const [openDetailsDrawer, setOpenDetailsDrawer] = useState(false);

  return (
    <>
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', flex: 1 }}>
          <View
            style={{
              backgroundColor: '#21222b',
              minWidth: 260,
            }}
          >
            <ChannelsContainer
              navigation={navigateToScreen}
              setOpenChannelModal={setOpenChannelModal}
            />
          </View>
          <View style={{ flex: 1 }}>
            <View style={{ flex: 1, flexDirection: 'row' }}>
              <View
                style={{
                  flex: 1,
                }}
              >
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
              </View>
            </View>
          </View>
        </View>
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
    </>
  );
};

const styles = StyleSheet.create({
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
