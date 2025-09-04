import {
  TrackEventType,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import {
  DatePickerModal as RNDatePickerModal,
  DatePickerModalRangeProps,
  DatePickerModalSingleProps,
  DatePickerModalMultiProps,
} from 'react-native-paper-dates';

type DatePickerModalProps =
  | DatePickerModalRangeProps
  | DatePickerModalSingleProps
  | DatePickerModalMultiProps;

export const DatePickerModal: React.FC<DatePickerModalProps> = ({
  onConfirm,
  ...props
}) => {
  const [trackEventAPI] = useTrackEventMutation();
  const handleConfirm = React.useCallback(
    (data: unknown) => {
      onConfirm && onConfirm(data);
      trackEventAPI({ eventType: TrackEventType.CLICK_CALENDAR_APPLY });
    },
    [onConfirm, trackEventAPI],
  );

  return (
    <RNDatePickerModal {...props} onConfirm={handleConfirm} saveLabel="Apply" />
  );
};
