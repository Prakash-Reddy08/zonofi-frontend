import {
  ConversationStatusAssigned,
  ConversationStatusGroup,
} from '@zonofi/seller-rtk-store';
import {
  TAGS_MAP,
  TagsKey,
} from './grow-dashboard-customer-conversation/constants';

export const findTagType = (tag: string): TagsKey => {
  return (
    (Object.entries(TAGS_MAP).find(([_, values]) =>
      values.includes(tag)
    )?.[0] as TagsKey) ?? 'custom'
  );
};
export const StatusClassMap: Record<string, string> = {
  [ConversationStatusGroup.OPEN]: 'open',
  [ConversationStatusGroup.INPROGRESS]: 'in-progress',
  [ConversationStatusGroup.CLOSED]: 'closed',
  [ConversationStatusAssigned.ASSIGNED]: 'assigned',
};
export const StatusDisplayMap: Record<string, string> = {
  [ConversationStatusGroup.OPEN]: 'Open',
  [ConversationStatusGroup.INPROGRESS]: 'In Progress',
  [ConversationStatusGroup.CLOSED]: 'Closed',
  [ConversationStatusAssigned.ASSIGNED]: 'Assigned',
};
export const timeAgo = (date: Date | string | number): string => {
  const now = new Date().getTime();
  const past = new Date(date).getTime();
  const diff = Math.floor((now - past) / 1000); // seconds

  if (diff < 60) return `${diff}s`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
  if (diff < 2592000) return `${Math.floor(diff / 86400)}d`;
  if (diff < 31104000) return `${Math.floor(diff / 2592000)}mo`;
  return `${Math.floor(diff / 31104000)}y`;
};

export function getIsoWithMicroseconds(date: Date) {
  return date.toISOString().replace(/\.(\d{3})Z$/, '.$1000Z');
}
