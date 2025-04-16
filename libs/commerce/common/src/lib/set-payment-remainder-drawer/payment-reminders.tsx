import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import { ZoButton, ZoInputText, ZoSelect } from '@zonofi/zo-components';
import React, { useState } from 'react';

export const PaymentReminders: React.FC = () => {
  const reminderDueOptions = [
    { value: 'beforeDue', label: 'Before due date' },
    { value: 'afterDue', label: 'After due date' },
    { value: 'afterInvoice', label: 'After invoice date' },
  ];
  const [paymentReminderItems, setPaymentReminderItems] = useState<
    {
      reminderDueOption: string;
      reminderDueTime: string;
      timeMeridian: string;
      noOfDays: string;
    }[]
  >([]);
  const [deletePopupIndex, setDeletePopupIndex] = useState<any>(-1);

  const handleAddNewReminder = () => {
    const newReminder = {
      reminderDueOption: reminderDueOptions[0].label,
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
    console.log('Cancel clicked');
    setDeletePopupIndex(-1);
  };
  const handleDeleteReminder = (index: number) => {
    setPaymentReminderItems((prevItems) =>
      prevItems.filter((_, i) => i !== index)
    );
    setDeletePopupIndex(-1);
  };

  return (
    <div className="payment-reminders">
      <div className="payment-reminders-header">
        <div className="payment-reminders-header-left">
          <span className="payment-reminders-header-left-text primary-font-semibold">
            Payment Reminders
          </span>
          <img
            src={SHARED_SVGS.InfoGrey}
            alt=""
            className="payment-reminders-header-left-icon"
          />
          <span className="payment-reminders-header-left-icon"></span>
        </div>
        <div
          className="payment-reminders-header-right"
          onClick={handleAddNewReminder}
        >
          <img
            src={SHARED_SVGS.AddBlueIcon}
            alt=""
            className="payment-reminders-header-right-icon"
          />
          <span className="payment-reminders-header-right-text">Add new</span>
        </div>
      </div>
      <div className="set-payment-reminder-drawer-seperator"></div>
      <div className="payment-reminders-body">
        {paymentReminderItems?.length === 0 && (
          <div className="payment-reminders-body-empty">
            <img
              src={SHARED_PNGS.InfoBlue3d}
              alt=""
              className="payment-reminders-body-empty-icon"
            />
            <span className="payment-reminders-body-empty-text">
              No Reminders Added
            </span>
          </div>
        )}
        {paymentReminderItems?.map((item, index) => {
          return (
            <div key={index} className="payment-reminders-body-item">
              <div className="payment-reminders-body-item-container">
                <span className="payment-reminders-body-item-container-text">
                  Send
                </span>
                <ZoInputText
                  name={'noOfDays'}
                  onBlur={() => {}}
                  inputFieldProps={{
                    name: '',
                    value: item?.noOfDays,
                    onChange: (e: { target: { value: string } }) => {
                      let value = e.target.value.replace(/[^0-9\s]/g, '');
                      if (Number(value) > 60) {
                        value = '60';
                      } else if (Number(value) < 0) {
                        value = '0';
                      }
                      const updated = [...paymentReminderItems];
                      updated[index].noOfDays = value;
                      setPaymentReminderItems(updated);
                    },
                    style: { width: '30px' },
                  }}
                />
                <span className="payment-reminders-body-item-container-text">
                  days
                </span>
                <ZoSelect
                  options={reminderDueOptions}
                  value={item?.reminderDueOption}
                  onSelectValue={(value) => {
                    const updated = [...paymentReminderItems];
                    updated[index].reminderDueOption = value;
                    setPaymentReminderItems(updated);
                  }}
                  placeholder={'Before Due Date'}
                  customInputStyle={{
                    width: '170px',
                  }}
                />
                <span className="payment-reminders-body-item-container-text">
                  at
                </span>
                <ZoInputText
                  name={'time'}
                  onBlur={() => {}}
                  inputFieldProps={{
                    name: '',
                    value: item?.reminderDueTime,
                    onChange: (e: { target: { value: string } }) => {
                      let value = e.target.value.replace(/[^0-9\s]/g, '');
                      if (Number(value) > 12) {
                        value = '12';
                      } else if (Number(value) < 1) {
                        value = '1';
                      }
                      const updated = [...paymentReminderItems];
                      updated[index].reminderDueTime = value;
                      setPaymentReminderItems(updated);
                    },
                    style: {
                      width: '30px',
                    },
                  }}
                  endAdornment={<img src={SHARED_SVGS.ClockBlackIcon} />}
                />
                <ZoSelect
                  options={[
                    { label: 'AM', value: 'AM' },
                    { label: 'PM', value: 'PM' },
                  ]}
                  value={item?.timeMeridian}
                  onSelectValue={(value) => {
                    const updated = [...paymentReminderItems];
                    updated[index].timeMeridian = value;
                    setPaymentReminderItems(updated);
                  }}
                  placeholder={'AM'}
                  customInputStyle={{
                    width: '70px',
                  }}
                />
              </div>
              <div
                className="payment-reminders-body-item-delete"
                onClick={() => onDeleteReminderClick(index)}
              >
                <img
                  src={SHARED_SVGS.DeleteIconRed}
                  alt=""
                  className="payment-reminders-body-item-delete-icon"
                  style={{
                    position: 'relative',
                  }}
                />
                {index === deletePopupIndex && (
                  <div className="payment-reminders-body-item-delete-popup">
                    <span className="payment-reminders-body-item-delete-popup-text primary-font-semibold">{`Are you sure you want to delete “reminder ${index}”?`}</span>
                    <div className="payment-reminders-body-item-delete-popup-buttons">
                      <span
                        className="cancel-button primary-font-semibold"
                        onClick={() => handleCancelClick()}
                      >
                        Cancel
                      </span>
                      <span
                        className="delete-button primary-font-semibold"
                        onClick={() => handleDeleteReminder(index)}
                      >
                        Delete
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
