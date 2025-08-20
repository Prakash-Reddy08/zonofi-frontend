import React from 'react';
import { DatePickerModal, TimePickerModal } from 'react-native-paper-dates';

interface DateTimeModalProps {
  modalState: {
    isDateModalVisible: boolean;
    isTimeModalVisible: boolean;
    isStart: boolean;
  };
  schedule: {
    startDate?: Date;
    endDate?: Date;
  };
  toggleDateModal: (isVisible: boolean) => void;
  toggleTimeModal: (isVisible: boolean) => void;
  onConfirmDate: (params: any) => void;
  onConfirmTime: (params: any) => void;
}

export const DateTimeModal: React.FC<DateTimeModalProps> = ({
  modalState,
  schedule,
  toggleDateModal,
  toggleTimeModal,
  onConfirmDate,
  onConfirmTime,
}) => {
  return (
    <>
      <DatePickerModal
        locale="en"
        mode="single"
        visible={modalState.isDateModalVisible}
        onDismiss={() => toggleDateModal(false)}
        date={schedule[modalState.isStart ? 'startDate' : 'endDate']}
        onConfirm={onConfirmDate}
        saveLabel="Apply"
        animationType="slide"
        validRange={{ startDate: new Date() }}
      />
      <TimePickerModal
        visible={modalState.isTimeModalVisible}
        onDismiss={() => toggleTimeModal(false)}
        onConfirm={onConfirmTime}
        hours={
          new Date().getMinutes() > 30
            ? new Date().getHours() + 1
            : new Date().getHours()
        }
        minutes={new Date().getMinutes() > 30 ? 0 : 30}
        confirmLabel="Apply"
        animationType="slide"
        minutesInterval={30}
      />
    </>
  );
};
