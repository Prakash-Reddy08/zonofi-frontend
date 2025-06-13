import React, { useMemo, useState, MouseEvent } from 'react';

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

const EMOJI_LIB: Record<Category, string[]> = {
  smileys: [
    '😀',
    '😃',
    '😄',
    '😁',
    '😆',
    '😂',
    '😊',
    '😍',
    '🤗',
    '😎',
    '😏',
    '😢',
    '😭',
    '😡',
    '🤔',
    '🙌',
    '👍',
    '🙏',
    '😇',
    '😬',
    '😴',
    '🥳',
    '🤩',
  ],
  flags: [
    '🏳️',
    '🚩',
    '🏴‍☠️',
    '🏳️‍🌈',
    '🇺🇸',
    '🇮🇳',
    '🇬🇧',
    '🇨🇦',
    '🇯🇵',
    '🇩🇪',
    '🇫🇷',
    '🇦🇺',
    '🇸🇬',
    '🇦🇪',
    '🇧🇷',
    '🇪🇸',
  ],
  music: ['🎵', '🎶', '🎤', '🎧', '🎸', '🎷', '🎹', '🥁', '📻', '🎼', '🎺'],
  ideas: ['💡', '📌', '🔦', '🕯️', '🧠', '📝', '📎', '🧾', '📋'],
  buildings: [
    '🏠',
    '🏡',
    '🏢',
    '🏬',
    '🏭',
    '🏰',
    '🏯',
    '🏫',
    '🏥',
    '🏪',
    '🏛️',
    '🕌',
    '🛕',
  ],
  nature: [
    '🌍',
    '🌞',
    '🌝',
    '🌿',
    '🌴',
    '🌲',
    '🌳',
    '🌸',
    '🍀',
    '🍁',
    '⛰️',
    '🏜️',
    '🌊',
    '🌧️',
  ],
  food: [
    '🍎',
    '🍔',
    '🍕',
    '🍣',
    '🍩',
    '🍺',
    '🍷',
    '🍛',
    '🥗',
    '🍪',
    '🍿',
    '🥘',
    '🍜',
    '🥤',
  ],
  animals: [
    '🐶',
    '🐱',
    '🐭',
    '🐼',
    '🐸',
    '🦁',
    '🐮',
    '🐷',
    '🐵',
    '🦊',
    '🐰',
    '🐯',
    '🐦',
    '🦉',
  ],
  transportation: [
    '🚗',
    '🚕',
    '🚙',
    '🚌',
    '🚎',
    '🏍️',
    '🚓',
    '🚑',
    '🚚',
    '🚛',
    '🚜',
    '🛺',
    '🚒',
  ],
  work: ['💼', '📈', '📊', '📅', '🗂️', '🗃️', '🗓️', '🧾', '🖋️', '📇'],
  people: ['👨‍💼', '👩‍💼', '🧑‍💼', '👨‍🔧', '👩‍🔧', '👨‍🏫', '👩‍🏫', '🧑‍🤝‍🧑', '👨‍👩‍👧‍👦', '🧍', '🧎'],
};
interface EmojiData {
  id: string;
  char: string;
}

const getUnifiedCode = (ch: string): string =>
  ch.codePointAt(0)!.toString(16).toUpperCase();

export const useCreateGroup = () => {
  const [routeName, setRouteName] = useState('');
  const [segmentName, setSegmentName] = useState('');
  const [emojiData, setEmojiData] = useState<EmojiData>(() => {
    const initialChar = '👉';
    return { char: initialChar, id: getUnifiedCode(initialChar) };
  });

  const [pickerAnchor, setPickerAnchor] = useState<HTMLElement | null>(null);
  const [category, setCategory] = useState<Category>('smileys');
  const [search, setSearch] = useState('');

  const openPicker = (e: MouseEvent<HTMLElement>) =>
    setPickerAnchor(e.currentTarget);
  const closePicker = () => {
    setPickerAnchor(null);
    setSearch('');
  };

  const filteredEmojis = useMemo(
    () => EMOJI_LIB[category].filter((e) => e.includes(search)),
    [category, search]
  );

  return {
    filteredEmojis,
    routeName,
    setRouteName,
    emojiData,
    setEmojiData,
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
  };
};
