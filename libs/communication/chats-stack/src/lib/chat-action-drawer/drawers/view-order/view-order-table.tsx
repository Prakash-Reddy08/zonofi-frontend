import { COMMS_SVGS } from '@zonofi/communication-components';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  ColumnConfig,
  SHARED_SVGS,
  Theme,
  ThemeContext,
  getFormattedAmount,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { KeyboardEvent, useEffect, useRef, useState } from 'react';
import { OrderDataLine } from './interface';
import { TextWithOffer } from '@zonofi/seller-design-system';

interface ViewOrderTableProps {
  columnConfig: Record<string, ColumnConfig>;
  data: OrderDataLine[];
  setData: (val: OrderDataLine[]) => void;
  isEdit: boolean;
  activeRowInput: number;
  keyboardHandler: (
    actionType: string,
    itemIndex: number,
    e?: KeyboardEvent<HTMLInputElement>
  ) => any;
  onReplace: (val: string, poFileLineId: string) => void;
}

export const ViewOrderTable: React.FC<ViewOrderTableProps> = ({
  columnConfig,
  data,
  setData,
  isEdit,
  activeRowInput,
  keyboardHandler,
  onReplace,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');

  const deleteItem = (lineId: number) => {
    setData(
      data?.map((line, index) => {
        if (index === lineId) {
          return {
            ...line,
            deleted: true,
            newQty: 0,
            isEdited: true,
          };
        } else {
          return { ...line };
        }
      })
    );
  };

  const updateQuantity = (lineId: number, updatedQuantity: number) => {
    if (!_.isNaN(updatedQuantity)) {
      setData(
        data?.map((line, index) => {
          if (index === lineId) {
            return {
              ...line,
              newQty:
                Math.ceil(Number(updatedQuantity) / (line.moq || 1)) * line.moq,
              isEdited: true,
            };
          } else {
            return line;
          }
        })
      );
    }
  };

  const getRowCellDataMap = (data: OrderDataLine[]) => {
    return data
      ?.map((item, index) => {
        let discount = false;
        if (item?.price !== item?.discountedPrice) {
          discount = true;
        }
        let total;
        if (discount) {
          total = isEdit
            ? getFormattedAmount(item?.discountedPrice * item?.newQty)
            : getFormattedAmount(item?.discountedTotal);
        } else {
          total = isEdit
            ? getFormattedAmount(item?.price * item?.newQty)
            : getFormattedAmount(item?.total);
        }
        return {
          ...item,
          skuCode: (
            <div
              style={{
                fontSize: 16,
                ...theme.fontConfig.regular,
                color: theme.table.underline,
                textDecoration: item?.skuCode !== '-' && 'underline',
              }}
            >
              {item?.skuCode}
            </div>
          ),
          title: (
            <TextWithOffer
              text={item?.title || item?.uploadedName || '-'}
              promotionId={
                item?.promotionIds && !_.isEmpty(item?.promotionIds)
                  ? Number(item?.promotionIds[0])
                  : 0
              }
              textOverflowLimit={17}
            />
          ),
          quantity:
            isEdit && item?.productVariantId ? (
              <InputField
                theme={theme}
                initialVal={item?.newQty}
                onChange={updateQuantity}
                key={index}
                itemIndex={index}
                activeRowInput={activeRowInput}
                keyboardHandler={keyboardHandler}
              />
            ) : (
              item?.quantity
            ),
          price: discount ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
              }}
            >
              <span>{getFormattedAmount(item?.discountedPrice || 0)}</span>
              <span
                style={{ textDecorationLine: 'line-through', opacity: 0.7 }}
              >
                {getFormattedAmount(item?.price || 0)}
              </span>
            </div>
          ) : (
            <span>{getFormattedAmount(item?.price || 0)}</span>
          ),
          total: total || 0,
          action: (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <COMMS_SVGS.ReplaceIcon
                onClick={() =>
                  onReplace(
                    item?.productVariantId ? item?.title : item?.uploadedName,
                    item.poFileLineId || ''
                  )
                }
                style={{ cursor: 'pointer' }}
              />
              <COMMS_SVGS.DeleteIcon
                color="#EA0500"
                onClick={() => deleteItem(index)}
                style={{ cursor: 'pointer' }}
              />
            </div>
          ),
          deleted: item.deleted,
        };
      })
      ?.filter((x) => !isEdit || (isEdit && !x.deleted));
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon
  );

  useEffect(() => {
    const sorted = sortData(data || [], { by: sortBy, dir: sortDirection });
    setData(sorted);
  }, [data, sortBy, sortDirection]);

  console.log('data: ', data);

  return (
    <AllInclusiveTable
      columns={columns}
      data={getRowCellDataMap(data || [])}
      customStyles={{ borderTop: 'none' }}
    />
  );
};

const InputField = ({
  initialVal,
  onChange,
  theme,
  itemIndex,
  activeRowInput,
  keyboardHandler,
}: {
  initialVal: number;
  onChange: (index: number, val: number) => void;
  theme: Theme;
  itemIndex: number;
  activeRowInput: number;
  keyboardHandler: (
    actionType: string,
    itemIndex: number,
    e?: KeyboardEvent<HTMLInputElement>
  ) => any;
}) => {
  const [val, setVal] = useState(initialVal?.toString());
  const ref = useRef(null);

  useEffect(() => {
    if (activeRowInput === itemIndex) {
      ref.current.focus();
    }
  }, [activeRowInput]);

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <div
        style={{
          display: 'flex',
          borderRadius: 4,
          borderWidth: 1,
          borderColor: `${theme.secondary}80`,
          borderStyle: 'solid',
          width: 110,
        }}
      >
        <input
          style={{
            border: 'none',
            textAlign: 'right',
            width: '100%',
            background: 'inherit',
            padding: 8,
          }}
          ref={ref}
          onChange={(e) => setVal(e?.target.value)}
          onKeyDown={(e) => {
            keyboardHandler('', itemIndex, e);
          }}
          onBlur={() => {
            const qty = Number(val);
            onChange(itemIndex, !_.isNaN(qty) ? qty : initialVal);
          }}
          value={val}
          key={itemIndex}
        />
      </div>
    </div>
  );
};

const sortData = (
  data: OrderDataLine[],
  sort: { by: string; dir: string }
): OrderDataLine[] => {
  const { by, dir } = sort;

  if (dir === 'ASC') return data?.sort((a, b) => a?.[by] - b?.[by]);
  if (dir === 'DESC') return data?.sort((a, b) => b?.[by] - a?.[by]);
  return data;
};
