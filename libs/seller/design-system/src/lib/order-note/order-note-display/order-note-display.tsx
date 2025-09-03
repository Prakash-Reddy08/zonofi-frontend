import React, { useState } from 'react';
import './order-note-display.scss';
import _ from 'lodash';
import { SchemaFields } from '@zonofi/seller-rtk-store';

interface OrderNoteDisplayProps {
  orderNoteData: SchemaFields;
  isEdit?: boolean;
  onUpdateOrderNotes?: (orderNotesData: Record<string, any>) => void;
}
export const OrderNoteDisplay: React.FC<OrderNoteDisplayProps> = ({
  orderNoteData,
  isEdit = false,
  onUpdateOrderNotes = () => {},
}) => {
  const orderNotes = orderNoteData ?? {
    customerName: 'aobfljsb',
    customerNumber: 1084018301,
  };
  return (
    <div className="order-note-display">
      {Object.entries(orderNotes)?.map(([key, value], idx) => {
        console.log('value : ', value);
        return (
          <span className="order-note-display-item" key={idx}>
            <span className="order-note-display-item-key primary-font-semibold">
              {_.startCase(_.camelCase(key))}
            </span>{' '}
            {isEdit ? (
              <input
                className="order-note-display-item-input primary-font-regular"
                onChange={(e) => {
                  onUpdateOrderNotes(e);
                }}
              />
            ) : (
              <span className="order-note-display-item-value primary-font-regular">
                -
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
};
