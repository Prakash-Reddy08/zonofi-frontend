import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ChatBoxScreen } from '../chatbox-screen/ChatboxScreen';
import {
  AddChannel,
  ChannelsContainer,
  CreateChannelMain,
} from '@zonofi/seller-channels-stack';
import { useNavigate } from 'react-router-dom';
import { ChannelDetailsScreen } from '../channel-details-screen/ChannelDetailsScreen';
import { ForwardChatWeb } from '@zonofi/seller-chats-stack';

export const ChannelsScreen = ({}) => {
  const navigate = useNavigate();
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
  const [showEvents, setShowEvents] = useState(true);

  const renderLayout = () => {
    if (true) {
      return (
        <View style={{ flex: 0.7 }}>
          <ChannelDetailsScreen />
        </View>
      );
    }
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
              <ChatBoxScreen setForwardModal={setForwardModal} />
            </View>
          </View>
        </View>
        {renderLayout()}
        {openChannelModal && (
          <>
            <View style={styles.blur} />
            <View
              style={{
                width: 547,
                height: '80%',
                backgroundColor: 'rgb(33, 34, 43)',
                zIndex: 99999,
                margin: 'auto',
                marginRight: '30%',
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
          </>
        )}
        {!openChannelModal && forwardModal.state && (
          <>
            <View style={styles.blur} />
            <View
              style={{
                width: 547,
                height: '80%',
                backgroundColor: 'rgb(33, 34, 43)',
                zIndex: 99999,
                margin: 'auto',
                marginRight: '30%',
                borderRadius: 12,
              }}
            >
              <ForwardChatWeb
                selectedMessage={{}}
                setForwardModal={setForwardModal}
                selectedMessageId={forwardModal.selectedMsgId}
                navigation={navigate}
              />
            </View>
          </>
        )}
      </View>
    </View>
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
    zIndex: 99999,
    height: '100%',
  },
});
