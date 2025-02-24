import { MessageEnvelope } from '@zonofi/common';

// CONVERSATION
export interface ConversationProps {
  onOpenDetails: () => void;
  onGoBack?: () => void;
  navigateToIssueThread: (threadId: string) => void;
}

// CHAT HEADER
export interface ChatHeaderProps {
  onGoBack?: () => void;
  onOpenDetails: () => void;
  onCartPress?: () => void;
}

// AVATAR
export type AvatarSizes = 'small' | 'medium' | 'large' | 'mini' | 'x_mini';

export type AvatarVariant = 'user' | 'bot' | 'whatsapp' | 'locked';

export interface AvatarProps {
  id: string;
  size: AvatarSizes;
  title: string;
  variant?: AvatarVariant;
  emojiId?: string;
  imgUrl?: string;
  className?: string;
}

// UNREAD COUNT BUBBLE
export interface UnreadCountBubbleProps {
  unreadMessages: number;
  scrollToBottom?: () => void;
}

// MESSAGE LIST
export interface MessageListProps {
  isAppChannel: boolean;
  navigateToIssueThread: (threadId: string) => void;
  channelId?: string;
  footerRef?: React.RefObject<HTMLDivElement | null>;
  messages?: MessageEnvelope[];
  showGroupMessages?: boolean;
}

// MESSAGE ITEM
export interface MessageItemProps {
  isAppChannel: boolean;
  envelope: MessageEnvelope;
  navigateToIssueThread: (threadId: string) => void;
  scrollToItem: (msgId: string) => void;
  channelId: string;
  footerRef?: React.RefObject<HTMLDivElement | null>;
  getWaGroupMessages?: any;
  getWaGroupMessagesResponse?: any;
  showGroupMessages?: boolean;
  key?: string | number;
}

// MESSAGE TEMPLATE
export type MessageVariant = 'sender' | 'receiver';

export interface ReactionList {
  emoji: string;
  count: number;
}

export interface Reactions {
  uuid: string;
  actionTimetoken: number | string;
}

export interface MessageTemplateProps {
  envelope: MessageEnvelope;
  scrollToItem?: (msgId: string) => void;
  customStyles?: any;
  replyData?: any;
  key?: string | number;
  showGroupMessages?: boolean;
  msgId?: string;
}

export interface FileParams {
  link?: string;
  filename?: string;
  fileName?:string;
  caption?: string;
}

export interface ImageViewProps extends FileParams {
  templateName: string;
  onLongPress?: () => void;
}

// MESSAGE ACTIONS
export type MessageActionKeys =
  | 'copy'
  | 'reply'
  | 'forward'
  | 'issue'
  | 'delete'
  | 'parse'
  | 'info'
  | 'updateTag';
//   | 'edit'
//   | 'star'
//   | 'pin'

export interface MessageActionProps {
  actions: MessageActionInterface[];
  posX: number;
  variant: MessageVariant;
}

export type MessageActionsData = Record<
  MessageActionKeys,
  MessageActionInterface
>;

export interface MessageActionInterface {
  title: string;
  icon: string;
  condition: boolean;
  onPress: () => void;
}

// MESSAGE INPUT
export interface MessageInputProps {
  hidden: boolean;
  channelId?: string;
}

export interface MessageTagProps {
  text: string;
}

export interface MessageBodyProps {
  text: string;
}

export interface ChannelUpdateMessageProps {
  text: string;
  updateTime: string;
}
