import { useEffect } from 'react';
import moment from 'moment';
import { upperCase } from 'lodash';
import {
  useCreateCampaignMutation,
  dispatch,
  showToast,
  ErrorVariants,
  updateSelectedIds,
  updatedBuyerSelectedIds,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../../../locales';
import { ZONOAPPROUTES } from '../../../constants';
import { useNavigation } from '@react-navigation/native';
import {
  RecurrenceTypeEnum,
  CampaignScheduleTimingEnum,
} from '@zonofi/seller-rtk-store';

const monthlyWeeklyScheduleFinders = {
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

interface UsePublishCampaignHandlerParams {
  campaignId: string;
  campaignScheduleType: CampaignScheduleTimingEnum | null;
  workspaceId: string;
  sellerWorkspaceId?: string;
  startDate: Date | null;
  endDate: Date | null;
  scheduleTime: Date | null;
  repeatCount: string;
  recurrenceType: string;
  recurrenceDaysByWeek: string[];
  monthlyRecurrenceDayType: string;
  monthlyRecurrenceState: { weekNumber: string; dayOfWeek: string };
  monthlyRecurrenceInput: string;
}

export const usePublishCampaignHandler = ({
  campaignId,
  campaignScheduleType,
  workspaceId,
  sellerWorkspaceId,
  startDate,
  endDate,
  scheduleTime,
  repeatCount,
  recurrenceType,
  recurrenceDaysByWeek,
  monthlyRecurrenceDayType,
  monthlyRecurrenceState,
  monthlyRecurrenceInput,
}: UsePublishCampaignHandlerParams) => {
  const navigation = useNavigation();
  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();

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

  useEffect(() => {
    if (createCampaignResponse.isSuccess && createCampaignResponse.data) {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
        screen: ZONOAPPROUTES.PROMOTION_LIST_SCREEN,
      });

      dispatch(updateSelectedIds([]));
      dispatch(updatedBuyerSelectedIds(null));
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
  }, [createCampaignResponse]);

  return {
    onPublishCampaignPress,
    createCampaignResponse,
  };
};
