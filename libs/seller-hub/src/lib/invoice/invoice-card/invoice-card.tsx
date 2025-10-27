import React, { useState } from 'react';
import './invoice-card.scss';
import { Text, TouchableOpacity, View } from '../../common';
import { SVGS } from '../../assets';
import { Divider, StatusBadge } from '../../components';
import {
  DividerColorVariant,
  InvoiceStatusEnum,
  MessageStatus,
  SELLER_WEBAPP_ROUTES,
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
import { useInvoiceCard } from './use-invoice-card';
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
  setSelectInvoice = () => {},
  selectionModeEnabled = false,
}) => {
  const location = useLocation();
  const path = location.pathname;
  console.log('path : ', path);

  const { handleStart, handleEnd } = useInvoiceCard(
    invoiceItem,
    setSelectInvoice
  );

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
      // onTouchStart={handleStart}
      // onTouchEnd={handleEnd}
      // onTouchCancel={handleEnd}
    >
      {/* {false && (
        <View className="invoice-card-issue">
          <View className="invoice-card-issue-info">
            <Text className="invoice-card-issue-info-text font-semibold">
              Issue No: #6567
            </Text>
            <InvoiceIssueStatus invoiceStatus="open" />
          </View>
          <ArrowRight color="#262626" width={16} height={16} />
        </View>
      )} */}
      <View className="invoice-card-content">
        <View className="invoice-card-content-header">
          <View className="invoice-card-content-header-top">
            <View className="invoice-card-content-header-top-left">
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
              <View className="invoice-card-content-header-top-left-info">
                <Text className="invoice-card-content-header-top-left-info-number font-semibold">
                  {invoiceItem?.docNumber}
                </Text>
                <Text className="invoice-card-content-header-top-left-info-issue font-regular">
                  {invoiceItem?.customerName}
                </Text>
              </View>
            </View>
            <View className="invoice-card-content-header-top-right">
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
            </View>
          </View>
          <View className="invoice-card-content-header-bottom">
            <View className="invoice-card-content-header-bottom-status">
              <InvoiceSeenStatus
                messageStatus={messageStatus}
                key={invoiceItem?.id}
              />
            </View>
          </View>
        </View>

        <Divider
          className="invoice-card-content-divider"
          colorVariant={DividerColorVariant.PRIMARY}
        />

        <View className="invoice-card-content-data">
          <Text className="invoice-card-content-data-key font-semibold">
            Date:{' '}
            <Text className="invoice-card-content-data-key-value font-regular">
              {moment(invoiceItem?.invoiceDate).format('Do MMM, YYYY')}
            </Text>
          </Text>
          <Text className="invoice-card-content-data-key font-semibold">
            Amt:{' '}
            <Text className="invoice-card-content-data-key-value font-regular">
              {getFormattedAmount(invoiceItem?.invoiceAmount, true)}
            </Text>
          </Text>
          <Text className="invoice-card-content-data-key font-semibold">
            Due:{' '}
            <Text className="invoice-card-content-data-key-value font-regular">
              {moment(invoiceItem?.dueDate).format('Do MMM, YYYY')}
            </Text>
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};
