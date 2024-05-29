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
  | 'pin';

export interface MessageActionInterface {
  tooltip: string;
  icon: JSX.Element;
  condition: boolean;
}

export const useGetMessageActionsMap = (
  icons: Record<MessageActionKeys, JSX.Element>,
  envelope: MessageEnvelope
): Record<string, MessageActionInterface> => {
  const { message, actions, channel } = envelope;
  const { text, type, sId, template } = message;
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
          [MessageType.TEXT, MessageType.MEDIA].includes(type) &&
          (editedText || text)?.length !== 0,
      },
      edit: {
        tooltip: 'Edit Message',
        icon: icons['edit'],
        condition: isOwn && msgThreads.length === 0,
      },
      reply: {
        tooltip: 'Reply',
        icon: icons['reply'],
        condition: true,
      },
      forward: {
        tooltip: 'Forward Message',
        icon: icons['forward'],
        condition:
          channelType === ChannelTypeEnum.CUSTOMER ||
          (channelType === ChannelTypeEnum.CUSTOMERTHREAD &&
            !isUndefined(template)),
      },
      thread: {
        tooltip: 'Create Thread',
        icon: icons['thread'],
        condition:
          channelType === ChannelTypeEnum.CUSTOMERTHREAD
            ? status && !ownThread
            : !ownThread,
      },
      delete: {
        tooltip: 'Delete Message',
        icon: icons['delete'],
        condition:
          isOwn &&
          msgThreads.length === 0 &&
          (channelType !== ChannelTypeEnum.CUSTOMERTHREAD ||
            [MessageType.TEXT].includes(type)),
      },
      star: { tooltip: 'Star Message', icon: icons['star'], condition: false },
      pin: { tooltip: 'Pin Message', icon: icons['pin'], condition: false },
    };

    const channelActions: Record<ChannelTypeEnum, MessageActionKeys[]> = {
      [ChannelTypeEnum.APP]: [],
      [ChannelTypeEnum.PRINCIPAL]: ['copy', 'forward', 'thread'],
      [ChannelTypeEnum.CUSTOMER]: isPrinicpalTeamMember
        ? ['copy', 'edit', 'forward', 'thread', 'delete']
        : ['copy', 'edit', 'forward', 'delete'],
      [ChannelTypeEnum.THREAD]: [],
      [ChannelTypeEnum.CUSTOMERTHREAD]: isWeb()
        ? ['copy', 'reply', 'forward', 'thread', 'delete']
        : ['copy', 'reply', 'forward', 'delete'],
      [ChannelTypeEnum.ISSUETHREAD]: isWeb()
        ? ['copy', 'edit', 'reply', 'forward', 'delete']
        : ['copy', 'reply', 'forward', 'delete'],
      [ChannelTypeEnum.ZOAI]: [],
      [ChannelTypeEnum.GROUPTHREAD]: [],
    };
    const result: Record<string, MessageActionInterface> = Object.fromEntries(
      channelActions?.[channelType as ChannelTypeEnum]?.map((action) => [
        action,
        requiredActions[action],
      ])
    );
    return result;
  }, [
    channelType,
    editedText,
    icons,
    isOwn,
    isPrinicpalTeamMember,
    msgThreads.length,
    ownThread,
    status,
    template,
    text,
    type,
  ]);
  return messageActions;
};
