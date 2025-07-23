import React from 'react';
import './invoice-card.scss';
import { Text, TouchableOpacity, View } from '../../common';
import { SVGS } from '../../assets';
import { Divider } from '../../components';
import { DividerColorVariant } from '../../constants';
import { ReactComponent as ArrowRight } from '@zonofi/svg-icons/arrow_right.svg';
import { InvoiceIssueStatus } from '../invoice-issue-status';
import { InvoiceStatusBadge } from '../invoice-status-badge';

interface InvoiceCardProps {
  invoiceItem: any;
  onInvoiceItemPress?: (invoiceItem: any) => void;
}

export const InvoiceCard: React.FC<InvoiceCardProps> = ({
  invoiceItem,
  onInvoiceItemPress = () => {},
}) => {
  return (
    <TouchableOpacity
      className="invoice-card"
      onPress={() => onInvoiceItemPress(invoiceItem)}
    >
      <View className="invoice-card-issue">
        <View className="invoice-card-issue-info">
          <Text className="invoice-card-issue-info-text font-semibold">
            Issue No: #6567
          </Text>
          <InvoiceIssueStatus invoiceStatus="open" />
        </View>
        <ArrowRight color="#262626" width={16} height={16} />
      </View>
      <View className="invoice-card-content">
        <View className="invoice-card-content-header">
          <View className="invoice-card-content-header-top">
            <View className="invoice-card-content-header-top-left">
              <img
                src={SVGS.InvoicePending}
                alt="invoice pending"
                width={36}
                height={36}
              />
              <View className="invoice-card-content-header-top-left-info">
                <Text className="invoice-card-content-header-top-left-info-number font-semibold">
                  VSRINC-110
                </Text>
                <Text className="invoice-card-content-header-top-left-info-issuee font-regular">
                  N. Ravi Teja
                </Text>
              </View>
            </View>
            <View className="invoice-card-content-header-top-right">
              <InvoiceStatusBadge invoiceStatus="Pending" />
            </View>
          </View>
          <View className="invoice-card-content-header-bottom">
            <View className="invoice-card-content-header-bottom-status">
              <img src={SVGS.Seen} alt="invoice seen" width={20} height={20} />
              <Text className="invoice-card-content-header-bottom-status-text font-regular"></Text>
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
            <Text className="invoice-card-content-data-key-value font-regular"></Text>
          </Text>
          <Text className="invoice-card-content-data-key font-semibold">
            Amt:{' '}
            <Text className="invoice-card-content-data-key-value font-regular"></Text>
          </Text>
          <Text className="invoice-card-content-data-key font-semibold">
            Due:{' '}
            <Text className="invoice-card-content-data-key-value font-regular"></Text>
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};
