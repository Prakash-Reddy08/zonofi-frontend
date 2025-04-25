import { WorkspacesOutlined } from '@mui/icons-material';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyDeleteInvoiceReminderQuery,
  useLazyGetInvoiceRemindersQuery,
  useScheduleInvoceReminderMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useState } from 'react';
import { PaymentReminderItem, ToastMsg, ToastType } from './interface';
import moment from 'moment';

export const usePaymentReminder = ({
  onClose,
  setToast,
}: {
  onClose: () => void;
  setToast: (val: { toastMessage: string; displayToast: boolean }) => void;
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);

  const [paymentReminderItems, setPaymentReminderItems] = useState<
    PaymentReminderItem[]
  >([]);
  const [deletePopupIndex, setDeletePopupIndex] = useState<number>(-1);
  const [deletedReminderIds, setDeletedReminderIds] = useState<string[]>([]);
  const [toastMsg, setToastMsg] = useState<ToastMsg>({
    toast: false,
    toastType: ToastType.ERROR,
    msg: '',
    title: '',
  });

  const [schedulePaymentReminderReq, schedulePaymentReminderRes] =
    useScheduleInvoceReminderMutation();
  const [getPaymentRemindersReq, getPaymentRemindersRes] =
    useLazyGetInvoiceRemindersQuery();
  const [deletePaymentReminderReq, deletePaymentReminderRes] =
    useLazyDeleteInvoiceReminderQuery();

  const reminderDueOptions = useMemo(
    () => [
      { value: 'before_invoice_duedate', label: 'Before due date' },
      { value: 'after_invoice_duedate', label: 'After due date' },
      { value: 'after_invoice_date', label: 'After invoice date' },
    ],
    []
  );
  console.log(paymentReminderItems, 'return the paymentReminderItems');

  const handleAddNewReminder = () => {
    console.log('Add New Reminder');
    const newReminder: PaymentReminderItem = {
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

  const createPaymentReminder = () => {
    console.log('createpaymentreminder called');
    console.log(paymentReminderItems, 'return the PaymentReminder');
    paymentReminderItems?.map((item) => {
      const body: any = {
        scheduledTime: convertToTimeString(
          Number(item?.reminderDueTime),
          item?.timeMeridian
        ),
        triggerDays: Number(item?.noOfDays),
        triggerCondition: item?.reminderDueOption,
        customerSegmentChannelId: '',
        ...(item?.id ? { id: item.id } : {}),
      };
      schedulePaymentReminderReq({
        body: body,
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
    setToast({
      toastMessage: 'Payment Reminder Scheduled',
      displayToast: true,
    });
  };

  const convertToTimeString = (hour: number, meridian: string): string => {
    const time = moment(`${hour} ${meridian}`, 'h A');
    return time.format('HH:00:00');
  };

  const convertFromTimeString = (
    timeString: string
  ): { hour: string; meridian: 'AM' | 'PM' } => {
    const time = moment(timeString, 'HH:mm:ss');
    return {
      hour: time.format('h'),
      meridian: time.format('A') as 'AM' | 'PM',
    };
  };

  useEffect(() => {
    if (schedulePaymentReminderRes?.isSuccess) {
      onClose();
    } else if (schedulePaymentReminderRes?.isError) {
      setToastMsg({
        toast: true,
        msg: 'Error adding payment reminder',
        title: 'Error',
        toastType: ToastType.ERROR,
      });
    }
  }, [schedulePaymentReminderRes]);

  useEffect(() => {
    if (deletePaymentReminderRes?.isSuccess) {
      onClose();
    } else if (deletePaymentReminderRes?.isSuccess) {
      setToastMsg({
        toast: true,
        msg: 'Error deleting payment reminder',
        title: 'Error',
        toastType: ToastType.ERROR,
      });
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
    toastMsg,
    setToastMsg,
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
    isPaymentReminderUploading: schedulePaymentReminderRes?.isLoading,
  };
};
