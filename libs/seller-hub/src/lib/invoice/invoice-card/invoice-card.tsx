import React from 'react';
import './invoice-card.scss';
import { Text, TouchableOpacity, View } from '../../common';
import { SVGS } from '../../assets';
import { Divider } from '../../components';
import { DividerColorVariant, MessageStatus } from '../../constants';
import { ReactComponent as ArrowRight } from '@zonofi/svg-icons/arrow_right.svg';
import { InvoiceIssueStatus } from '../invoice-issue-status';
import { InvoiceStatusBadge } from '../invoice-status-badge';
import { Invoice } from '@zonofi/zono-money-store';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';
import { InvoiceSeenStatus } from '../invoice-seen-status';

interface InvoiceCardProps {
  invoiceItem: Invoice;
  onInvoiceItemPress?: (invoiceItem: any) => void;
}

export const InvoiceCard: React.FC<InvoiceCardProps> = ({
  invoiceItem,
  onInvoiceItemPress = () => {},
}) => {
  const messageStatus = invoiceItem?.messageStatus
    ? invoiceItem?.messageStatus?.MESSAGE_SEEN
      ? MessageStatus.MESSAGE_SEEN
      : invoiceItem?.messageStatus?.MESSAGE_DELIVERED
      ? MessageStatus.MESSAGE_DELIVERED
      : invoiceItem?.messageStatus?.MESSAGE_SENT
      ? MessageStatus.MESSAGE_SENT
      : null
    : null;
  return (
    <TouchableOpacity
      className="invoice-card"
      onPress={() => onInvoiceItemPress(invoiceItem)}
    >
      {false && (
        <View className="invoice-card-issue">
          <View className="invoice-card-issue-info">
            <Text className="invoice-card-issue-info-text font-semibold">
              Issue No: #6567
            </Text>
            <InvoiceIssueStatus invoiceStatus="open" />
          </View>
          <ArrowRight color="#262626" width={16} height={16} />
        </View>
      )}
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
                    color={'#ffffff'}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      dispatch(updateSelectedItemsMap(invoiceItem));
                    }}
                  />
                ))}
              <img
                src={SVGS.InvoicePending}
                alt="invoice pending"
                width={36}
                height={36}
              />
              <View className="invoice-card-content-header-top-left-info">
                <Text className="invoice-card-content-header-top-left-info-number font-semibold">
                  {invoiceItem?.docNumber}
                </Text>
                <Text className="invoice-card-content-header-top-left-info-issuee font-regular">
                  {invoiceItem?.customerName}
                </Text>
              </View>
            </View>
            <View className="invoice-card-content-header-top-right">
              <InvoiceStatusBadge invoiceStatus={invoiceItem?.invoiceStatus} />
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
              {getFormattedAmount(invoiceItem?.invoiceAmount)}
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
