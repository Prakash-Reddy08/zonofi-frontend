import React from 'react';
import './invoice-card.scss';
import { TouchableOpacity } from '../../common';
import { SVGS } from '../../assets';
import { Divider, StatusBadge } from '../../components';
import {
  DividerColorVariant,
  InvoiceStatusEnum,
  MessageStatus,
} from '../../constants';
import {
  dispatch,
  getSelectedItems,
  Invoice,
  updateSelectedItemsMap,
  useAppSelector,
} from '@zonofi/zono-money-store';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';
import { InvoiceSeenStatus } from '../invoice-seen-status';
import { getInvoiceStatus, getInvoiceStatusStyle } from '../../helper';
import { ReactComponent as Checkbox } from '@zonofi/svg-icons/checkbox.svg';
import { ReactComponent as Checked } from '@zonofi/svg-icons/checked.svg';
import { useLocation } from 'react-router-dom';

interface InvoiceCardProps {
  invoiceItem: Invoice;
  showSelection?: boolean;
  showDeletion?: boolean;
  isDisable?: boolean;
  onInvoiceItemPress?: (invoiceItem: Invoice) => void;
  onDeletePress?: (invoiceItem: Invoice) => void;
  setSelectInvoice?: (val: boolean) => void;
  selectionModeEnabled?: boolean;
}

export const InvoiceCard: React.FC<InvoiceCardProps> = ({
  invoiceItem,
  showSelection = false,
  showDeletion = false,
  isDisable = false,
  onInvoiceItemPress = () => {},
  onDeletePress = () => {},
}) => {
  const location = useLocation();
  const path = location.pathname;
  console.log('path : ', path);

  const selctedInvoiceItems = useAppSelector(getSelectedItems);
  const isSelected = selctedInvoiceItems.some(
    (selected) => selected.id === invoiceItem.id
  );

  const statusPriority: {
    field: string;
    status: MessageStatus;
  }[] = [
    { field: 'engaged', status: MessageStatus.ENGAGED },
    { field: 'MESSAGE_SEEN', status: MessageStatus.MESSAGE_SEEN },
    { field: 'MESSAGE_DELIVERED', status: MessageStatus.MESSAGE_DELIVERED },
    { field: 'MESSAGE_SENT', status: MessageStatus.MESSAGE_SENT },
  ];

  const messageStatus: MessageStatus | null = invoiceItem?.messageStatus
    ? (statusPriority.find(({ field }) => field in invoiceItem.messageStatus)
        ?.status ?? null)
    : null;

  return (
    <TouchableOpacity
      className="invoice-card"
      onPress={() => {
        onInvoiceItemPress(invoiceItem);
      }}
      disabled={isDisable}
      allowAnimation={false}
    >
      <div className="invoice-card-content">
        <div className="invoice-card-content-header">
          <div className="invoice-card-content-header-top">
            <div className="invoice-card-content-header-top-left">
              {showSelection &&
                (isSelected ? (
                  <Checked
                    className="invoice-card-content-header-top-left-checkbox"
                    color={'#000000'}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      dispatch(updateSelectedItemsMap(invoiceItem));
                    }}
                  />
                ) : (
                  <Checkbox
                    className="invoice-card-content-header-top-left-checkbox"
                    color={'#8C8C8C'}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      dispatch(updateSelectedItemsMap(invoiceItem));
                    }}
                  />
                ))}
              <img
                src={
                  invoiceItem?.invoiceStatus === InvoiceStatusEnum.PAID
                    ? SVGS.InvoicePaid
                    : SVGS.InvoicePending
                }
                alt="invoice pending"
                width={36}
                height={36}
              />
              <div className="invoice-card-content-header-top-left-info">
                <span className="invoice-card-content-header-top-left-info-number font-semibold">
                  {invoiceItem?.docNumber}
                </span>
                <span className="invoice-card-content-header-top-left-info-issue font-regular">
                  {invoiceItem?.customerName}
                </span>
              </div>
            </div>
            <div className="invoice-card-content-header-top-right">
              <StatusBadge
                status={getInvoiceStatus(invoiceItem?.invoiceStatus ?? '')}
                style={getInvoiceStatusStyle(invoiceItem?.invoiceStatus ?? '')}
              />
              {showDeletion && (
                <TouchableOpacity
                  className="invoice-card-content-header-top-right-img"
                  onPress={() => onDeletePress?.(invoiceItem)}
                >
                  <img
                    src={SVGS.DeleteIcon}
                    alt="remove invoice from selection"
                  />
                </TouchableOpacity>
              )}
            </div>
          </div>
          <div className="invoice-card-content-header-bottom">
            <div className="invoice-card-content-header-bottom-status">
              <InvoiceSeenStatus
                messageStatus={messageStatus}
                key={invoiceItem?.id}
              />
            </div>
          </div>
        </div>

        <Divider
          className="invoice-card-content-divider"
          colorVariant={DividerColorVariant.PRIMARY}
        />

        <div className="invoice-card-content-data">
          <span className="invoice-card-content-data-key font-semibold">
            Date:{' '}
            <span className="invoice-card-content-data-key-value font-regular">
              {moment(invoiceItem?.invoiceDate).format('Do MMM, YYYY')}
            </span>
          </span>
          <span className="invoice-card-content-data-key font-semibold">
            Amt:{' '}
            <span className="invoice-card-content-data-key-value font-regular">
              {getFormattedAmount(invoiceItem?.invoiceAmount, true)}
            </span>
          </span>
          <span className="invoice-card-content-data-key font-semibold">
            Due:{' '}
            <span className="invoice-card-content-data-key-value font-regular">
              {moment(invoiceItem?.dueDate).format('Do MMM, YYYY')}
            </span>
          </span>
        </div>
      </div>
    </TouchableOpacity>
  );
};
