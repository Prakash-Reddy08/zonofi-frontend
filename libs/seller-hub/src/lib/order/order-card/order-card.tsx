import React, { useMemo } from 'react';
import './order-card.scss';
import moment from 'moment';
import { SVGS } from '../../assets';
import { Divider, KeyValuePair, StatusBadge, TagChip } from '../../components';
import { TouchableOpacity, View, Text } from '../../common';
import { OrderDataResponse } from '@zonofi/zono-money-store';
import { getCalculatedAmount } from '@zonofi/common/functions/format-amount';
import { DividerColorVariant } from '../../constants';
import { getOrderStatusStyle, getOrderStatusText } from '../../helper';

const TAGS_SHOW_COUNT = 3;

interface OrderCardProps {
  orderItem: OrderDataResponse;
  onOrderItemPress?: (orderItem: OrderDataResponse) => void;
}

export const OrderCard: React.FC<OrderCardProps> = ({
  orderItem,
  onOrderItemPress,
}) => {
  const extraTagsCount = useMemo(() => {
    return orderItem?.tags?.length - TAGS_SHOW_COUNT;
  }, [orderItem?.tags?.length]);

  const orderValueInfo = useMemo(
    () => [
      {
        id: 0,
        title: 'Ordered Date',
        value: orderItem?.documentDate
          ? moment(orderItem.documentDate).format('MMM DD, YYYY')
          : 'N/A',
      },
      {
        id: 1,
        title: 'SKU Count',
        value: orderItem?.skucount?.toString() ?? 'N/A',
      },
      {
        id: 2,
        title: 'Order Amount',
        value: getCalculatedAmount(orderItem?.totalWithTax || '0') ?? 'N/A',
      },
    ],
    [orderItem?.documentDate, orderItem?.skucount, orderItem?.totalWithTax]
  );

  return (
    <TouchableOpacity
      className="order-card"
      onPress={() => onOrderItemPress?.(orderItem)}
    >
      <View className="order-card-content">
        <View className="order-card-header">
          <View className="order-card-header-lefview">
            <img src={SVGS.OrderWhatsAppSource} alt="" />
            <View className="order-card-customer-details">
              <Text className="order-card-customer-name font-medium">
                {orderItem?.customerFirmName ||
                  orderItem?.customerName ||
                  '<Not Available>'}
              </Text>
              <Text className="order-card-reference-number font-medium">
                {`Order #${orderItem?.orderMetaData?.refOrderNumber || 'N/A'}`}
              </Text>
            </View>
          </View>

          <StatusBadge
            status={getOrderStatusText(orderItem?.status ?? '')}
            style={getOrderStatusStyle(orderItem?.status ?? '')}
          />
        </View>

        <Divider
          colorVariant={DividerColorVariant.PRIMARY}
          className="divider-view"
        />

        <View className="order-card-values-card">
          {orderValueInfo.map((info) => (
            <KeyValuePair key={info.id} title={info.title} value={info.value} />
          ))}
        </View>

        {orderItem?.tags?.length > 0 && (
          <View className="order-card-tags-view">
            {orderItem.tags.slice(0, TAGS_SHOW_COUNT).map((tag: any) => (
              <TagChip key={tag?.id} tagName={tag?.name} />
            ))}
            {extraTagsCount > 0 && <TagChip tagName={`+${extraTagsCount}`} />}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};
