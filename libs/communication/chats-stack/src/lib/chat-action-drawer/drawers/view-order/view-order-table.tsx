import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  useGetLoggedInUserType,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  ColumnConfig,
  LoadingSpinner,
  SHARED_SVGS,
  Theme,
  ThemeContext,
  getFormattedAmount,
  amountValidate,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { KeyboardEvent, useEffect, useRef, useState } from 'react';
import { OrderDataLine } from './interface';
import { TextWithOffer } from '@zonofi/seller-design-system';

interface ViewOrderTableProps {
  columnConfig: Record<string, ColumnConfig>;
  data: OrderDataLine[];
  setData: (val: OrderDataLine[]) => void;
  activeRowInput: number;
  keyboardHandler: (
    actionType: string,
    itemIndex: number,
    e?: KeyboardEvent<HTMLInputElement>
  ) => void;
  onReplace: (val: string, poFileLineId: string) => void;
  onSave: (id: number) => void;
  editLineId: string | number;
  setEditLineId: (val: string | number) => void;
  onDelete: () => void;
  saveLoading: boolean;
}

export const ViewOrderTable: React.FC<ViewOrderTableProps> = ({
  columnConfig,
  data,
  setData,
  activeRowInput,
  keyboardHandler,
  onReplace,
  onSave,
  editLineId,
  setEditLineId,
  onDelete,
  saveLoading,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');
  const loggedInUser = useGetLoggedInUserType();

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

  const updatePrice = (lineId: number, updatedPrice: number) => {
    const isValid = amountValidate(updatedPrice.toString()).success;
    setData(
      data?.map((line, index) => {
        if (isValid && index === lineId) {
          return {
            ...line,
            newPrice: updatedPrice > 0 ? updatedPrice : line.price,
            isEdited: true,
          };
        } else {
          return line;
        }
      })
    );
  };

  const onCancel = () => {
    setData(
      data?.map((line) => {
        if (line?.productVariantId === editLineId) {
          return {
            ...line,
            newQty: line?.quantity,
            newPrice: line?.price,
            isEdited: false,
          };
        } else {
          return line;
        }
      })
    );
    setEditLineId(-1);
  };

  const getRowCellDataMap = (data: OrderDataLine[]) => {
    return data
      ?.map((item, index) => {
        const isEdit =
          editLineId === item?.productVariantId ||
          editLineId === item?.poFileLineId;
        const isLoading = saveLoading && isEdit;
        let discount = false;
        if (item?.price !== item?.discountedPrice) {
          discount = true;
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
          price:
            isEdit &&
            item?.productVariantId &&
            !['distributor', 'sales'].includes(loggedInUser) ? (
              <InputField
                prefix="₹ "
                theme={theme}
                initialVal={item?.newPrice}
                onChange={updatePrice}
                key={index}
                itemIndex={index}
                activeRowInput={activeRowInput}
                keyboardHandler={keyboardHandler}
              />
            ) : discount ? (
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
          total: getFormattedAmount(item?.total) || 0,
          action: isLoading ? (
            <LoadingSpinner size={'small'} />
          ) : isEdit ? (
            <div
              style={{
                display: 'flex',
                justifyContent: 'end',
                alignItems: 'center',
                gap: 4,
              }}
            >
              {item.poFileLineId && (
                <COMMS_SVGS.ReplaceIcon
                  onClick={() =>
                    onReplace(
                      item?.productVariantId ? item?.title : item?.uploadedName,
                      item.poFileLineId || ''
                    )
                  }
                  style={{ cursor: 'pointer' }}
                />
              )}
              <COMMS_SVGS.DeleteIcon
                color="#EA0500"
                onClick={onDelete}
                width={24}
                height={24}
                style={{ cursor: 'pointer' }}
              />
              <div
                style={{
                  width: 1,
                  background: '#bababa',
                  height: 14,
                  marginLeft: 5,
                  marginRight: 5,
                }}
              />
              <COMMS_SVGS.DoneTick
                style={{ cursor: 'pointer', marginRight: 5 }}
                color={'#808285'}
                onClick={() =>
                  item?.newQty !== 0 && onSave(item?.productVariantId)
                }
                width={18}
                height={18}
              />
              <COMMS_SVGS.CloseCross
                style={{ cursor: 'pointer', marginRight: 5 }}
                color="#EA0500"
                onClick={onCancel}
                width={15}
                height={15}
              />
            </div>
          ) : (
            <div style={{ display: 'flex', justifyContent: 'end' }}>
              <COMMS_SVGS.EditIcon
                onClick={() =>
                  setEditLineId(
                    item?.productVariantId || item?.poFileLineId || ''
                  )
                }
                width={24}
                height={24}
                style={{ cursor: 'pointer' }}
                color="#808285"
              />
            </div>
          ),
          deleted: item?.deleted,
        };
      })
      ?.filter((item) => {
        return !item?.deleted;
      });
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
  prefix,
  onChange,
  theme,
  itemIndex,
  activeRowInput,
  keyboardHandler,
}: {
  initialVal: number;
  prefix?: string;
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
          alignItems: 'center',
        }}
      >
        {prefix && <span style={{ padding: 6 }}>{prefix}</span>}
        <input
          style={{
            border: 'none',
            textAlign: 'right',
            width: '100%',
            background: 'inherit',
            padding: 6,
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
