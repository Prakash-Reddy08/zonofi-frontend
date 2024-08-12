import { Ref, forwardRef } from 'react';
import React from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { usePubNub } from 'pubnub-react';
import {
  closeChatActionDrawer,
  dispatch,
  showToast,
  updateSelectedMessage,
} from '@zonofi/seller-rtk-store';
import { MessageEnvelope } from '@zonofi/common';
import { deleteMessage } from '@zonofi/chats-native';
import {
  ConversationModalRef,
  CreateIssueModal,
  CreateOrderModal,
  ErrorVariants,
  ForwardMessageBottomModal,
  ImageZoomModal,
  Strings,
  WarningModal,
} from '@zonofi/zono-app';

interface ConversationModalGroupProps {
  envelope: MessageEnvelope;
}

export const ConversationModalGroup = forwardRef(
  (props: ConversationModalGroupProps, ref: Ref<ConversationModalRef>) => {
    const { envelope } = props;
    const pubnub = usePubNub();
    const warningRef = React.useRef<BottomSheetModal>();
    const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
    const createOrderModalRef = React.useRef<BottomSheetModal>(null);
    const createIssueModalRef = React.useRef<BottomSheetModal>(null);
    const [isOpenImageModal, setIsOpenImageModal] = React.useState(false);
    const [selectedImage, setSelectedImage] = React.useState('');
    const onCloseModal = () => {
      dispatch(updateSelectedMessage({ action: null, envelope: undefined }));
    };

    const onDeleteSuccess = () => {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Message deleted successfully',
          responseStatus: '',
          type: ErrorVariants.SUCCESS,
        })
      );
      warningRef.current?.close();
      onCloseModal();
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
      warningRef.current?.close();
      onCloseModal();
    };

    const onDeleteMessage = () => {
      deleteMessage(pubnub, envelope, onDeleteSuccess, onDeleteError);
    };

    React.useImperativeHandle(ref, () => ({
      onDeleteMessage: () => warningRef.current?.present(),
      onForwardMessage: () => bottomSheetModalRef.current?.present(),
      onCreateOrder: () => createOrderModalRef.current?.present(),
      onCreateIssue: () => createIssueModalRef.current?.present(),
      onZoomImage: (url: string) => {
        setSelectedImage(url);
        setIsOpenImageModal(true);
      },
    }));

    return (
      <React.Fragment>
        <WarningModal
          ref={warningRef}
          content={Strings.DELETE_MESSAGE_WARNING}
          cancelButtonOnPress={() => {
            warningRef.current?.close();
            onCloseModal();
          }}
          primaryButtonOnPress={onDeleteMessage}
          primaryButtonText={Strings.DELETE}
        />
        <ForwardMessageBottomModal
          ref={bottomSheetModalRef}
          closeModal={() => {
            bottomSheetModalRef.current?.close();
            onCloseModal();
          }}
          envelope={envelope}
        />
        <CreateIssueModal
          ref={createIssueModalRef}
          envelope={envelope}
          closeModal={() => {
            createIssueModalRef.current?.close();
            onCloseModal();
          }}
        />
        <ImageZoomModal
          isOpen={isOpenImageModal}
          onClose={() => setIsOpenImageModal(false)}
          url={selectedImage}
        />
        <CreateOrderModal
          ref={createOrderModalRef}
          onClose={() => {
            dispatch(closeChatActionDrawer());
            createOrderModalRef.current?.close();
          }}
        />
      </React.Fragment>
    );
  }
);
