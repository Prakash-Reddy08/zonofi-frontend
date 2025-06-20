import React from 'react';
import './order-card.scss';
import moment from 'moment';
import { camelCase, startCase } from 'lodash';
import { SVGS } from '../../assets';
import { TagChip } from '../tag-chip';
import { Divider, KeyValuePair } from '../../components';
import { TouchableOpacity, View, Text } from '../../common';
import { OrderDataResponse } from '@zonofi/zono-money-store';
import { getOrderStatus, getOrderStatusStyle } from '../../helper';
import { getCalculatedAmount } from '@zonofi/common/functions/format-amount';
import { DividerColorVariant } from '../../constants';

const TAGS_SHOW_COUNT = 3;

interface OrderCardProps {
  orderItem: OrderDataResponse;
  onOrderItemPress?: (orderItem: OrderDataResponse) => void;
}

export const OrderCard: React.FC<OrderCardProps> = ({
  orderItem,
  onOrderItemPress,
}) => {
  const orderStyle = getOrderStatusStyle(orderItem?.status || '');
  const extraTagsCount = orderItem?.tags?.length - TAGS_SHOW_COUNT;

  const orderValueInfo = [
    {
      id: 0,
      title: 'Ordered Date',
      value: moment(orderItem?.documentDate).format('MMM DD, YYYY') ?? '-',
    },
    {
      id: 1,
      title: 'SKU Count',
      value: orderItem?.skucount?.toString(),
    },
    {
      id: 2,
      title: 'Order Amount',
      value: getCalculatedAmount(orderItem?.totalWithTax || '0'),
    },
  ];

  return (
    <TouchableOpacity
      className="order-card"
      onPress={() => onOrderItemPress?.(orderItem)}
    >
      <View className="order-card-content">
        <View className="order-card-header">
          <View className="order-card-header-lefview">
            <img src={SVGS.OrderWhatsAppSource} />
            <View className="order-card-customer-details">
              <Text className="order-card-customer-name font-medium">
                {startCase(
                  camelCase(
                    orderItem?.customerFirmName ||
                      orderItem?.customerName ||
                      '<Not Available>'
                  )
                )}
              </Text>
              <Text className="order-card-reference-number font-medium">
                {`Order ${orderItem?.orderMetaData?.refOrderNumber || 'N/A'}`}
              </Text>
            </View>
          </View>
          <View className={`order-card-status ${orderStyle.backgroundClass}`}>
            <Text
              className={`order-card-status-text font-medium ${orderStyle.textClass}`}
            >
              {getOrderStatus(orderItem?.status)}
            </Text>
          </View>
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
