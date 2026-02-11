import { FileParams, MessageEnvelope } from '@zonofi/common';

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
export type AvatarSizes =
  | 'small'
  | 'medium'
  | 'large'
  | 'mini'
  | 'x_mini'
  | '2x_mini';

export type AvatarVariant = 'user' | 'bot' | 'whatsapp' | 'locked' | 'group';

export interface AvatarProps {
  id: string;
  size: AvatarSizes;
  title: string;
  variant?: AvatarVariant;
  emojiId?: string;
  imgUrl?: string;
  className?: string;
  isChannel?: boolean;
  isSquare?: boolean;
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
  listRef?: React.MutableRefObject<HTMLDivElement | null>;
  listRefGroupMessages?: React.MutableRefObject<HTMLDivElement | null>;
  /** Selected message IDs for bulk actions (e.g. thread groups). */
  selectedMessageIds?: Set<string>;
  /** Called when a message selection checkbox is toggled. */
  onSelectionChange?: (messageId: string, selected: boolean) => void;
  /** Called when the message list (with date separators) is updated. Used to derive first selected message for bulk actions. */
  onMessagesChange?: (messages: (string | MessageEnvelope)[]) => void;
}

// MESSAGE ITEM
export interface MessageItemProps {
  isAppChannel: boolean;
  envelope: MessageEnvelope;
  navigateToIssueThread: (threadId: string) => void;
  scrollToItem: (msgId: string) => void;
  scrollToItemGroupMessage?: (msgId: string | null) => void;
  channelId: string;
  footerRef?: React.RefObject<HTMLDivElement | null>;
  getWaGroupMessages?: any;
  getWaGroupMessagesResponse?: any;
  showGroupMessages?: boolean;
  key?: string | number;
  timestamp?: string | number;
  focusedMessage?: string | number | null;
  setFocusedMessage?: React.Dispatch<
    React.SetStateAction<string | number | null>
  >;
  listRefGroupMessages?: React.MutableRefObject<HTMLDivElement | null>;
  /** When true, shows a checkbox for selecting the message (e.g. for forward multi-select). */
  selectionMode?: boolean;
  /** Whether this message is selected. Used with selectionMode. */
  selected?: boolean;
  /** Called when the selection checkbox is toggled. messageId and new selected state. */
  onSelectionChange?: (messageId: string, selected: boolean) => void;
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
  timestamp?: string | number;
  scrollToItemGroupMessage?: (msgId: string | null) => void;
  focusedMessage?: string | number | null;
  setFocusedMessage?: React.Dispatch<
    React.SetStateAction<string | number | null>
  >;
  timetoken?: string;
  listRefGroupMessages?: React.MutableRefObject<HTMLDivElement | null>;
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
  | 'modifyTag'
  | 'addTag';

export interface MessageActionProps {
  actions: {
    actionsSection1: MessageActionInterface[];
    actionsSection2: MessageActionInterface[];
  };
  variant: MessageVariant;
  envelope: MessageEnvelope;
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

export type MessageInputModes = 'customer' | 'internal';

export interface MessageLabelProps {
  text: string;
}

export interface MessageBodyProps {
  text: string;
}

export interface ChannelUpdateMessageProps {
  text: string;
  updateTime: string;
}

export interface MessageReactionProps {
  reactions: ReactionList[];
}

export interface MessageModeIterface {
  key: MessageInputModes;
  icon: JSX.Element;
  title: string;
}
