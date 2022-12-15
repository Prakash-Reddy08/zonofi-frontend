import React from 'react';
import { View, Text } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { v4 as uuidv4 } from 'uuid';
import { Button, useTheme } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { dispatch, getMessageById, mediaApi } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { usePubNubService } from '@zonofi/seller-utilities';
import { isWeb } from '@zonofi/shared';
import { BottomSheetView } from '@gorhom/bottom-sheet';
import { ForwardChannelsList } from '../../lib';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-easy-icon';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { useBottomSheet } from '@gorhom/bottom-sheet';
/* eslint-disable-next-line */
export interface ForwardChatProps {
  selectedMessage: any;
  handleCloseModal: () => void;
}

export const ForwardChat: React.FC<ForwardChatProps> = ({
  selectedMessage,
  handleCloseModal,
}) => {
  const navigation = useNavigation();
  const [selectedChannels, setSelectedChannels] = React.useState(new Map());
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const { addChannelMessages } = usePubNubService();
  const bootmSheet = useBottomSheet();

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
    const messageID = selectedMessage?._id;
    const mediaID = '';

    let copyMsg: any = {};
    let isMessageWithImages = false;
    const isImageWithoutMessage = !!mediaID;
    const storeMessage = getMessageById(messageID);
    const copyMsgData = storeMessage.data?.items
      ? { ...(storeMessage.data ?? {}), items: storeMessage.data.items }
      : storeMessage.data;
    copyMsg = { ...storeMessage, data: copyMsgData };
    isMessageWithImages = !_.isEmpty(copyMsg.data?.items);

    const message = _.cloneDeep(storeMessage);
    const newMsgId = uuidv4();

    Array.from(selectedChannels.keys()).map(async (channelID) => {
      const channel = selectedChannels.get(channelID);
      message._id = newMsgId;
      message.sSts = 'toBeSent';
      message.cId = channel.id;
      message.chnType = channel.channelType;

      message.media?.forEach((x) => {
        x._id = uuidv4();
        x.cId = channel.id;
      });
      message.sType = 'FRWD';

      if (isMessageWithImages || isImageWithoutMessage) {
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
      navigation.goBack();
    } else {
      bootmSheet.close();
      navigation.navigate(SELLER_NATIVE_APP_ROUTES.CHATS_STACK, {
        screen: SELLER_NATIVE_APP_ROUTES.CHATBOX_SCREEN,
        params: { channelId: Array.from(selectedChannels.keys())[0] },
      });
    }
    handleCloseModal();
  };
  const canSend = selectedChannels.size;

  return (
    <>
      <View
        style={{
          flex: 1,
          backgroundColor: '#21222b',
        }}
      >
        {!isWeb() ? (
          // <Header goBack={() => props.navigation.goBack()} />
          <View />
        ) : (
          <View style={{ alignSelf: 'center', marginTop: 25 }}>
            <Text style={[fonts.regular, fontSize.h1, { color: colors.white }]}>
              Forward to...
            </Text>
          </View>
        )}

        <BottomSheetView style={styles.container}>
          <ForwardChannelsList
            forwardSelectedChannels={selectedChannels}
            onChannelPress={onChannelClicked}
            selectedMessageId={selectedMessage.cId}
          />
        </BottomSheetView>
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
