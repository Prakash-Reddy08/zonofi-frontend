import { MessageEnvelope } from '@zonofi/common';

// CONVERSATION
export interface ConversationProps {
  onOpenDetails: () => void;
  onGoBack?: () => void;
}

// AVATAR
export type AvatarSizes = 'small' | 'medium' | 'large' | 'mini' | 'x_mini';

export type AvatarVariant = 'user' | 'bot' | 'whatsapp';

export interface AvatarProps {
  id: string;
  size: AvatarSizes;
  title: string;
  variant: AvatarVariant;
  emojiId?: string;
  imgUrl?: string;
}

// CHAT HEADER
export interface ChatHeaderProps {
  onGoBack?: () => void;
  onOpenDetails: () => void;
}

// MESSAGE INPUT
export interface MessageInputProps {
  hidden: boolean;
}

// UNREAD COUNT BUBBLE
export interface UnreadCountBubbleProps {
  unreadMessages: number;
  scrollToBottom: () => void;
}

// MESSAGE TEMPLATE
export interface MessageTemplateProps {
  envelope: MessageEnvelope;
}
