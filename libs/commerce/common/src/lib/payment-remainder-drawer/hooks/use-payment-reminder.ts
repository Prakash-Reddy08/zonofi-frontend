import { WorkspacesOutlined } from '@mui/icons-material';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyDeleteInvoiceReminderQuery,
  useLazyGetInvoiceRemindersQuery,
  useScheduleInvoceReminderMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';

export const usePaymentReminder = ({ onClose }: { onClose: () => void }) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [schedulePaymentReminderReq, schedulePaymentReminderRes] =
    useScheduleInvoceReminderMutation();
  const [getPaymentRemindersReq, getPaymentRemindersRes] =
    useLazyGetInvoiceRemindersQuery();
  const [deletePaymentReminderReq, deletePaymentReminderRes] =
    useLazyDeleteInvoiceReminderQuery();
  const reminderDueOptions = [
    { value: 'before_invoice_duedate', label: 'Before due date' },
    { value: 'after_invoice_duedate', label: 'After due date' },
    { value: 'after_invoice_date', label: 'After invoice date' },
  ];
  const [paymentReminderItems, setPaymentReminderItems] = useState<
    {
      id: string;
      reminderDueOption: string;
      reminderDueTime: string;
      timeMeridian: string;
      noOfDays: string;
    }[]
  >([]);
  const [deletePopupIndex, setDeletePopupIndex] = useState<number>(-1);
  const [deletedReminderIds, setDeletedReminderIds] = useState<string[]>([]);

  const closeDrawer = () => {
    onClose();
  };

  const handleAddNewReminder = () => {
    const newReminder = {
      id: '',
      reminderDueOption: reminderDueOptions[0].value,
      reminderDueTime: '10',
      timeMeridian: 'AM',
      noOfDays: '4',
    };

    setPaymentReminderItems((prev) => [...prev, newReminder]);
  };

  const onDeleteReminderClick = (index: number) => {
    setDeletePopupIndex(index);
  };
  const handleCancelClick = () => {
    setDeletePopupIndex(-1);
  };
  const handleDeleteReminder = (index: number, id: string) => {
    setPaymentReminderItems((prevItems) =>
      prevItems.filter((_, i) => i !== index)
    );
    if (id) {
      setDeletedReminderIds((prev) => [...prev, id]);
    }
    setDeletePopupIndex(-1);
  };

  const scheduleReminder = ({
    scheduledTime,
    triggerDays,
    triggerCondition,
  }: {
    scheduledTime: string;
    triggerDays: number;
    triggerCondition: string;
  }) => {
    schedulePaymentReminderReq({
      body: {
        id: '',
        scheduledTime: scheduledTime,
        triggerDays: triggerDays,
        triggerCondition: triggerCondition,
        customerSegmentChannelId: '',
      },
      params: { sellerWorkspaceId: workspaceId },
    });
  };

  const createPaymentReminder = () => {
    paymentReminderItems?.map((item) => {
      schedulePaymentReminderReq({
        body: {
          id: item?.id || '',
          scheduledTime: convertToTimeString(
            Number(item?.reminderDueTime),
            item?.timeMeridian
          ),
          triggerDays: Number(item?.noOfDays),
          triggerCondition: item?.reminderDueOption,
          customerSegmentChannelId: '',
        },
        params: { sellerWorkspaceId: workspaceId },
      });
    });
    deletedReminderIds?.map((item) => {
      deletePaymentReminderReq({
        params: { sellerWorkspaceId: workspaceId },
        body: {
          workspaceId: workspaceId,
          paymentReminderId: item,
        },
      });
    });
  };

  const deleteReminder = ({
    paymentReminderId,
  }: {
    paymentReminderId: string;
  }) => {
    deletePaymentReminderReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: { workspaceId: workspaceId, paymentReminderId: paymentReminderId },
    });
  };

  const convertToTimeString = (hour: number, meridian: string): string => {
    let hours24 = meridian === 'PM' ? (hour % 12) + 12 : hour % 12;
    if (hour === 12 && meridian === 'AM') {
      hours24 = 0; // Midnight
    }
    return `${hours24.toString().padStart(2, '0')}:00:00`;
  };

  const convertFromTimeString = (
    timeString: string
  ): { hour: string; meridian: 'AM' | 'PM' } => {
    const [hoursStr] = timeString.split(':');
    let hours = parseInt(hoursStr, 10);

    const meridian: 'AM' | 'PM' = hours >= 12 ? 'PM' : 'AM';

    // Convert 24-hour to 12-hour format
    if (hours === 0) {
      hours = 12; // Midnight
    } else if (hours > 12) {
      hours = hours - 12;
    }

    return { hour: String(hours), meridian };
  };

  useEffect(() => {
    if (schedulePaymentReminderRes?.isSuccess) {
      closeDrawer();
    }
  }, [schedulePaymentReminderRes]);

  useEffect(() => {
    if (deletePaymentReminderRes?.isSuccess) {
      closeDrawer();
    }
  }, [deletePaymentReminderRes]);

  useEffect(() => {
    getPaymentRemindersReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        workspaceId: workspaceId,
      },
    });
  }, [workspaceId]);

  useEffect(() => {
    if (getPaymentRemindersRes?.isSuccess) {
      const items = getPaymentRemindersRes?.data?.map((item) => {
        const { hour, meridian } = convertFromTimeString(item?.scheduledTime);
        return {
          id: item?.id,
          reminderDueOption: item?.triggerCondition,
          reminderDueTime: hour,
          timeMeridian: meridian,
          noOfDays: item?.triggerDays,
        };
      });
      setPaymentReminderItems(items);
    }
  }, [getPaymentRemindersRes]);

  return {
    scheduleReminder,
    deleteReminder,
    data: getPaymentRemindersRes?.data,
    reminderDueOptions,
    paymentReminderItems,
    setPaymentReminderItems,
    deletePopupIndex,
    setDeletePopupIndex,
    handleAddNewReminder,
    handleDeleteReminder,
    onDeleteReminderClick,
    handleCancelClick,
    createPaymentReminder,
    isPaymentReminderFetching: getPaymentRemindersRes?.isFetching,
  };
};
