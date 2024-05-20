import { Ref, forwardRef } from 'react';
import { ConversationModalRef, ErrorVariants } from '../../types';
import React from 'react';
import { WarningModal } from '../../common';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { usePubNub } from 'pubnub-react';
import { deleteMessage } from '@zonofi/pubnub-common';
import {
  dispatch,
  getDeleteMessage,
  showToast,
  updateDeleteMessage,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../../constants';

interface ConversationModalGroupProps {}

export const ConversationModalGroup = forwardRef(
  (props: ConversationModalGroupProps, ref: Ref<ConversationModalRef>) => {
    const pubnub = usePubNub();
    const warningRef = React.useRef<BottomSheetModal>();
    const deleteMsg = useAppSelector(getDeleteMessage);

    const onDeleteSuccess = () => {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Message deleted successfully',
          responseStatus: '',
          type: ErrorVariants.SUCCESS,
        })
      );
      dispatch(updateDeleteMessage(undefined));
      warningRef.current?.close();
    };

    const onDeleteError = () => {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Failed to delete message',
          responseStatus: '',
          type: ErrorVariants.DANGER,
        })
      );
      dispatch(updateDeleteMessage(undefined));
      warningRef.current?.close();
    };

    const onDeleteMessage = () => {
      deleteMessage(pubnub, deleteMsg, onDeleteSuccess, onDeleteError);
    };

    React.useImperativeHandle(ref, () => ({
      onDeleteMessage: () => warningRef.current?.present(),
    }));

    return (
      <React.Fragment>
        <WarningModal
          ref={warningRef}
          content={Strings.DELETE_MESSAGE_WARNING}
          cancelButtonOnPress={() => warningRef.current?.close()}
          primaryButtonOnPress={onDeleteMessage}
          primaryButtonText={Strings.DELETE}
        />
      </React.Fragment>
    );
  }
);
