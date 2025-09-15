import React, { useEffect, useState, useMemo } from 'react';
import { ScrollView, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { Divider, Text } from '../../common';
import {
  ComOrderData,
  getWorkspaceId,
  useAppSelector,
  useLazyGetOrderNoteQuery,
} from '@zonofi/seller-rtk-store';
import { startCase } from 'lodash';
import { ACTUAL_WIDTH } from '../../constants';
import { Strings } from '../../locales';

interface OrderOtherDetailsCardProps {
  data: ComOrderData;
}

const formatKey = (key: string) => {
  return startCase(key.replace(/([a-z])([A-Z])/g, '$1 $2'));
};

export const OrderOtherDetailsCard: React.FC<OrderOtherDetailsCardProps> = ({
  data,
}) => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);

  const [getOrderNoteData, orderNoteResponse] = useLazyGetOrderNoteQuery();
  const [schemaMappedData, setSchemaMappedData] = useState<
    { key: string; value: any; required: boolean }[]
  >([]);

  useEffect(() => {
    getOrderNoteData({ sellerWorkspaceId });
  }, [sellerWorkspaceId]);

  useEffect(() => {
    if (
      orderNoteResponse.isSuccess &&
      orderNoteResponse.data?.orderNoteSchema
    ) {
      const { properties = {}, required = [] } =
        orderNoteResponse.data.orderNoteSchema;

      if (!properties || Object.keys(properties).length === 0) {
        setSchemaMappedData([]);
        return;
      }

      const mapped = Object.keys(properties).map((key) => ({
        key,
        value: data?.[key as keyof ComOrderData] ?? '-',
        required: Array.isArray(required) && required.includes(key),
      }));

      setSchemaMappedData(mapped);
    } else {
      setSchemaMappedData([]);
    }
  }, [orderNoteResponse, data]);

  const addressView = useMemo(
    () => [
      {
        key: 0,
        title: Strings.ADDRESS,
        value: data?.shippingAddress
          ? [
              data?.shippingAddress?.streetLine1,
              data?.shippingAddress?.streetLine2,
              data?.shippingAddress?.city,
              data?.shippingAddress?.province,
              data?.shippingAddress?.postalCode,
              data?.shippingAddress?.countryCode,
            ]
              .filter(Boolean)
              .join(', ')
          : '-',
      },
      {
        key: 1,
        title: 'Lat & Long',
        value:
          data?.shippingAddress?.latitude !== undefined &&
          data?.shippingAddress?.longitude !== undefined
            ? `${data.shippingAddress.latitude}, ${data.shippingAddress.longitude}`
            : '-',
      },
    ],
    [data]
  );

  return (
    <ScrollView
      style={[
        globalStyles.flex1,
        globalStyles.m12,
        globalStyles.pV16,
        globalStyles.borderRd16,
        { backgroundColor: colors['lightTheme'].white },
      ]}
      contentContainerStyle={{
        ...globalStyles.pB20,
      }}
    >
      {schemaMappedData?.length > 0 && (
        <View>
          {schemaMappedData.map((item, index) => (
            <View key={item.key}>
              <View style={[globalStyles.pH16]}>
                <View style={[globalStyles.flexRowAlCenter]}>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium14,
                      { color: colors['lightTheme'].secondaryBlack },
                    ]}
                  >
                    {formatKey(item.key)}
                  </Text>
                  {item.required && (
                    <Text
                      style={[
                        globalStyles.ttHovesMedium14,
                        { color: colors['lightTheme'].red70Opacity },
                      ]}
                    >
                      {` *`}
                    </Text>
                  )}
                </View>
                <Text
                  style={[
                    globalStyles.ttHovesRegular14,
                    { color: colors['lightTheme'].textSecondary },
                  ]}
                >
                  {item.value}
                </Text>
              </View>
              {index !== schemaMappedData?.length - 1 && (
                <Divider
                  style={[
                    globalStyles.mV12,
                    globalStyles.alignSelfFlexEnd,
                    {
                      width: ACTUAL_WIDTH * 0.9,
                      backgroundColor: colors['lightTheme'].cloudedPearl,
                    },
                  ]}
                />
              )}
            </View>
          ))}
          <Divider
            style={[
              globalStyles.mV12,
              globalStyles.alignSelfFlexEnd,
              {
                width: ACTUAL_WIDTH * 0.9,
                backgroundColor: colors['lightTheme'].mistGray,
              },
            ]}
          />
        </View>
      )}

      <View
        style={[
          globalStyles.pH16,
          schemaMappedData?.length > 0 && globalStyles.mT8,
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            globalStyles.mB12,
            { color: colors['lightTheme'].black },
          ]}
        >
          {Strings.ADDRESS}
        </Text>

        {addressView.map((item, index) => (
          <View key={item.key}>
            <View>
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  { color: colors['lightTheme'].secondaryBlack },
                ]}
              >
                {item.title}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  { color: colors['lightTheme'].textSecondary },
                ]}
              >
                {item.value}
              </Text>
            </View>
            {index !== addressView?.length - 1 && (
              <Divider
                style={[
                  globalStyles.mV12,
                  globalStyles.alignSelfFlexEnd,
                  {
                    width: ACTUAL_WIDTH * 0.9,
                    backgroundColor: colors['lightTheme'].cloudedPearl,
                  },
                ]}
              />
            )}
          </View>
        ))}
      </View>
    </ScrollView>
  );
};
