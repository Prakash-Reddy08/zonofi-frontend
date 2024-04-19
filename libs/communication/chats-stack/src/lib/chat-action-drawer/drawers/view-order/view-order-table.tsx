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
import React, { useEffect, useRef, useState } from 'react';
import { OrderDataLine } from './interface';
import { SkuNameOrderDetails } from '@zonofi/seller-design-system';

interface ViewOrderTableProps {
  columnConfig: Record<string, ColumnConfig>;
  data: OrderDataLine[];
  setData: (val: OrderDataLine[]) => void;
  onReplace: (val: string, poFileLineId: string) => void;
  onSave: (updatedLine: OrderDataLine) => void;
  editLineId: string | number;
  setEditLineId: (val: string | number) => void;
  onDelete: () => void;
  saveLoading: boolean;
  isEdit: boolean;
  activeRowInput: number;
  activeInputType: 'price' | 'quantity';
  setActiveRowInput: (val: number) => void;
  setActiveInputType: (val: 'price' | 'quantity') => void;
  keyboardHandler: (itemIndex: number, jumpToFooter: boolean, e: any) => any;
}

export const ViewOrderTable: React.FC<ViewOrderTableProps> = ({
  columnConfig,
  data,
  setData,
  onReplace,
  onSave,
  editLineId,
  setEditLineId,
  onDelete,
  saveLoading,
  isEdit,
  activeInputType,
  activeRowInput,
  setActiveRowInput,
  setActiveInputType,
  keyboardHandler,
}) => {
  const { theme } = React.useContext(ThemeContext);

  const [sortBy, setSortBy] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');

  const loggedInUser = useGetLoggedInUserType();

  const updateQuantity = (listIndex: number, updatedQuantity: number) => {
    if (!_.isNaN(updatedQuantity)) {
      const updatedLine = data?.find((line, index) => {
        return index === listIndex;
      });
      onSave({
        ...updatedLine,
        newQty:
          Math.ceil(Number(updatedQuantity) / (updatedLine.moq || 1)) *
          updatedLine.moq,
        isEdited: true,
      });
    }
  };

  const updatePrice = (listIndex: number, updatedPrice: number) => {
    const isValid = amountValidate(updatedPrice.toString()).success;
    const updatedLine = data?.find((line, index) => {
      return index === listIndex;
    });
    if (isValid) {
      onSave({
        ...updatedLine,
        newPrice:
          updatedPrice > 0 ? updatedPrice : updatedLine?.discountedPrice,
        isEdited: true,
      });
    }
  };

  // const onCancel = () => {
  //   setData(
  //     data?.map((line) => {
  //       if (line?.productVariantId === editLineId) {
  //         return {
  //           ...line,
  //           newQty: line?.quantity,
  //           newPrice: line?.price,
  //           isEdited: false,
  //         };
  //       } else {
  //         return line;
  //       }
  //     })
  //   );
  //   setEditLineId(-1);
  // };

  const getRowCellDataMap = (data: OrderDataLine[]) => {
    return data
      ?.map((item, index) => {
        // const isEdit = true;
        // const isEdit =
        //   editLineId === item?.productVariantId ||
        //   editLineId === item?.poFileLineId;
        const isLoading = saveLoading && isEdit;
        let discount = false;
        if (item?.price !== item?.discountedPrice) {
          discount = true;
        }
        return {
          ...item,
          sNo: index + 1,
          packSize: item?.packSize,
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
            <SkuNameOrderDetails
              text={item?.title || item?.uploadedName || '-'}
              promotionId={
                item?.promotionIds && !_.isEmpty(item?.promotionIds)
                  ? Number(item?.promotionIds[0])
                  : 0
              }
              textOverflowLimit={17}
              uploadedProductName={item?.uploadedName}
              productVariantId={item?.productVariantId}
              promotionName={item?.promotionNames?.[0]}
            />
          ),
          quantity: isEdit ? (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <InputField
                theme={theme}
                initialVal={item?.newQty}
                onChange={(index, val) => {
                  setEditLineId(
                    item?.productVariantId || item?.poFileLineId || ''
                  );
                  updateQuantity(index, val);
                }}
                key={index}
                itemIndex={index}
                activeInput={
                  activeRowInput === index && activeInputType === 'quantity'
                }
                activeInputType={'quantity'}
                setActiveInputType={setActiveInputType}
                setActiveRowInput={setActiveRowInput}
                keyboardHandler={keyboardHandler}
                isMappedLine={item?.productVariantId}
              />
              <div
                style={{
                  ...theme.fontConfig.regular,
                  color: '#808285',
                  fontSize: 12,
                  marginTop: 2,
                }}
              >
                Pack Size: {item?.packSize ?? '-'}
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div>{item.quantity || 0}</div>
              <div
                style={{
                  ...theme.fontConfig.regular,
                  color: '#808285',
                  fontSize: 12,
                  marginTop: 2,
                }}
              >
                Pack Size: {item?.packSize ?? '-'}
              </div>
            </div>
          ),
          price:
            isEdit && !['distributor', 'sales'].includes(loggedInUser) ? (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <InputField
                  prefix="₹ "
                  theme={theme}
                  initialVal={item?.newPrice}
                  onChange={(index, val) => {
                    setEditLineId(
                      item?.productVariantId || item?.poFileLineId || ''
                    );
                    updatePrice(index, val);
                  }}
                  key={index}
                  itemIndex={index}
                  activeInput={
                    activeRowInput === index && activeInputType === 'price'
                  }
                  activeInputType={'price'}
                  setActiveInputType={setActiveInputType}
                  setActiveRowInput={setActiveRowInput}
                  keyboardHandler={keyboardHandler}
                  isMappedLine={item?.productVariantId}
                />
                <span
                  style={{
                    textDecorationLine: 'line-through',
                    opacity: 0.7,
                    ...theme.fontConfig.regular,
                    color: '#808285',
                    fontSize: 12,
                    marginTop: 2,
                    visibility: discount ? 'visible' : 'hidden',
                  }}
                >
                  {getFormattedAmount(item?.price || 0)}
                </span>
              </div>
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
                  style={{
                    textDecorationLine: 'line-through',
                    opacity: 0.7,
                    ...theme.fontConfig.regular,
                    color: '#808285',
                    fontSize: 12,
                    marginTop: 2,
                  }}
                >
                  {getFormattedAmount(item?.price || 0)}
                </span>
              </div>
            ) : (
              <span>{getFormattedAmount(item?.price || 0)}</span>
            ),
          total: getFormattedAmount(item?.total) || 0,
          action:
            isLoading &&
            (editLineId === item?.productVariantId ||
              editLineId === item?.poFileLineId) ? (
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
                    onClick={() => {
                      setEditLineId(item.poFileLineId);
                      onReplace(
                        item?.productVariantId
                          ? item?.title
                          : item?.uploadedName,
                        item.poFileLineId || ''
                      );
                    }}
                    style={{ cursor: 'pointer' }}
                  />
                )}
                {/* <COMMS_SVGS.DoneTick
                style={{ cursor: 'pointer', marginRight: 5 }}
                color={'#808285'}
                onClick={() =>
                  item?.newQty !== 0 && onSave(item?.productVariantId)
                }
                width={18}
                height={18}
              />
              <div
                style={{
                  width: 1,
                  background: '#bababa',
                  height: 14,
                  marginLeft: 5,
                  marginRight: 5,
                }}
              /> */}
                <COMMS_SVGS.DeleteIcon
                  color="#EA0500"
                  onClick={() => {
                    setEditLineId(
                      item?.productVariantId || item?.poFileLineId || ''
                    );
                    onDelete();
                  }}
                  width={24}
                  height={24}
                  style={{ cursor: 'pointer' }}
                />

                {/* <COMMS_SVGS.CloseCross
                style={{ cursor: 'pointer', marginRight: 5 }}
                color="#EA0500"
                onClick={onCancel}
                width={15}
                height={15}
              /> */}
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
      currentActiveIndex={activeRowInput}
    />
  );
};

const InputField = ({
  initialVal,
  prefix,
  onChange,
  theme,
  itemIndex,
  activeInput,
  activeInputType,
  keyboardHandler,
  setActiveRowInput,
  setActiveInputType,
  isMappedLine,
}: {
  initialVal: number;
  prefix?: string;
  onChange: (index: number, val: number) => void;
  theme: Theme;
  itemIndex: number;
  activeInput: boolean;
  activeInputType: 'price' | 'quantity';
  keyboardHandler: (itemIndex: number, jumpToFooter: boolean, e: any) => any;
  setActiveRowInput: (val: any) => any;
  setActiveInputType: (val: any) => any;
  isMappedLine: number | undefined;
}) => {
  const [val, setVal] = useState(initialVal?.toString());
  const ref = useRef(null);

  useEffect(() => {
    if (activeInput) {
      ref.current.focus();
      ref.current.select();
    }
  }, [activeInput]);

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
          borderColor: activeInput ? '#0067FF' : `${theme.secondary}80`,
          borderStyle: 'solid',
          width: 80,
          alignItems: 'center',
          opacity: isMappedLine ? 1 : 0,
        }}
        onClick={() => {
          setActiveRowInput(itemIndex);
          setActiveInputType(activeInputType);
        }}
      >
        {prefix && <span style={{ padding: 6 }}>{prefix}</span>}
        <input
          style={{
            border: 'none',
            textAlign: prefix ? 'left' : 'center',
            width: '100%',
            background: 'inherit',
            padding: 6,
            paddingTop: 8,
            paddingBottom: 8,
          }}
          ref={ref}
          onChange={(e) => {
            if (!_.isNaN(Number(e.target.value))) {
              setVal(e?.target.value);
            }
          }}
          onKeyDown={(e) => {
            if (
              (e.shiftKey && e.code === 'Tab') ||
              e.key === 'Tab' ||
              e.key === 'Enter'
            ) {
              e.preventDefault();
              const newVal = Number(val);
              if (initialVal !== newVal) {
                onChange(itemIndex, !_.isNaN(newVal) ? newVal : initialVal);
              }
            }
            keyboardHandler(itemIndex, !isMappedLine, e);
          }}
          onBlur={() => {
            setActiveRowInput(-1);
            setActiveInputType(undefined);
            const newVal = Number(val);
            if (initialVal !== newVal) {
              onChange(itemIndex, !_.isNaN(newVal) ? newVal : initialVal);
            }
          }}
          value={val}
          key={itemIndex}
        />
      </div>
      {!isMappedLine && '0'}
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
