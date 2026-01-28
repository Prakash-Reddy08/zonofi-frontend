import {
  ConversationStatusGroup,
  TagsKey,
  TAGS_MAP,
  CustomerTypeKey,
  getConversationStatusMap,
  store,
  ConversationStatusAssigned,
} from '@zonofi/seller-rtk-store';
import { colors } from '../../../styles';

// 🔹 Status styles
export const StatusClassMap: Record<string, { color: string }> = {
  [ConversationStatusGroup.OPEN]: {
    color: colors['lightTheme'].lightPurple,
  },
  [ConversationStatusGroup.INPROGRESS]: {
    color: colors['lightTheme'].bronzeGold,
  },
  [ConversationStatusGroup.CLOSED]: {
    color: colors['lightTheme'].tropicteal,
  },
  [ConversationStatusAssigned.ASSIGNED]: {
    color: colors['lightTheme'].bronzeGold,
  },
};

// 🔹 Tag styles
export const TagClassMap: Record<
  TagsKey,
  { key: string; color: string; backgroundColor: string }
> = {
  [TagsKey.ORDER]: {
    key: TagsKey.ORDER,
    color: colors['lightTheme'].goldenOak,
    backgroundColor: colors['lightTheme'].lightCream,
  },
  [TagsKey.FINANCIAL]: {
    key: TagsKey.FINANCIAL,
    color: colors['lightTheme'].evergreen,
    backgroundColor: colors['lightTheme'].honeyDew,
  },
  [TagsKey.SUPPORT]: {
    key: TagsKey.SUPPORT,
    color: colors['lightTheme'].cobaltDepth,
    backgroundColor: colors['lightTheme'].lightIceBlue,
  },
  [TagsKey.PERSONAL]: {
    key: TagsKey.PERSONAL,
    color: colors['lightTheme'].mysticIndigo,
    backgroundColor: colors['lightTheme'].paleLilac,
  },
  [TagsKey.URGENT]: {
    key: TagsKey.URGENT,
    color: colors['lightTheme'].darkRedOchre,
    backgroundColor: colors['lightTheme'].paleRose,
  },
  [TagsKey.CUSTOM]: {
    key: TagsKey.CUSTOM,
    color: colors['lightTheme'].jetBlack,
    backgroundColor: colors['lightTheme'].whisperBlue,
  },
};

export const CustomerLifeCycleColors = [
  '#0d47a1',
  '#6a1b9a',
  '#1b5e20',
  '#b71c1c',
  '#e65100',
  '#00695c',
];

// 🔹 Customer styles
export const CustomerClassMap: Record<
  CustomerTypeKey,
  { color: string; backgroundColor: string }
> = {
  [CustomerTypeKey.NEW]: {
    color: colors['lightTheme'].white,
    backgroundColor: colors['lightTheme'].limeGreen,
  },
  [CustomerTypeKey.NEW_LEAD]: {
    color: colors['lightTheme'].white,
    backgroundColor: colors['lightTheme'].brandiesBlue,
  },
};

// 🔹 Utils
export const findStatusCategory = (status: string): ConversationStatusGroup => {
  const STATUS_MAP = getConversationStatusMap(store.getState());

  return (Object.entries(STATUS_MAP)?.find(([_, values]) =>
    values?.includes(status)
  )?.[0] ?? ConversationStatusGroup.OPEN) as ConversationStatusGroup;
};

export const findTagType = (tag: string): TagsKey => {
  return (Object.entries(TAGS_MAP)?.find(([_, values]) =>
    values?.includes(tag)
  )?.[0] ?? TagsKey.CUSTOM) as TagsKey;
};
