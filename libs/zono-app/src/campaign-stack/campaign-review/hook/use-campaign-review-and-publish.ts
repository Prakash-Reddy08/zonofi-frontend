import { useState, useEffect, useCallback, useMemo } from 'react';
import moment from 'moment';
import { isNil, upperCase } from 'lodash';
import {
  useAppSelector,
  getCurrentChannel,
  CampaignScheduleTimingEnum,
  ActiveDateFieldEnum,
  RecurrenceTypeEnum,
  useCreateCampaignMutation,
  getWorkspaceId,
  dispatch,
  showToast,
  ErrorVariants,
  updateSelectedIds,
  updatedBuyerSelectedIds,
  getCampaignScheduleDetails,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../../../locales';
import { ZONOAPPROUTES } from '../../../constants';
import { useNavigation } from '@react-navigation/native';

export const monthlyWeeklyScheduleFinders = {
  FIRST: 1,
  SECOND: 2,
  THIRD: 3,
  FOURTH: 4,
  LAST: 5,
  Sunday: '0',
  Monday: '1',
  Tuesday: '2',
  Wednesday: '3',
  Thursday: '4',
  Friday: '5',
  Saturday: '6',
};

interface CampaignReviewAndPublishProps {
  campaignId: string;
  isEdit?: boolean;
}

export const useCampaignReviewAndPublish = ({
  campaignId = '',
  isEdit = false,
}: CampaignReviewAndPublishProps) => {
  const navigation = useNavigation();
  const channel = useAppSelector(getCurrentChannel);
  const { sellerWorkspaceId } = channel || {};
  const workspaceId = useAppSelector(getWorkspaceId);
  const scheduleDetails = useAppSelector(getCampaignScheduleDetails);

  // API
  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();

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

  useEffect(() => {
    if (isEdit && !isNil(scheduleDetails)) {
      const {
        endDate,
        repeatFrequency,
        repeatType,
        startDate,
        triggerOnDay,
        weekDays,
      } = scheduleDetails;

      const localStart = startDate
        ? moment.utc(startDate).local().toDate()
        : null;
      const localEnd = endDate ? moment.utc(endDate).local().toDate() : null;

      if (startDate && !endDate) {
        setCampaignScheduleType(CampaignScheduleTimingEnum.SCHEDULE);
        setStartDate(localStart);
        setScheduleTime(localStart);
      } else if (startDate && endDate) {
        setCampaignScheduleType(CampaignScheduleTimingEnum.RECURRENCE);
        setStartDate(localStart);
        setEndDate(localEnd);
        setScheduleTime(localStart);
        setRepeatCount(repeatFrequency?.toString?.() || '1');
        setRecurrenceType(
          repeatType?.toLowerCase?.() || RecurrenceTypeEnum.DAY
        );

        if (repeatType?.toLowerCase?.() === RecurrenceTypeEnum.WEEK) {
          const selectedDays: string[] = [];
          if (weekDays) {
            Object.entries(monthlyWeeklyScheduleFinders).forEach(
              ([key, val]) => {
                if (weekDays?.includes(val) && isNaN(Number(key))) {
                  selectedDays.push(key);
                }
              }
            );
          }
          setRecurrenceDaysByWeek(selectedDays);
        } else if (repeatType?.toLowerCase?.() === RecurrenceTypeEnum.MONTH) {
          if (triggerOnDay && !weekDays) {
            setMonthlyRecurrenceDayType('on_day');
            setMonthlyRecurrenceInput(String(triggerOnDay));
          } else if (triggerOnDay && weekDays) {
            const weekNumberKey = Object.entries(
              monthlyWeeklyScheduleFinders
            ).find(([_, val]) => val === triggerOnDay)?.[0];
            const dayOfWeekKey = Object.entries(
              monthlyWeeklyScheduleFinders
            ).find(([_, val]) => val === weekDays)?.[0];

            setMonthlyRecurrenceDayType('on_the');
            setMonthlyRecurrenceState({
              weekNumber: weekNumberKey || '',
              dayOfWeek: dayOfWeekKey || '',
            });
          }
        }
      }
    }
  }, [isEdit, scheduleDetails]);

  // Reset states when type changes
  useEffect(() => {
    if (!isEdit) {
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
    }
  }, [campaignScheduleType, isEdit]);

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
  const onPublishCampaignPress = () => {
    const formData = new FormData();
    formData.append('id', campaignId);
    formData.append('audienceType', 'static');

    if (!campaignScheduleType) {
      //@ts-ignore
      formData.append('sendNow', true);
      //@ts-ignore
      formData.append('isRecurring', false);
    }

    if (campaignScheduleType === CampaignScheduleTimingEnum.SCHEDULE) {
      //@ts-ignore
      formData.append('sendNow', false);
      //@ts-ignore
      formData.append('isRecurring', true);
      formData.append(
        'startDate',
        `${moment(startDate).format('YYYY-MM-DD')} ${moment(scheduleTime).format('HH:mm:ss')}`
      );
    }

    if (campaignScheduleType === CampaignScheduleTimingEnum.RECURRENCE) {
      //@ts-ignore
      formData.append('sendNow', true);
      //@ts-ignore
      formData.append('isRecurring', true);
      formData.append(
        'startDate',
        `${moment(startDate).format('YYYY-MM-DD')} ${moment(scheduleTime).format('HH:mm:ss')}`
      );

      formData.append(
        'endDate',
        `${moment(endDate).format('YYYY-MM-DD')} 00:00:00`
      );
      formData.append('repeatFrequency', repeatCount);
      formData.append('repeatType', upperCase(recurrenceType));

      if (recurrenceType === RecurrenceTypeEnum.WEEK) {
        const weekDays = recurrenceDaysByWeek
          .map(
            (day) =>
              monthlyWeeklyScheduleFinders[
                day as keyof typeof monthlyWeeklyScheduleFinders
              ]
          )
          .join('');
        formData.append('weekDays', weekDays);
      }

      if (recurrenceType === RecurrenceTypeEnum.MONTH) {
        if (monthlyRecurrenceDayType === 'on_day') {
          formData.append('triggerOnDay', monthlyRecurrenceInput);
        } else {
          formData.append(
            'triggerOnDay',
            String(
              monthlyWeeklyScheduleFinders[
                monthlyRecurrenceState?.weekNumber as keyof typeof monthlyWeeklyScheduleFinders
              ]
            )
          );
          formData.append(
            'weekDays',
            String(
              monthlyWeeklyScheduleFinders[
                monthlyRecurrenceState?.dayOfWeek as keyof typeof monthlyWeeklyScheduleFinders
              ]
            )
          );
        }
      }
    }

    createCampaign({
      workspaceId,
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      body: formData,
    });
  };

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
    createCampaignResponse,
    onPublishCampaignPress,
    isLoading: createCampaignResponse?.isLoading,
  };
};
