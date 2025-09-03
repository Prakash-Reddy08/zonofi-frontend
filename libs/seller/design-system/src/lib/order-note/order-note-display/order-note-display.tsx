import React, { useEffect, useState } from 'react';
import './order-note-display.scss';
import _, { debounce, isEmpty } from 'lodash';
import { convertSchemaToFields, POLines } from '@zonofi/seller-rtk-store';
import { useOrderNote } from '../order-note-editor/use-order-note';
import { EmptyView } from '@zonofi/commerce-design-system';
import { ZoButton } from '@zonofi/zo-components';

interface OrderNoteDisplayProps {
  orderNoteData: Record<string, any>;
  isEdit?: boolean;
  onUpdateOrderNotes?: (orderNotesData: Record<string, any>) => void;
  status?: string;
  lines?: POLines[];
  customerId?: string;
}
export const OrderNoteDisplay: React.FC<OrderNoteDisplayProps> = ({
  orderNoteData,
  isEdit = false,
  onUpdateOrderNotes = () => {},
  status = '',
  lines = [] as POLines[],
  customerId = '',
}) => {
  const { orderNoteFromEditor, updateOrderNoteValues } = useOrderNote();

  const orderNotes =
    orderNoteData ??
    (convertSchemaToFields(orderNoteFromEditor) as Record<string, any>);

  const [orderNotesKeyValue, setOrderNotesKeyValue] = useState<
    Record<string, any>
  >({} as Record<string, any>);

  console.log(
    'orderNoteFromEditor : ',
    convertSchemaToFields(orderNoteFromEditor),
    ' orderNotedata : ',
    orderNoteData,
    ' orderNotes : ',
    orderNotes,
    ' status : ',
    status,
    ' lines : ',
    lines,
    ' customerId : ',
    customerId
  );

  useEffect(() => {
    console.log('orderNoteKeyValue : ', orderNotesKeyValue);
  }, [orderNotesKeyValue]);

  return !isEmpty(orderNotes) ? (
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
                type={value?.type}
                onChange={(e) => {
                  console.log('key : ', key);
                  debounce(
                    () =>
                      setOrderNotesKeyValue((prev) => ({
                        ...prev,
                        [key]:
                          typeof value === 'string'
                            ? e.target.value
                            : Number(e.target.value),
                      })),
                    200
                  )();
                  onUpdateOrderNotes(e);
                }}
              />
            ) : (
              <span className="order-note-display-item-value primary-font-regular">
                {typeof value === 'string' || typeof value === 'number'
                  ? value
                  : '-'}
              </span>
            )}
          </span>
        );
      })}
      {isEdit && (
        <ZoButton
          label="Update Notes"
          onClick={() =>
            updateOrderNoteValues(lines, customerId, orderNotesKeyValue)
          }
        />
      )}
    </div>
  ) : (
    <EmptyView header={'No Order Notes found'} subHeader={''} />
  );
};
