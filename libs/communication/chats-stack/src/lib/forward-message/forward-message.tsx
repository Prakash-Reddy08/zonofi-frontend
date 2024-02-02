import React, { useContext, useState } from 'react';
import './forward-message.scss';
import {
  Media,
  MessageEnvelope,
  MessagePayload,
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
import _ from 'lodash';
import {
  ChannelListItem,
  useGetNestedChannelList,
} from '@zonofi/comms-helpers';
import Icon from 'react-native-easy-icon';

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
  const channelsList = useGetNestedChannelList();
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
      list: ChannelListItem[];
      renderFunction: JSX.Element;
    };
  } = {
    channel: {
      title: 'Channels',
      list: channelsList,
      renderFunction: (
        <ChannelList
          list={channelsList}
          selectedChannels={selectedIds}
          onChannelPress={onItemPress}
        />
      ),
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
    const env = { ...envelope };
    if (message.media?.length) {
      const updatedMedia: Media[] = env.message.media.map((x) => ({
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
      data: env,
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
            rows={1}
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
                onPress={() => setSelectedOption(key)}
              />
            ))}
          </div>
          <div className="pn-forward__message__divider" />
          <div className="pn-forward__container__header">
            {selectedIds.length === 0 ? (
              <COMMS_SVGS.CheckboxUnchecked
                onClick={() => {
                  const ids = OPTIONS[selectedOption].list
                    .filter(({ isFolder }) => !isFolder)
                    .map(({ id }) => id);
                  setSelectedIds(ids);
                }}
              />
            ) : selectedIds.length === OPTIONS[selectedOption].list.length ? (
              <COMMS_SVGS.CheckboxChecked onClick={() => setSelectedIds([])} />
            ) : (
              <COMMS_SVGS.CheckboxNeutral onClick={() => setSelectedIds([])} />
            )}
            {`${_.startCase(_.camelCase(selectedOption))} Name`}
          </div>
          <div className="pn-forward__message__divider" />
          {OPTIONS[selectedOption].renderFunction}
        </div>
        <div
          className={`pn-forward__button ${
            selectedIds.length === 0 ? 'pn-forward__button__disabled' : ''
          }`}
          onClick={() => {
            selectedIds.map(forwardMessage);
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

interface ChannelListProps {
  list: ChannelListItem[];
  selectedChannels: string[];
  onChannelPress: (id: string) => void;
}

const ChannelList: React.FC<ChannelListProps> = ({
  list,
  selectedChannels,
  onChannelPress,
}) => {
  const folders: string[] = [];

  const filterNestedList = (list: ChannelListItem[]) => {
    return list.filter((item) => {
      if (item.isFolder && item.child && item.child.length > 0) {
        folders.push(item.id);
        item.child = filterNestedList(item.child);
      }
      return !item.isFolder || (item.child && item.child.length > 0);
    });
  };

  const filteredList = filterNestedList(list);
  const [expanded, setExpanded] = useState<string[]>(folders);

  const onFolderClick = (id: string) => {
    if (expanded.includes(id)) {
      setExpanded((prev) => prev.filter((x) => x !== id));
    } else {
      setExpanded((prev) => [...prev, id]);
    }
  };

  const renderListItem = (item: ChannelListItem) => {
    const { id, isFolder, name, child = [], iconId, isRoot } = item;
    const isExpanded = expanded.includes(id);

    return (
      <div
        key={id}
        className={`pn-forward__container__list__item ${
          isFolder
            ? 'pn-forward__container__list__folder'
            : isRoot
            ? 'pn-forward__container__list__root-channel'
            : ''
        }`}
      >
        <div style={{ position: 'absolute', left: 48 }}>
          {isFolder ? (
            <span style={{ height: 16, width: 16 }} />
          ) : selectedChannels.includes(id) ? (
            <COMMS_SVGS.CheckboxChecked onClick={() => onChannelPress(id)} />
          ) : (
            <COMMS_SVGS.CheckboxUnchecked onClick={() => onChannelPress(id)} />
          )}
        </div>
        <div
          className="pn-forward__container__list__item"
          onClick={() => {
            if (isFolder) {
              onFolderClick(id);
            }
          }}
        >
          {isFolder ? (
            <Icon
              name={isExpanded ? 'caretdown' : 'caretright'}
              size={14}
              color="#BFC0C2"
              type="antdesign"
            />
          ) : (
            <Emoji unified={iconId || 'U+1F310'} size={14} />
          )}
          {name}
        </div>
        {isFolder && isExpanded && (
          <ChannelList
            list={child || []}
            selectedChannels={selectedChannels}
            onChannelPress={onChannelPress}
          />
        )}
      </div>
    );
  };

  return (
    <div className="pn-forward__container__list">
      {filteredList.map(renderListItem)}
    </div>
  );
};
