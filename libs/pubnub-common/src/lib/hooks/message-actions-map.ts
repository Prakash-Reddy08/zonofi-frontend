import {
  ChannelTypeEnum,
  MessageEnvelope,
  MessageType,
  getAllChannelsAndThreads,
  getUserData,
  store,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { isOwnMessage } from '../functions';
import { isUndefined } from 'lodash';
import { useMemo } from 'react';
import { isWeb } from '@zonofi/common';

export type MessageActionKeys =
  | 'copy'
  | 'edit'
  | 'reply'
  | 'forward'
  | 'thread'
  | 'delete'
  | 'star'
  | 'pin'
  | 'parse';

export interface MessageActionInterface {
  tooltip: string;
  icon: JSX.Element;
  condition: boolean;
}

const ImageFiles = ['svg', 'gif', 'jpeg', 'jpg', 'png', 'webp', 'bmp'];

export const useGetMessageActionsMap = (
  icons: Record<MessageActionKeys, JSX.Element>,
  envelope: MessageEnvelope
): Record<string, MessageActionInterface> => {
  const { message, actions, channel } = envelope;
  const { text, type, sType, sId, template, media = [] } = message || {};
  const isIssue = type === MessageType.ISSUE;
  const messageType = type === MessageType.ISSUE ? sType || type : type;
  const currentChannel = getAllChannelsAndThreads(store.getState())?.[
    channel || ''
  ];
  const userData = getUserData(store.getState());
  const { inviteUserType = '' } = userData || {};
  const loggedInUser = useGetLoggedInUserType();

  const { type: channelType, status = false } = currentChannel;

  const isOwn = isOwnMessage(sId, currentChannel);

  const editedText = (
    Object.entries(actions?.['updated'] || {}).pop() || []
  ).shift() as string;
  const msgThreads = Object.values(actions?.['thread'] || {});

  const ownThread =
    msgThreads.flatMap((x) => x).find((val) => isOwnMessage(val.uuid)) || false;

  const isPrinicpalTeamMember =
    loggedInUser !== 'distributor' &&
    ['Member', 'CFA'].includes(inviteUserType);

  const messageActions = useMemo(() => {
    const requiredActions: Record<MessageActionKeys, MessageActionInterface> = {
      copy: {
        tooltip: 'Copy Message',
        icon: icons['copy'],
        condition:
          !isIssue &&
          [MessageType.TEXT, MessageType.MEDIA].includes(messageType) &&
          (editedText || text)?.length !== 0,
      },
      edit: {
        tooltip: 'Edit Message',
        icon: icons['edit'],
        condition: !isIssue && isOwn && msgThreads.length === 0,
      },
      reply: {
        tooltip: 'Reply',
        icon: icons['reply'],
        condition: !isIssue,
      },
      forward: {
        tooltip: 'Forward Message',
        icon: icons['forward'],
        condition:
          (!isIssue && channelType === ChannelTypeEnum.CUSTOMER) ||
          (channelType === ChannelTypeEnum.CUSTOMERTHREAD &&
            !isUndefined(template) &&
            loggedInUser !== 'distributor') ||
          (
            [
              ChannelTypeEnum.ISSUETHREAD,
              ChannelTypeEnum.GROUPTHREAD,
            ] as string[]
          ).includes(channelType),
      },
      thread: {
        tooltip: 'Create Thread',
        icon: icons['thread'],
        condition:
          !isIssue &&
          (channelType === ChannelTypeEnum.CUSTOMERTHREAD
            ? status && !ownThread
            : !ownThread),
      },
      delete: {
        tooltip: 'Delete Message',
        icon: icons['delete'],
        condition:
          !isIssue &&
          isOwn &&
          msgThreads.length === 0 &&
          (channelType !== ChannelTypeEnum.CUSTOMERTHREAD ||
            [MessageType.TEXT].includes(messageType)),
      },
      parse: {
        tooltip: 'Parse File',
        icon: icons['parse'],
        condition: media.some(
          (x) =>
            x.cntType.includes('image') ||
            x.cntType.includes('pdf') ||
            ImageFiles.includes(x.cntType)
        ),
      },
      star: { tooltip: 'Star Message', icon: icons['star'], condition: false },
      pin: { tooltip: 'Pin Message', icon: icons['pin'], condition: false },
    };

    const channelActions: Record<ChannelTypeEnum, MessageActionKeys[]> = {
      [ChannelTypeEnum.APP]: [],
      [ChannelTypeEnum.PRINCIPAL]: ['copy', 'forward', 'thread'],
      [ChannelTypeEnum.CUSTOMER]: isPrinicpalTeamMember
        ? ['copy', 'parse', 'edit', 'forward', 'thread', 'delete']
        : ['copy', 'parse', 'edit', 'forward', 'delete'],
      [ChannelTypeEnum.THREAD]: [],
      [ChannelTypeEnum.CUSTOMERTHREAD]: isWeb()
        ? ['copy', 'parse', 'reply', 'forward', 'thread', 'delete']
        : ['copy', 'parse', 'reply', 'forward', 'delete'],
      [ChannelTypeEnum.ISSUETHREAD]: isWeb()
        ? ['copy', 'parse', 'edit', 'reply', 'forward', 'delete']
        : ['copy', 'parse', 'reply', 'forward', 'delete'],
      [ChannelTypeEnum.ZOAI]: [],
      [ChannelTypeEnum.GROUPTHREAD]: isWeb()
        ? ['copy', 'parse', 'edit', 'reply', 'forward', 'delete']
        : ['copy', 'parse', 'reply', 'forward', 'delete'],
    };
    const result: Record<string, MessageActionInterface> = Object.fromEntries(
      channelActions?.[channelType as ChannelTypeEnum]?.map((action) => [
        action,
        requiredActions[action],
      ])
    );
    return result;
  }, [
    icons,
    isIssue,
    messageType,
    editedText,
    text,
    isOwn,
    msgThreads.length,
    channelType,
    template,
    loggedInUser,
    status,
    ownThread,
    media,
    isPrinicpalTeamMember,
  ]);
  return messageActions;
};
