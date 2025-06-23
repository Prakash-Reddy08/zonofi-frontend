import React from 'react';
import './order-deatils-screen.scss';
import {
  Header,
  ScreenWrapper,
  SVGS,
  View,
  Text,
  OrderStatusBadge,
  TagChip,
} from '@zonofi/zotok-app';
import { useNavigate, useParams } from 'react-router-dom';
const TAGS_SHOW_COUNT = 3;
export const OrderDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { orderId } = useParams();

  const orderRelatedInfo = [
    {
      id: 0,
      icon: SVGS.OrderIconGray,
      title: 'Order ID',
      value: '#4IXIYFH • 65 SKU’s • 20,854',
    },
    {
      id: 2,
      icon: SVGS.UserIconGray,
      title: 'Order By',
      value: 'Ojaswini Kurabar',
    },
    {
      id: 3,
      icon: SVGS.TagIconGray,
      title: 'Tags',
      value: [
        {
          id: 0,
          name: 'New Order',
        },
        {
          id: 1,
          name: 'Workday',
        },
      ],
    },
  ];

  return (
    <ScreenWrapper>
      <Header
        title="Order Details"
        onLeftPress={() => navigate(-1)}
        leftIcon={SVGS.BackArrow}
      />

      <View className="order-details-container">
        <View className="order-info">
          <OrderStatusBadge status={'SubmittedByCustomer'} />
          <Text className="order-info-text font-semibold">
            {'Order from SV Enterprises'}
          </Text>

          {orderRelatedInfo.map((item, index) => {
            if (item.title === 'Tags') {
              const extraTagsCount = item.value?.length - TAGS_SHOW_COUNT;

              return (
                <View key={item.id}>
                  <View className="order-related-info">
                    <img src={item.icon} />
                    <Text className="order-related-info-title font-medium">{`${item.title}:`}</Text>

                    {Array.isArray(item.value) && item.value.length > 0 && (
                      <View className="order-related-tags-view">
                        {item.value.slice(0, TAGS_SHOW_COUNT).map((tag) => (
                          <TagChip key={tag.id} tagName={tag.name} />
                        ))}
                        {extraTagsCount > 0 && (
                          <TagChip tagName={`+${extraTagsCount}`} />
                        )}
                      </View>
                    )}
                  </View>
                </View>
              );
            }
            return (
              <View key={item.id}>
                <View className="order-related-info">
                  <img src={item.icon} />
                  <Text className="order-related-info-title font-medium">{`${item.title}:`}</Text>
                  {typeof item.value === 'string' && (
                    <Text className="order-related-info-value font-medium">
                      {item.value}
                    </Text>
                  )}
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </ScreenWrapper>
  );
};
