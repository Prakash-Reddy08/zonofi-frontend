import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import moment from 'moment';
import uuid from 'react-native-uuid';
// import { usePublishMessage } from '@zonofi/pubnub-common';
// import {
//   ErrorVariants,
//   getCurrentChannel,
//   getUserData,
//   showToast,
//   updateLoaderState,
//   useAppSelector,
// } from '@zonofi/seller-rtk-store';
// import {
//   MessagePayload,
//   MessageType,
//   TrackEventType,
// } from '@zonofi/seller-rtk-store';
// import { useTrackEventMutation } from '@zonofi/seller-rtk-store';
import { NavigationProp } from '@react-navigation/native';
import { getUserData, TrackEventType, useTrackEventMutation } from '../../auth';
import { usePublishMessage } from '@zonofi/pubnub-common';
import { useAppSelector } from '../../root';
import { getCurrentChannel } from '../../channel';
import { updateLoaderState } from '../slice';
import { MessagePayload, MessageType } from '@zonofi/common';
import { ErrorVariants, showToast } from '../../toast';

interface UseSendActionParams {
  allSelectedItems: any[];
  navigation: NavigationProp<any>;
  successScreen?: string;
  trackeventType?: TrackEventType;
}

export const useSendAction = ({
  allSelectedItems,
  navigation,
  successScreen = '',
  trackeventType,
}: UseSendActionParams) => {
  const dispatch = useDispatch();
  const { publishMessage } = usePublishMessage();
  const [trackEventAPI] = useTrackEventMutation();
  const userDetails = useAppSelector(getUserData);
  const channel = useAppSelector(getCurrentChannel);

  const handleSentPress = useCallback(async () => {
    dispatch(updateLoaderState(true));
    const messageId = uuid.v4() as string;
    const messageData = allSelectedItems.map((invoice) => {
      const { id, docNumber, dueDate, invoiceAmount, docs } = invoice;
      return {
        id,
        docNumber,
        dueDate,
        invoiceAmount,
        docs,
      };
    });

    const message: MessagePayload = {
      cId: channel?.id,
      sId: userDetails?.id,
      type: MessageType.INVOICE_LIST,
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
      chnType: channel?.channelType,
      _v: 2,
      data: messageData,
    };

    try {
      await publishMessage(channel?.id, message, userDetails?.id);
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
          message: 'Something went wrong',
          responseStatus: 'Warning',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [
    allSelectedItems,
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
