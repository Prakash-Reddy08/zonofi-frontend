import React, { useContext, useState } from 'react';
import './forward-message.scss';
import {
  MessageEnvelope,
  MessagePayload,
  getAllChannels,
  getUserData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Modal } from 'react-bootstrap';
import {
  CustomSvg,
  MessageType,
  RadioButton,
  SHARED_SVGS,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import { TextInput } from '../text-input';
import { Avatar } from '../avatar';
import { DisplayMessage } from '../display-message';
import { MessageInfo } from '../message-info';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { Emoji } from 'emoji-picker-react';
import { usePubNub } from 'pubnub-react';
import uuid from 'react-native-uuid';
import moment from 'moment';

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
  const [text, setText] = useState('');
  const msgUuid = envelope.uuid || envelope.publisher || '';
  const message = envelope.message as MessagePayload;
  const user = message?.user;
  const userName = envelope.message?.['userName'] || user?.fName;
  const channelsList = useAppSelector(getAllChannels);
  const currentChannel = channelsList?.[envelope?.channel];
  const [selectedOption, setSelectedOption] = useState('channel');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const userDetails = useAppSelector(getUserData);

  const onItemPress = (id: string) => {
    if (selectedIds.includes(id)) {
      const temp = selectedIds.filter((x) => x !== id);
      setSelectedIds(temp);
    } else {
      const temp = [...selectedIds, id];
      setSelectedIds(temp);
    }
  };

  const OPTIONS: {
    [key: string]: {
      title: string;
      list: { id: string; name: string; icon?: string }[];
    };
  } = {
    channel: {
      title: 'Channels',
      list: Object.values(channelsList)
        .filter((ch) => ch?.type !== 'app')
        .map((chnl) => ({
          id: chnl.id,
          name: chnl.channelName,
          icon: chnl.emojiId,
        })),
    },
    // thread: {
    //   title: 'Threads',
    //   list: [],
    // },
    // customer: {
    //   title: 'Customers',
    //   list: currentChannel?.channelMembers?.customers?.map((cust) => ({
    //     id: cust.inviteId,
    //     name: cust.companyName || '',
    //   })),
    // },
    // teamMember: {
    //   title: 'Team Members',
    //   list: currentChannel?.channelMembers?.teamMembers?.map((cust) => ({
    //     id: cust.inviteId,
    //     name: cust.employeeName || '',
    //   })),
    // },
  };

  const forwardMessage = async (channel: string) => {
    const msg = {
      _id: uuid.v4() as string,
      text,
      type: MessageType.FORWARD,
      sId: userDetails.id,
      cId: channel,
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
      data: envelope,
    } as MessagePayload;

    await pubnub.publish({ channel, message: msg });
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
          <TextInput
            className="pn-forward__message__textarea"
            placeholder="Add a message if you like…"
            emojiEnabled={true}
            initialText={text}
            onInputChange={(txt) => setText(txt)}
          />
          <div className="pn-forward__message__divider" />
          <div className="pn-forward__original">
            <div className="pn-forward__original__marker" />
            <Avatar
              size="small"
              id={msgUuid}
              title={userName}
              imgUrl={user?.avatar?.contentUrl}
            />
            <div className="pn-forward__original__message">
              <MessageInfo
                userName={userName}
                timetoken={envelope.timetoken as string}
                channel={envelope.channel}
              />
              <DisplayMessage
                messageType={message?.type as MessageType}
                channel={envelope.channel}
                envelope={envelope}
                isEdit={false}
              />
            </div>
          </div>
        </div>
        <div className="pn-forward__container">
          <div className="pn-forward__container__options">
            {Object.entries(OPTIONS).map(([key, { title }]) => (
              <RadioButton
                text={title}
                isSelected={selectedOption === key}
                onPress={() => {
                  setSelectedOption(key);
                  setSelectedIds([]);
                }}
              />
            ))}
          </div>
          <div className="pn-forward__message__divider" />
          <div className="pn-forward__container__header">
            {selectedIds.length === 0 ? (
              <COMMS_SVGS.CheckboxUnchecked
                onClick={() => {
                  const ids = OPTIONS[selectedOption].list.map(({ id }) => id);
                  setSelectedIds(ids);
                }}
              />
            ) : selectedIds.length === OPTIONS[selectedOption].list.length ? (
              <COMMS_SVGS.CheckboxChecked onClick={() => setSelectedIds([])} />
            ) : (
              <COMMS_SVGS.CheckboxNeutral onClick={() => setSelectedIds([])} />
            )}
            Customer Name
          </div>
          <div className="pn-forward__message__divider" />
          <div
            className="pn-forward__container__list"
            style={{ overflow: 'scroll' }}
          >
            {OPTIONS[selectedOption].list.map(({ id, name, icon }) => (
              <div className="pn-forward__container__list__item">
                {selectedIds.includes(id) ? (
                  <COMMS_SVGS.CheckboxChecked onClick={() => onItemPress(id)} />
                ) : (
                  <COMMS_SVGS.CheckboxUnchecked
                    onClick={() => onItemPress(id)}
                  />
                )}
                {icon && <Emoji unified={icon} size={14} />}
                {name}
              </div>
            ))}
          </div>
        </div>
        <div
          className={`pn-forward__button ${
            selectedIds.length === 0 ? 'pn-forward__button__disabled' : ''
          }`}
          onClick={() => {
            Promise.all(selectedIds.map(forwardMessage));
            onClose();
          }}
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
