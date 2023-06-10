import React, { useEffect, useState, useContext } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  AddChannel,
  ChannelsContainer,
  CreateChannelMain,
} from '@zonofi/seller-channels-stack';
import { ThreadsContainer } from '@zonofi/seller-threads-stack';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { COMMUNICATION_WEB_APP_ROUTES, ThemeContext } from '@zonofi/shared';
import {
  dispatch,
  getSelectedChannel,
  getSelectedChannelWorkspaceId,
  getSelectedPrincipal,
  updateChannelNavigation,
  useAppSelector,
  useLazyGetThreadsQuery,
} from '@zonofi/seller-rtk-store';
import { ForwardChatWeb } from '@zonofi/seller-chats-stack';
import Drawer from 'react-modern-drawer';
import { ChannelDetailsScreen } from '../channel-details-screen/ChannelDetailsScreen';

enum ScreenType {
  channel = 'channels',
  thread = 'thread',
}
export const ChannelsScreen = () => {
  const navigation = useNavigate();
  const [query, setQuery] = useState({ id: '', name: '' });
  const [queryParameters] = useSearchParams();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const channelID =
    queryParameters.get('channelId') || queryParameters.get('threadChannelID');
  const [fetchThreadsList, response] = useLazyGetThreadsQuery();
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);

  const [openDetailsDrawer, setOpenDetailsDrawer] = useState(false);
  const [forwardModal, setForwardModal] = useState({
    state: false,
    selectedMsgId: null,
  });
  const navigateToScreen = (id, name) => {
    setQuery({ ...query, id: id, name: name });
  };
  const [toggleUi, setToggleUi] = useState(ScreenType.channel);
  const navigate = useNavigate();
  const [openChannelModal, setOpenChannelModal] = useState(false);
  const selectedChannel = useAppSelector(getSelectedChannel);
  const selectedChannelWorkspaceId = useAppSelector(
    getSelectedChannelWorkspaceId
  );

  const getThread = () => {
    fetchThreadsList(1);
  };

  useEffect(() => {
    if (response.isSuccess) {
      navigate(
        `${COMMUNICATION_WEB_APP_ROUTES.THREADS_SCREEN}?threadChannelID=${response.currentData[0]?.id}`
      );
    }
  }, [response]);
  const toggleSwitch = (screen) => {
    switch (screen) {
      case ScreenType.channel:
        setToggleUi(ScreenType.channel);
        navigate(
          `${COMMUNICATION_WEB_APP_ROUTES.CONVERSATION_SCREEN}?channelId=${selectedChannel?.id}`
        );
        break;
      case ScreenType.thread:
      default:
        setToggleUi(ScreenType.thread);
        getThread();
        break;
    }
  };

  const renderToggleHeader = () => {
    return (
      <View
        style={[
          styles.renderToggleView,
          //@ts-ignore
          {
            backgroundColor: theme?.communication?.background,
            borderRightColor: theme.communication.border,
            borderRightWidth: '4px',
            borderBottomColor: theme.communication.border,
            borderBottomWidth: '1px', 
            borderStyle: 'solid',
            // marginLeft: '1vw',
            marginTop: '8px',
            borderRadius: '4px',
            height: '8vh'
          },
        ]}
      >
        <View
          style={[
            styles.viewSwitcher,
            //@ts-ignore
            {
              borderStyle: 'solid',
              backgroundColor: theme?.communication?.sideListBackground,
            },
          ]}
        >
          <TouchableOpacity
            onPress={() => {
              toggleSwitch(ScreenType.channel);
            }}
          >
            <Text
              style={[
                styles.channelText,
                toggleUi === ScreenType.channel
                  ? {
                      color: theme.text.primary,
                      fontWeight: '800',
                    }
                  : {
                      color: theme.text.primary,
                    },
              ]}
            >
              Channels
            </Text>
            {toggleUi === ScreenType.channel && (
              <View
                style={[
                  { backgroundColor: theme.communication.underline },
                  styles.channelUnderLineUi,
                ]}
              />
            )}
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              toggleSwitch(ScreenType.thread);
            }}
          >
            <Text
              style={[
                styles.channelText,
                toggleUi === ScreenType.thread
                  ? {
                      color: theme.text.primary,
                      fontWeight: '800',
                    }
                  : {
                      color: theme.text.primary,
                    },
              ]}
            >
              Threads
            </Text>

            {toggleUi === ScreenType.thread && (
              <View
                style={[
                  { backgroundColor: theme.communication.underline },
                  styles.channelUnderLineUi,
                ]}
              />
            )}
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View
      style={[
        { backgroundColor: theme.communication.sideListBackground },
        styles.mainContainerView,
      ]}
    >
      <View
        style={[
          { backgroundColor: theme.communication.containerBg },
          styles.subMainContainer,
        ]}
      >
        <TouchableOpacity
          style={[
            //@ts-ignore
            {
              borderStyle: 'solid',
              borderBottomWidth: '4px',
            },
            styles.headerPrimaryView,
          ]}
        >
          {renderToggleHeader()}
        </TouchableOpacity>
        {toggleUi === ScreenType.channel && (
          <ChannelsContainer
            selectedChannelWorkspaceId={selectedChannelWorkspaceId}
            setForwardModal={setForwardModal}
            setOpenChannelModal={setOpenChannelModal}
            setOpenDetails={setOpenDetailsDrawer}
            channelID={channelID}
            navigateToChannelDetailsScreen={() => {
              navigation(
                `${COMMUNICATION_WEB_APP_ROUTES.CHANNELS_DETAILS_SCREEN}?channelId=${channelID}`
              );
            }}
            navigateToOrdersScreen={() => {
              dispatch(updateChannelNavigation('ordersList'));
            }}
            navigateToClaimsScreen={() => {
              dispatch(updateChannelNavigation('claimsList'));
            }}
          />
        )}
        {toggleUi === ScreenType.thread && (
          <ThreadsContainer
            setForwardModal={setForwardModal}
            setOpenDetails={setOpenDetailsDrawer}
            channelID={channelID}
            navigateToChannelDetailsScreen={() => {
              navigation(
                `${COMMUNICATION_WEB_APP_ROUTES.THREAD_DETAILS_SCREEN}?threadChannelID=${channelID}`
              );
            }}
          />
        )}
      </View>
      <Modal transparent visible={openChannelModal}>
        <View style={styles.blur} />
        <View style={styles.createChannelView}>
          {!query?.id ? (
            <CreateChannelMain
              navigation={navigateToScreen}
              setOpenChannelModal={setOpenChannelModal}
            />
          ) : (
            <AddChannel
              id={query.id}
              name={query.name}
              goBackOnModal={() => {
                setQuery({ id: null, name: '' });
                setOpenChannelModal(false);
              }}
              setOpenChannelModal={setOpenChannelModal}
            />
          )}
        </View>
      </Modal>
      <Modal transparent visible={!openChannelModal && forwardModal.state}>
        <View style={styles.blur} />
        <View style={styles.forwardChatView}>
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
        style={{
          ...styles.drawer,
          backgroundColor: theme.communication.sideListBackground,
        }}
        overlayOpacity={0.2}
      >
        <ChannelDetailsScreen setOpenDetails={setOpenDetailsDrawer} />
      </Drawer>
    </View>
  );
};

const styles = StyleSheet.create({
  channelText: {
    textTransform: 'capitalize',
    paddingBottom: 6,
  },
  channelUnderLineUi: {
    width: '100%',
    height: 3,
    borderRadius: 3,
  },
  renderToggleView: {
    position: 'relative',
    justifyContent: 'center',
    // backgroundColor: 'red',
  },
  forwardChatView: {
    width: 547,
    height: '80%',
    backgroundColor: 'rgb(33, 34, 43)',
    borderRadius: 12,
    margin: 'auto',
    alignSelf: 'center',
  },
  createChannelView: {
    width: 547,
    height: '80%',
    alignSelf: 'center',
    marginVertical: '5%',
    backgroundColor: 'rgb(33, 34, 43)',
    borderRadius: 12,
  },
  mainContainerView: {
    height: '100vh',

    // marginHorizontal: 10,
    // marginTop: 10,
  },
  subMainContainer: {
    height: '100%',
    // display: 'flex',
    // flexDirection: 'column',
  },
  headerPrimaryView: {
    width: '30%',
    height: '8vh',
    marginLeft: '12px',
    //@ts-ignore
    // flex: 1,
  },
  viewSwitcher: {
    display: 'flex',
    justifyContent: 'space-around',
    width: '100%',
    height: '8vh',
    backgroundColor: 'white',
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
    width: '32.5vw',
    overflow: 'scroll',
  },
});
