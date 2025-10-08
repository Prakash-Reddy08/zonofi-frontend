import { useCallback } from 'react';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';
import {
  ErrorVariants,
  getCurrentChannel,
  getUserData,
  showToast,
  updateLoaderState,
  useAppSelector,
  useTrackEventMutation,
  TrackEventType,
  dispatch,
  updateAllSelectedItem,
} from '@zonofi/seller-rtk-store';
import { NavigationProp } from '@react-navigation/native';
import { MessagePayload, MessageType } from '@zonofi/common';
import { usePublishMessage } from '@zonofi/chats-common';
import { Strings } from '../locales';

interface UseSendActionParams {
  navigation: NavigationProp<any>;
  successScreen?: string;
  trackeventType?: TrackEventType;
  messageType?: MessageType;
  messageData?: any[];
}

export const useSendAction = ({
  navigation,
  successScreen = '',
  trackeventType,
  messageType,
  messageData,
}: UseSendActionParams) => {
  const { publishMessage } = usePublishMessage();
  const [trackEventAPI] = useTrackEventMutation();
  const userDetails = useAppSelector(getUserData);
  const channel = useAppSelector(getCurrentChannel);
  const { id: channelId, channelType } = channel || {};

  const handleSentPress = useCallback(async () => {
    dispatch(updateLoaderState(true));
    const messageId = uuidv4() as string;

    const message: MessagePayload = {
      cId: channelId,
      sId: userDetails?.id,
      //@ts-ignore
      type: messageType,
      _id: messageId,
      cAt: moment().valueOf(),
      user: {
        lName: userDetails?.lastName,
        fName: userDetails?.firstName,
        mbl: userDetails?.mobile,
        //@ts-ignore
        email: userDetails?.email,
        id: userDetails?.id,
      },
      chnType: channelType,
      _v: 2,
      data: messageData,
    };

    try {
      await publishMessage({ channelId: String(channelId), message });
      if (trackeventType) {
        trackEventAPI({ eventType: trackeventType });
      }
      dispatch(updateLoaderState(false));
      //@ts-ignore
      navigation.navigate(successScreen);
    } catch {
      dispatch(updateLoaderState(false));
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.SOMETHING_WENT_WRONG,
          responseStatus: 'Warning',
          type: ErrorVariants.WARNING,
        })
      );
    } finally {
      dispatch(updateAllSelectedItem({}));
    }
  }, [
    channel,
    userDetails,
    dispatch,
    publishMessage,
    trackEventAPI,
    navigation,
    trackeventType,
  ]);

  return { handleSentPress };
};
