import { Skeleton } from '@mui/material';
import { SHARED_PNGS, SHARED_SVGS, Tooltip } from '@zonofi/shared';
import { ZoInputText, ZoSelect } from '@zonofi/zo-components';
import React from 'react';
import { PaymentReminderItem } from './hooks/interface';

interface PaymentRemindersProps {
  reminderDueOptions: {
    value: string;
    label: string;
  }[];
  paymentReminderItems: PaymentReminderItem[];
  setPaymentReminderItems: (val: PaymentReminderItem[]) => void;
  deletePopupIndex: number;
  setDeletePopupIndex: (val: number) => void;
  handleAddNewReminder: () => void;
  handleDeleteReminder: (index: number, id: string) => void;
  onDeleteReminderClick: (index: number) => void;
  handleCancelClick: () => void;
  isPaymentReminderFetching: boolean;
}

export const PaymentReminders: React.FC<PaymentRemindersProps> = ({
  reminderDueOptions,
  paymentReminderItems,
  setPaymentReminderItems,
  deletePopupIndex,
  handleAddNewReminder,
  handleDeleteReminder,
  onDeleteReminderClick,
  handleCancelClick,
  isPaymentReminderFetching,
}) => {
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
      </div>
      <div className="set-payment-reminder-drawer-seperator"></div>
      {isPaymentReminderFetching ? (
        <div className="payment-reminders-body">
          <Skeleton height={60} />
        </div>
      ) : (
        <div className="payment-reminders-body">
          {paymentReminderItems?.length === 0 && (
            <div className="payment-reminders-body-empty">
              {/* <img
                src={SHARED_PNGS.InfoBlue3d}
                alt=""
                className="payment-reminders-body-empty-icon"
              /> */}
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
                    value={item?.reminderDueOption || ''}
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
                  <ZoSelect
                    options={Array.from({ length: 12 }, (_, i) => ({
                      label: `${i + 1}`,
                      value: `${i + 1}`,
                    }))}
                    value={item?.reminderDueTime || ''}
                    onSelectValue={(value) => {
                      const updated = [...paymentReminderItems];
                      updated[index].reminderDueTime = value;
                      setPaymentReminderItems(updated);
                    }}
                    placeholder=""
                    customInputStyle={{
                      width: '110px',
                    }}
                    startAdornment={<img src={SHARED_SVGS.ClockBlackIcon} />}
                  />
                  <ZoSelect
                    options={[
                      { label: 'AM', value: 'AM' },
                      { label: 'PM', value: 'PM' },
                    ]}
                    value={item?.timeMeridian || ''}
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
                  <Tooltip title="Delete" arrow>
                    <SHARED_SVGS.DeleteIcon
                      color="#DD360C"
                      className="payment-reminders-body-item-delete-icon"
                      style={{
                        position: 'relative',
                      }}
                    />
                  </Tooltip>
                  {index === deletePopupIndex && (
                    <div className="payment-reminders-body-item-delete-popup">
                      <span className="payment-reminders-body-item-delete-popup-text primary-font-regular">{`Are you sure you want to delete reminder?`}</span>
                      <div className="payment-reminders-body-item-delete-popup-buttons">
                        <span
                          className="cancel-button primary-font-semibold"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCancelClick();
                          }}
                        >
                          Cancel
                        </span>
                        <span
                          className="delete-button primary-font-semibold"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteReminder(index, item?.id);
                          }}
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
      )}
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
  );
};
