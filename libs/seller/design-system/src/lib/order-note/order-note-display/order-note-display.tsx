import React, { useEffect, useRef, useState } from 'react';
import './order-note-display.scss';
import { isEmpty } from 'lodash';
import {
  convertSchemaToFields,
  SchemaFields,
  UpdatedLine,
} from '@zonofi/seller-rtk-store';
import { useOrderNote } from '../order-note-editor/use-order-note';
import { EmptyView } from '@zonofi/commerce-design-system';
import { ZoButton } from '@zonofi/zo-components';
import moment from 'moment';
import { getShippingAddress } from '../helpers';

interface OrderNoteDisplayProps {
  orderNoteData: Record<string, any>;
  onUpdateOrderNotes?: (orderNotesData: Record<string, any>) => void;
  lines?: UpdatedLine[];
  status?: string;
  customerId?: string;
  shippingAddress?: any;
}
export const OrderNoteDisplay: React.FC<OrderNoteDisplayProps> = ({
  orderNoteData,
  lines = [] as UpdatedLine[],
  onUpdateOrderNotes = () => {},
  status = '',
  customerId = '',
  shippingAddress = {},
}) => {
  const {
    orderNoteFromEditor,
    updateOrderNoteValues,
    updateOrderNoteValuesRes,
  } = useOrderNote();

  const orderNotes =
    orderNoteData ??
    (convertSchemaToFields(orderNoteFromEditor) as Record<string, any>);

  const [orderNotesKeyValue, setOrderNotesKeyValue] = useState<
    Record<string, any>
  >({} as Record<string, any>);
  const [inputValues, setInputValues] = useState<Record<string, string>>({});
  const [inputError, setInputError] = useState<Record<string, string>>(
    {} as Record<string, string>
  );

  const inputRefs = useRef<Record<string, HTMLInputElement>>(
    {} as Record<string, HTMLInputElement>
  );

  const autoResize = (input: HTMLInputElement) => {
    if (!input) return;

    const temp = document.createElement('span');
    temp.style.visibility = 'hidden';
    temp.style.position = 'absolute';
    temp.style.fontSize = getComputedStyle(input).fontSize;
    temp.style.fontFamily = getComputedStyle(input).fontFamily;
    temp.textContent = input.value || '';

    document.body.appendChild(temp);
    const width = Math.max(120, temp.offsetWidth + 20);
    document.body.removeChild(temp);

    input.style.width = `${width}px`;
  };

  useEffect(() => {
    Object.keys(inputRefs.current).forEach((key) => {
      if (inputRefs.current[key] as HTMLInputElement) {
        autoResize(inputRefs.current[key]);
      }
    });
  }, [inputValues]);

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
    shippingAddress,
    ' lines',
    lines
  );

  useEffect(() => {
    console.log('orderNoteKeyValue : ', orderNotesKeyValue);
  }, [orderNotesKeyValue]);

  return !isEmpty(orderNotes) ? (
    <div className="order-note-display">
      {Object.entries(orderNotes)?.map(([key, value], idx) => {
        console.log('key : value', { key, value });
        const required =
          convertSchemaToFields(orderNoteFromEditor)[key as keyof SchemaFields]
            ?.required || false;
        return (
          <div className="order-note-display-item" key={idx}>
            <span className="order-note-display-item-key primary-font-semibold seller-font-size-medium">
              {key}
              {required && (
                <span className="required seller-font-size-regular primary-font-regular">
                  *
                </span>
              )}{' '}
              :
            </span>{' '}
            <div className="order-note-display-item-input">
              <input
                ref={(el) => {
                  if (el) {
                    inputRefs.current[key] = el;
                  } else {
                    delete inputRefs.current[key];
                  }
                }}
                className={`order-note-display-item-input-input ${
                  inputError[key] && inputError[key]?.length > 0 ? 'error' : ''
                } primary-font-regular seller-font-size-medium`}
                type={value?.type || 'text'}
                value={
                  inputValues[key] ??
                  (typeof value === 'string' || typeof value === 'number'
                    ? value.toString()
                    : '')
                }
                required={required}
                onChange={(e) => {
                  const inputVal = e.target.value;

                  e.target.style.width = 'auto';
                  e.target.style.width = `${Math.max(
                    160,
                    e.target.scrollWidth
                  )}px`;

                  // always update UI value
                  setInputValues((prev) => ({
                    ...prev,
                    [key]: inputVal,
                  }));

                  setOrderNotesKeyValue((prev) => {
                    let newVal: any = inputVal;

                    if (typeof value === 'number') {
                      newVal = Number(inputVal);
                      setInputError((prev) => ({ ...prev, [key]: '' }));
                    } else if (
                      value?.type === 'string' &&
                      value?.format === 'date-time'
                    ) {
                      const parsed = moment(
                        inputVal,
                        'DD-MM-YYYY HH:mm A',
                        true
                      );
                      if (parsed.isValid()) {
                        newVal = parsed.toDate().toISOString();
                        setInputError((prev) => ({ ...prev, [key]: '' }));
                      } else {
                        newVal = null; // don’t store invalid ISO
                        setInputError((prev) => ({
                          ...prev,
                          [key]: 'Invalid Date',
                        }));
                      }
                    }

                    return {
                      ...prev,
                      [key]: newVal,
                    };
                  });

                  onUpdateOrderNotes(e);
                }}
              />
              {value?.type === 'string' &&
                value?.format &&
                value?.format === 'date-time' &&
                inputError[key]?.length > 0 && (
                  <span className="order-note-display-item-input-info primary-font-regular seller-font-size-mini">
                    *Please Ensure the date-time format is{' '}
                    <span className="primary-font-semibold">
                      DD-MM-YYYY HH:mm A
                    </span>
                  </span>
                )}
            </div>
          </div>
        );
      })}
      <div className="order-note-display-address">
        <span className="order-note-display-address-key primary-font-semibold seller-font-size-medium">
          Address
        </span>
        <span className="order-note-display-address-string primary-font-regular seller-font-size-regular">
          {!isEmpty(shippingAddress) ? (
            <>
              {getShippingAddress(shippingAddress)?.length > 0 && (
                <span className="primary-font-regular">
                  {getShippingAddress(shippingAddress)}
                </span>
              )}
              <span className="primary-font-regular">
                Latitude: {shippingAddress?.latitude || '-'}
              </span>
              <span className="primary-font-regular">
                Longitude: {shippingAddress?.longitude || '-'}
              </span>
            </>
          ) : (
            '-'
          )}
        </span>
      </div>
      <ZoButton
        label="Update Notes"
        isLoading={updateOrderNoteValuesRes?.isLoading}
        onClick={() =>
          updateOrderNoteValues(customerId, orderNotesKeyValue, lines)
        }
        className="seller-font-size-regular primary-font-regular"
      />
    </div>
  ) : (
    <EmptyView header={'No Order Notes found'} subHeader={''} />
  );
};
