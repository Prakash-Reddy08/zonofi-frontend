import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  useAppSelector,
  getCurrentChannel,
  CampaignScheduleTimingEnum,
  ActiveDateFieldEnum,
  RecurrenceTypeEnum,
  getWorkspaceId,
  dispatch,
  showToast,
  ErrorVariants,
  updateSelectedIds,
  updatedBuyerSelectedIds,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../../../locales';
import { ZONOAPPROUTES } from '../../../constants';
import { useNavigation } from '@react-navigation/native';
import { usePublishCampaignHandler } from './use-publish-campaign-handler';

interface CampaignReviewAndPublishProps {
  campaignId: string;
}

export const useCampaignReviewAndPublish = ({
  campaignId = '',
}: CampaignReviewAndPublishProps) => {
  const navigation = useNavigation();
  const channel = useAppSelector(getCurrentChannel);
  const { sellerWorkspaceId } = channel || {};
  const workspaceId = useAppSelector(getWorkspaceId);

  // States
  const [campaignScheduleType, setCampaignScheduleType] =
    useState<CampaignScheduleTimingEnum | null>(null);

  // Dates
  const [openDate, setOpenDate] = useState(false);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [activeDateField, setActiveDateField] =
    useState<ActiveDateFieldEnum | null>(null);

  // Time
  const [openTime, setOpenTime] = useState(false);
  const [scheduleTime, setScheduleTime] = useState<Date | null>(null);

  // Recurrence
  const [repeatCount, setRepeatCount] = useState<string>('1');
  const [recurrenceType, setRecurrenceType] = useState<string>(
    RecurrenceTypeEnum.DAY
  );
  const [recurrenceDaysByWeek, setRecurrenceDaysByWeek] = useState<string[]>(
    []
  );
  const [monthlyRecurrenceDayType, setMonthlyRecurrenceDayType] =
    useState<string>('');
  const [monthlyRecurrenceState, setMonthlyRecurrenceState] = useState({
    weekNumber: '',
    dayOfWeek: '',
  });
  const [monthlyRecurrenceInput, setMonthlyRecurrenceInput] =
    useState<string>('1');

  // Reset states when type changes
  useEffect(() => {
    setStartDate(null);
    setEndDate(null);
    setOpenTime(false);
    setScheduleTime(null);
    setRepeatCount('1');
    setRecurrenceType(RecurrenceTypeEnum.DAY);
    setRecurrenceDaysByWeek([]);
    setMonthlyRecurrenceDayType('');
    setMonthlyRecurrenceState({ weekNumber: '', dayOfWeek: '' });
    setMonthlyRecurrenceInput('1');
  }, [campaignScheduleType]);

  // Handlers
  const onConfirmDate = useCallback(
    (params: any) => {
      setOpenDate(false);
      if (activeDateField === ActiveDateFieldEnum.START) {
        setStartDate(params.date);
        if (endDate && params.date > endDate) setEndDate(null);
      } else if (activeDateField === ActiveDateFieldEnum.END) {
        setEndDate(params.date);
      }
      setActiveDateField(null);
    },
    [activeDateField, endDate]
  );

  const onConfirmTime = useCallback(({ hours }: any) => {
    setOpenTime(false);
    const selected = new Date();
    selected.setHours(hours);
    selected.setMinutes(0);
    setScheduleTime(selected);
  }, []);

  const getRecurrenceText = useCallback(() => {
    switch (recurrenceType) {
      case RecurrenceTypeEnum.DAY:
        return Strings.DAY;
      case RecurrenceTypeEnum.WEEK:
        return recurrenceDaysByWeek.join(', ');
      case RecurrenceTypeEnum.MONTH:
        return `${Strings.MONTH} ${
          monthlyRecurrenceDayType === 'on_day'
            ? `${Strings.ON_DAY} ${monthlyRecurrenceInput}`
            : `${Strings.ON} ${monthlyRecurrenceState.weekNumber} ${monthlyRecurrenceState.dayOfWeek}`
        }`;
      default:
        return '';
    }
  }, [
    recurrenceType,
    recurrenceDaysByWeek,
    monthlyRecurrenceDayType,
    monthlyRecurrenceInput,
    monthlyRecurrenceState,
  ]);

  // Validation
  const isScheduleValid = useMemo(
    () =>
      campaignScheduleType === CampaignScheduleTimingEnum.SCHEDULE &&
      startDate &&
      scheduleTime,
    [campaignScheduleType, startDate, scheduleTime]
  );

  const isRecurrenceValid = useMemo(
    () =>
      campaignScheduleType === CampaignScheduleTimingEnum.RECURRENCE &&
      startDate &&
      scheduleTime &&
      endDate,
    [campaignScheduleType, startDate, scheduleTime, endDate]
  );

  const isPublishEnabled = useMemo(() => {
    if (!campaignScheduleType) return true;
    return isScheduleValid || isRecurrenceValid;
  }, [campaignScheduleType, isScheduleValid, isRecurrenceValid]);

  // Publish
  const { onPublishCampaignPress, createCampaignResponse } =
    usePublishCampaignHandler({
      campaignId,
      workspaceId,
      sellerWorkspaceId,
      campaignScheduleType,
      startDate,
      endDate,
      scheduleTime,
      repeatCount,
      recurrenceType,
      recurrenceDaysByWeek,
      monthlyRecurrenceDayType,
      monthlyRecurrenceState,
      monthlyRecurrenceInput,
    });

  // Response handling
  useEffect(() => {
    if (createCampaignResponse.isSuccess && createCampaignResponse.data) {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
        screen: ZONOAPPROUTES.PROMOTION_LIST_SCREEN,
      });

      setTimeout(() => {
        dispatch(
          showToast({
            canDisplay: true,
            message: Strings.CAMPAIGN_SENT,
            responseStatus: 'Success',
            type: ErrorVariants.SUCCESS,
          })
        );
      }, 100);
      dispatch(updateSelectedIds([]));
      dispatch(updatedBuyerSelectedIds(null));
    } else if (createCampaignResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message:
            createCampaignResponse?.error?.data?.message ||
            Strings.CAMPAIGN_FAILED,
          responseStatus: 'Warning',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [createCampaignResponse, navigation]);

  return {
    // states
    campaignScheduleType,
    setCampaignScheduleType,
    startDate,
    endDate,
    scheduleTime,
    repeatCount,
    setRepeatCount,
    recurrenceType,
    setRecurrenceType,
    recurrenceDaysByWeek,
    setRecurrenceDaysByWeek,
    monthlyRecurrenceDayType,
    setMonthlyRecurrenceDayType,
    monthlyRecurrenceState,
    setMonthlyRecurrenceState,
    monthlyRecurrenceInput,
    setMonthlyRecurrenceInput,

    // pickers
    openDate,
    setOpenDate,
    openTime,
    setOpenTime,
    activeDateField,
    setActiveDateField,
    onConfirmDate,
    onConfirmTime,

    // helpers
    getRecurrenceText,
    isPublishEnabled,

    // api
    onPublishCampaignPress,
    isLoading: createCampaignResponse?.isLoading,
  };
};
