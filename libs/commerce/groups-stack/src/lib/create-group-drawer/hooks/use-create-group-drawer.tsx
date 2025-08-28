import React, { useState, MouseEvent, useCallback, useRef } from 'react';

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
import { v4 as uuidv4 } from 'uuid';
import { useOuterClick } from './use-outer-click';
import { DropResult } from 'react-beautiful-dnd';
import {
  CustomerGroupType,
  DynamicSegmentState,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllMetricsQuery,
  useLazyGetGroupByIdQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';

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
  setSelectedGroupId: React.Dispatch<React.SetStateAction<string>>;
  groupId?: string;
}

const segmentDetailsInitialState = {
  name: '',
  description: '',
  segmentRules: [],
};

interface MetricValueOptions {
  metricDays: { value: string; label: string }[];
  metricOperator: { value: string; label: string }[];
}

interface MetricOptions {
  metricNames: { value: string; label: string }[];
  metrics?: {
    [key: string]: MetricValueOptions;
  };
}

export const useCreateGroup = ({
  createGroupDrawerState,
  setSelectedGroupId,
  groupId,
}: UseCreateGroupType) => {
  const [groupName, setGroupName] = useState('');
  const [groupDescription, setGroupDescription] = useState('');
  const [isAutomatic, setIsAutomatic] = useState(true);

  const [emoji, setEmoji] = useState<string>('👉');

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getAllMetrics, getAllMetricsReponse] = useLazyGetAllMetricsQuery();
  const [getGroupById, getGroupByIdReponse] = useLazyGetGroupByIdQuery();

  const [emojiPickerShown, setEmojiPickerShown] = useState(false);
  const [segmentDetailsState, setSegmentDetailsState] =
    useState<DynamicSegmentState>(segmentDetailsInitialState);
  const [metricOptions, setMetricOptions] = useState<MetricOptions>({
    metricNames: [],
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

  const pickerRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.create__group-emoji')) return;
    setEmojiPickerShown(false);
  });

  const onChange = (key: string, val: any) => {
    setSegmentDetailsState((prevState) => {
      return {
        ...prevState,
        [key]: val,
      };
    });
  };

  const getMetricOperator = (val) => {
    switch (val) {
      case 'EQUAL':
        return 'Equal to (=)';
      case 'GREATER':
        return 'Greater Than (>)';
      case 'LESS':
        return 'Less Than (<)';
      case 'GREATER_EQUAL':
        return 'Greater Than or Equal to (>=)';
      case 'LESS_EQUAL':
        return 'Less Than or Equal to (<=)';
      case 'BETWEEN':
        return 'In Between (-)';
      default:
        return '';
    }
  };

  React.useEffect(() => {
    setGroupName('');
    setGroupDescription('');
    setEmoji('😊');
    // setSegmentDetailsState(segmentDetailsInitialState);
  }, [createGroupDrawerState]);

  React.useEffect(() => {
    if (createGroupDrawerState?.type === 'CUSTOMER_LIFE_CYCLE') {
      if (groupId && !_.isEmpty(groupId)) {
        getGroupById({
          sellerWorkspaceId: workspaceId,
          groupId,
        });
      } else {
        setGroupName('');
        setGroupDescription('');
        setEmoji('😊');
        onChange('segmentRules', [
          {
            id: uuidv4(),
            metricId: '',
            metricPeriod: '',
            operator: '',
            metricValue: '',
            metricName: '',
            valueFrom: '',
            valueTo: '',
            sequence: 1,
            groupOperator: 'AND',
          },
        ]);
      }
      getAllMetrics({
        sellerWorkspaceId: workspaceId,
        active: true,
      });
    }
  }, [createGroupDrawerState]);

  React.useEffect(() => {
    if (getAllMetricsReponse?.isSuccess && getAllMetricsReponse?.data) {
      const metricNames = getAllMetricsReponse?.data?.map((x) => ({
        value: x?.id,
        label: x?.name,
      }));

      let metrics = {};
      getAllMetricsReponse?.data?.map((item) => {
        const metricDays = item?.availableTimePeriods?.map((x) => ({
          label: `Last ${x} Days`,
          value: x,
        }));
        const metricOperator = item?.validOperators?.map((x) => ({
          label: getMetricOperator(x),
          value: x,
        }));
        metrics = { ...metrics, [item?.id]: { metricDays, metricOperator } };
      });
      setMetricOptions({
        metricNames,
        metrics,
      });
    }
  }, [getAllMetricsReponse]);

  React.useEffect(() => {
    if (
      getGroupByIdReponse?.data &&
      getGroupByIdReponse?.isSuccess &&
      groupId &&
      !_.isEmpty(groupId)
    ) {
      const segmentRules = getGroupByIdReponse?.data?.customerGroupRules?.map(
        (item) => ({
          metricId: item?.metricId,
          metricPeriod: item?.metricPeriod,
          operator: item?.operator,
          ...(item?.operator === 'BETWEEN'
            ? {
                valueFrom: item?.metricValue?.split(',')?.[0],
                valueTo: item?.metricValue?.split(',')?.[1],
              }
            : { metricValue: item?.metricValue }),
          metricValue: item?.metricValue,
          metricName:
            metricOptions?.metricNames?.find((x) => x?.value === item?.metricId)
              ?.label ?? '',
          sequence: item?.sequence,
          groupOperator: item?.groupOperator ?? 'AND',
        })
      );
      getGroupByIdReponse?.data?.parentId &&
        setSelectedGroupId(getGroupByIdReponse?.data?.parentId);
      setGroupName(getGroupByIdReponse?.data?.name);
      setGroupDescription(getGroupByIdReponse?.data?.description);

      setSegmentDetailsState({
        name: getGroupByIdReponse?.data?.name,
        description: getGroupByIdReponse?.data?.description,
        segmentRules:
          segmentRules?.length > 0
            ? segmentRules
            : [
                {
                  id: uuidv4(),
                  metricId: '',
                  metricPeriod: '',
                  operator: '',
                  metricValue: '',
                  metricName: '',
                  valueFrom: '',
                  valueTo: '',
                  sequence: 1,
                  groupOperator: 'AND',
                },
              ],
      });
    }
  }, [getGroupByIdReponse, metricOptions]);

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

  const applyFilterButttonStatus = segmentDetailsState?.segmentRules?.every(
    (item) =>
      !_.isEmpty(item?.metricId) &&
      (!_.isEmpty(item?.metricPeriod) ||
        item?.metricName === 'Number of days since last order') &&
      (!_.isEmpty(item?.metricValue) ||
        (!_.isEmpty(item?.valueFrom) && !_.isEmpty(item?.valueTo))) &&
      !_.isEmpty(item?.operator)
  );

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const reorderedRules = Array.from(segmentDetailsState?.segmentRules);

    const groupOperators = reorderedRules.map((rule) => rule.groupOperator);

    const [removed] = reorderedRules.splice(result.source.index, 1);
    reorderedRules.splice(result.destination.index, 0, removed);

    const updatedRules = reorderedRules.map((rule, index) => ({
      ...rule,
      groupOperator: groupOperators[index],
    }));
    onChange('segmentRules', updatedRules);
  };

  const isButtonDisable = !_.isEmpty(groupName) && !_.isEmpty(groupDescription);

  return {
    emojiPickerShown,
    setEmojiPickerShown,
    groupName,
    setGroupName,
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
    emoji,
    pickerRef,
    groupDescription,
    setGroupDescription,
    isAutomatic,
    setIsAutomatic,
    onChange,
    segmentDetailsState,
    metricOptions,
    getMetricOperator,
    applyFilterButttonStatus,
    handleDragEnd,
    isButtonDisable,
  };
};
