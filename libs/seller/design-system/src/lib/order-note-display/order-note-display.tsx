import React, { useState } from 'react';
import './order-note-display.scss';
import _ from 'lodash';

interface OrderNoteDisplayProps {
  orderNoteData: Record<string, any>;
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
                {value}
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
};
