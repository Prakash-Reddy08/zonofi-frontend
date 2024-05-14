import React, { useContext, useState } from 'react';
import './forward-message.scss';
import {
  Media,
  MessageEnvelope,
  MessagePayload,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  usePublishMessageMutation,
} from '@zonofi/seller-rtk-store';
import { Modal } from 'react-bootstrap';
import {
  CustomSvg,
  MessageType,
  SHARED_SVGS,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import { TextInput } from '../text-input';
import { usePubNub } from 'pubnub-react';
import uuid from 'react-native-uuid';
import moment from 'moment';
import { MessageItem } from '../message-item';
import { ForwardOptions, ForwardSelectionList } from './forward-selection-list';
import { usePublishMessage } from '@zonofi/pubnub-common';

interface ForwardMessageProps {
  envelope: MessageEnvelope;
  openModal: boolean;
  onClose: () => void;
}

export const ForwardMessage: React.FC<ForwardMessageProps> = ({
  openModal,
  onClose,
  envelope,
}) => {
  const pubnub = usePubNub();
  const { theme } = useContext(ThemeContext);
  const { publishMessage } = usePublishMessage(pubnub);

  const [text, setText] = useState('');
  const [selectedOption, setSelectedOption] =
    useState<ForwardOptions>('channel');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const message = envelope.message as MessagePayload;

  const userDetails = useAppSelector(getUserData);
  const [forwardToCustomer] = usePublishMessageMutation();
  const workspaceId = useAppSelector(getWorkspaceId);

  const updateMessage = (channel?: string) => {
    const env = { ...envelope };
    if (message.media?.length) {
      const updatedMedia: Media[] = (env.message.media || [])?.map((x) => ({
        ...x,
        path: undefined,
      }));
      env.message = { ...message, media: updatedMedia };
    }
    const msg = {
      _id: uuid.v4() as string,
      text,
      type: MessageType.FORWARD,
      sId: userDetails.id,
      cId: channel || '',
      cAt: moment().valueOf(),
      user: {
        name: userDetails?.firstName,
        lName: userDetails?.lastName,
        fName: userDetails?.firstName,
        mbl: userDetails?.mobile,
        email: userDetails?.email,
        id: userDetails?.id,
      },
      chnType: 'M',
      _v: 2,
      data: env,
    } as MessagePayload;
    if (selectedOption === 'customer') {
      msg.template = message.template;
      if (message.type === MessageType.FORWARD) {
        msg.data = message.data;
      }
    }
    return msg;
  };

  const forwardMessage = async (channel: string) => {
    const msg = updateMessage(channel);
    await publishMessage(channel, msg, userDetails?.id);
  };

  const onForwardMessage = () => {
    if (selectedOption === 'customer') {
      forwardToCustomer({
        sellerWorkspaceId: workspaceId,
        inviteIds: selectedIds,
        message: updateMessage(),
      });
    } else {
      selectedIds.map((id) => forwardMessage(id));
    }
    onClose();
  };

  return (
    <Modal
      show={openModal}
      fullscreen
      centered
      style={{ ...globalStyles.modalBackdrop }}
    >
      <div className="pn-forward">
        <div className="pn-forward__header">
          <div>
            <div className="pn-forward__header__text">Forward message</div>
            <div className="pn-forward__header__subText">
              to channels, threads, customers and to your own team members
            </div>
          </div>
          <div style={{ cursor: 'pointer' }} onClick={onClose}>
            <CustomSvg
              svg={SHARED_SVGS.CloseIcon}
              colors={{ fill: theme.closeIcon }}
            />
          </div>
        </div>
        <div className="pn-forward__message">
          {selectedOption !== 'customer' && (
            <>
              <TextInput
                className="pn-forward__message__textarea"
                placeholder="Add a message if you like…"
                emojiEnabled={true}
                initialText={text}
                onInputChange={(txt) => setText(txt)}
                rows={1}
              />
              <div className="pn-forward__message__divider" />
            </>
          )}
          <div className="pn-forward__original">
            <div className="pn-forward__original__marker" />
            <MessageItem envelope={envelope} />
          </div>
        </div>
        <ForwardSelectionList
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          selectedOption={selectedOption}
          setSelectedOption={setSelectedOption}
        />
        <div
          className={`pn-forward__button ${
            selectedIds.length === 0 ? 'pn-forward__button__disabled' : ''
          }`}
          onClick={onForwardMessage}
        >
          <div
            className={`pn-forward__button__text ${
              selectedIds.length === 0
                ? 'pn-forward__button__disabled__text'
                : ''
            }`}
          >
            Forward
          </div>
        </div>
      </div>
    </Modal>
  );
};
