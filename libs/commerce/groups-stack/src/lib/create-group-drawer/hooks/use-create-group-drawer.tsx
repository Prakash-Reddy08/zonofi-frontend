import React, {
  useMemo,
  useState,
  MouseEvent,
  useCallback,
  useRef,
} from 'react';

type Category =
  | 'smileys'
  | 'flags'
  | 'music'
  | 'ideas'
  | 'buildings'
  | 'transportation'
  | 'nature'
  | 'work'
  | 'people'
  | 'food'
  | 'animals';

import {
  EmojiEmotions as EmojiEmotionsIcon,
  Flag as FlagIcon,
  MusicNote as MusicNoteIcon,
  Lightbulb as LightbulbIcon,
  LocationCity as LocationCityIcon,
  Public as PublicIcon,
  LocalDrink as LocalDrinkIcon,
  Pets as PetsIcon,
  DirectionsCar as DirectionsCarIcon,
  WorkOutline as WorkOutlineIcon,
  People as PeopleIcon,
} from '@mui/icons-material';
import { useOuterClick } from './use-outer-click';
import { CustomerGroupType } from '@zonofi/seller-rtk-store';

const CATEGORY_ICONS: Record<Category, JSX.Element> = {
  smileys: <EmojiEmotionsIcon />,
  flags: <FlagIcon />,
  music: <MusicNoteIcon />,
  ideas: <LightbulbIcon />,
  buildings: <LocationCityIcon />,
  transportation: <DirectionsCarIcon />,
  work: <WorkOutlineIcon />,
  people: <PeopleIcon />,
  nature: <PublicIcon />,
  food: <LocalDrinkIcon />,
  animals: <PetsIcon />,
};

const getUnifiedCode = (ch: string): string =>
  ch.codePointAt(0)!.toString(16).toUpperCase();

interface UseCreateGroupType {
  createGroupDrawerState: {
    open: boolean;
    type: CustomerGroupType;
  };
}

export const useCreateGroup = ({
  createGroupDrawerState,
}: UseCreateGroupType) => {
  const [routeName, setRouteName] = useState('');
  const [segmentName, setSegmentName] = useState('');

  const [emoji, setEmoji] = useState<string>('👉');

  const inputRef = useRef<HTMLTextAreaElement>(null);

  const [emojiPickerShown, setEmojiPickerShown] = useState(false);

  const [pickerAnchor, setPickerAnchor] = useState<HTMLElement | null>(null);
  const [category, setCategory] = useState<Category>('smileys');
  const [search, setSearch] = useState('');

  const openPicker = (e: MouseEvent<HTMLElement>) =>
    setPickerAnchor(e.currentTarget);
  const closePicker = () => {
    setPickerAnchor(null);
    setSearch('');
  };

  const pickerRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.create__group-emoji')) return;
    setEmojiPickerShown(false);
  });

  React.useEffect(() => {
    setRouteName('');
    setSegmentName('');
    setEmoji('👉');
  }, [createGroupDrawerState]);

  const handleEmojiInsertion = useCallback((emoji: { native: string }) => {
    try {
      if (!('native' in emoji)) return;
      setEmoji(emoji.native);
      setEmojiPickerShown(false);
      if (inputRef.current) inputRef.current.focus();
    } catch (e) {
      console.error(e);
    }
  }, []);

  return {
    emojiPickerShown,
    setEmojiPickerShown,
    routeName,
    setRouteName,
    setEmoji,
    handleEmojiInsertion,
    pickerAnchor,
    setCategory,
    openPicker,
    closePicker,
    CATEGORY_ICONS,
    search,
    setSearch,
    category,
    getUnifiedCode,
    segmentName,
    setSegmentName,
    emoji,
    pickerRef,
  };
};
