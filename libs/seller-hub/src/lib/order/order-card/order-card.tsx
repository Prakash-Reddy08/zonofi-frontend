import React, { useMemo } from 'react';
import './order-card.scss';
import moment from 'moment';
import { SVGS } from '../../assets';
import { Divider, KeyValuePair, StatusBadge, TagChip } from '../../components';
import { TouchableOpacity, Text } from '../../common';
import {
  OrderDataResponse,
  useAppSelector,
  getSelectedItems,
  dispatch,
  updateSelectedItemsMap,
} from '@zonofi/zono-money-store';
import { getCalculatedAmount } from '@zonofi/common/functions/format-amount';
import { DividerColorVariant } from '../../constants';
import { getOrderStatusStyle, getOrderStatusText } from '../../helper';
import { ReactComponent as Checkbox } from '@zonofi/svg-icons/checkbox.svg';
import { ReactComponent as Checked } from '@zonofi/svg-icons/checked.svg';

const TAGS_SHOW_COUNT = 3;

interface OrderCardProps {
  orderItem: OrderDataResponse;
  onOrderItemPress?: (orderItem: OrderDataResponse) => void;
  showSelection?: boolean;
}

export const OrderCard: React.FC<OrderCardProps> = ({
  orderItem,
  onOrderItemPress,
  showSelection = false,
}) => {
  const selectedOrderItems = useAppSelector(getSelectedItems);
  const isSelected = selectedOrderItems.some(
    (selected) => selected.id === orderItem.id
  );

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
      <div className="order-card-content">
        <div className="order-card-header">
          <div className="order-card-header-lefview">
            {showSelection &&
              (isSelected ? (
                <Checked
                  className="invoice-card-content-header-top-left-checkbox"
                  color={'#000000'}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    dispatch(updateSelectedItemsMap(orderItem));
                  }}
                />
              ) : (
                <Checkbox
                  className="invoice-card-content-header-top-left-checkbox"
                  color={'#8C8C8C'}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    dispatch(updateSelectedItemsMap(orderItem));
                  }}
                />
              ))}
            <img src={SVGS.OrderWhatsAppSource} alt="" />
            <div className="order-card-customer-details">
              <Text className="order-card-customer-name font-medium">
                {orderItem?.customerFirmName ||
                  orderItem?.customerName ||
                  '<Not Available>'}
              </Text>
              <Text className="order-card-reference-number font-medium">
                {`Order #${orderItem?.orderMetaData?.refOrderNumber || 'N/A'}`}
              </Text>
            </div>
          </div>

          <StatusBadge
            status={getOrderStatusText(orderItem?.status ?? '')}
            style={getOrderStatusStyle(orderItem?.status ?? '')}
          />
        </div>

        <Divider
          colorVariant={DividerColorVariant.PRIMARY}
          className="divider-view"
        />

        <div className="order-card-values-card">
          {orderValueInfo.map((info) => (
            <KeyValuePair key={info.id} title={info.title} value={info.value} />
          ))}
        </div>

        {orderItem?.tags?.length > 0 && (
          <div className="order-card-tags-view">
            {orderItem.tags.slice(0, TAGS_SHOW_COUNT).map((tag: any) => (
              <TagChip key={tag?.id} tagName={tag?.name} />
            ))}
            {extraTagsCount > 0 && <TagChip tagName={`+${extraTagsCount}`} />}
          </div>
        )}
      </div>
    </TouchableOpacity>
  );
};
