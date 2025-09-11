import React from 'react';
import './order-note-display.scss';
import { isEmpty } from 'lodash';
import { convertSchemaToFields, SchemaFields } from '@zonofi/zono-money-store';
import { useOrderNote } from '../use-order-note';
import { getShippingAddress } from '../helpers';
import { Text, View } from '../../../common';

interface OrderNoteDisplayProps {
  orderNoteData: Record<string, any>;
  onUpdateOrderNotes?: (orderNotesData: Record<string, any>) => void;
  status?: string;
  customerId?: string;
  shippingAddress?: any;
}
export const OrderNoteDisplay: React.FC<OrderNoteDisplayProps> = ({
  orderNoteData,
  onUpdateOrderNotes = () => {},
  status = '',
  customerId = '',
  shippingAddress = {},
}) => {
  const { orderNoteFromEditor } = useOrderNote();

  const orderNotes =
    orderNoteData ??
    (convertSchemaToFields(orderNoteFromEditor) as Record<string, any>);

  console.log(
    'orderNoteFromEditor : ',
    convertSchemaToFields(orderNoteFromEditor),
    ' orderNotedata : ',
    orderNoteData,
    ' orderNotes : ',
    orderNotes,
    ' status : ',
    status,
    ' customerId : ',
    customerId,
    ' shippingAddress : ',
    shippingAddress
  );

  return !isEmpty(orderNotes) ? (
    <View className="order-note-display">
      {Object.entries(orderNotes)?.map(([key, value], idx) => {
        console.log('key : value', { key, value });
        const required =
          convertSchemaToFields(orderNoteFromEditor)[key as keyof SchemaFields]
            ?.required || false;
        return (
          <View className="order-note-display-item" key={idx}>
            <Text className="order-note-display-item-key font-semibold">
              {key}
              {/* {required && <Text className="required font-regular">*</Text>} : */}
            </Text>{' '}
            <Text className="order-note-display-item-value font-regular">
              {typeof value === 'object' ? '-' : value}
            </Text>
          </View>
        );
      })}
      <View className="order-note-display-address">
        <Text className="order-note-display-address-key font-semibold seller-font-size-medium">
          Address
        </Text>
        <Text className="order-note-display-address-string font-regular seller-font-size-regular">
          {!isEmpty(shippingAddress) ? (
            <>
              {getShippingAddress(shippingAddress)?.length > 0 && (
                <Text className="font-regular">
                  {getShippingAddress(shippingAddress)}
                </Text>
              )}
              <Text className="font-regular">
                Latitude: {shippingAddress?.latitude || '-'}
              </Text>
              <Text className="font-regular">
                Longitude: {shippingAddress?.longitude || '-'}
              </Text>
            </>
          ) : (
            '-'
          )}
        </Text>
      </View>
    </View>
  ) : (
    <View className="order-note-display">
      <Text className="order-note-display-empty font-regular">
        No order notes found
      </Text>
    </View>
  );
};
