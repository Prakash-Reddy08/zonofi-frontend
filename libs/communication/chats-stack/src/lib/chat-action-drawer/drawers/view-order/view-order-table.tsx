import { COMMS_SVGS } from '../../../assets';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  LoadingSpinner,
  SHARED_SVGS,
  Theme,
  ThemeContext,
  amountValidate,
  CustomSvg,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useRef, useState } from 'react';
import { OrderDataLine } from './interface';
import { SkuNameOrderDetails } from '@zonofi/seller-design-system';
import Popup from 'reactjs-popup';
import {
  useGetLoggedInUserType,
  ColumnConfig,
  BeforeConfirmedOrderStatuses,
} from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';
import {
  Button,
  ClickAwayListener,
  Grow,
  MenuItem,
  MenuList,
  Paper,
  Popper,
} from '@mui/material';
import './view-order.scss';

interface ViewOrderTableProps {
  columnConfig: Record<string, ColumnConfig>;
  data: OrderDataLine[];
  setData: (val: OrderDataLine[]) => void;
  onReplace: (val: string, poFileLineId: string) => void;
  onSave: (
    updatedLine: OrderDataLine,
    isPriceUpdated?: boolean,
    type?: 'price' | 'quantity' | 'discount' | 'remap'
  ) => void;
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
  status: string;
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
  status,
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
      onSave(
        {
          ...updatedLine,
          newQty: updatedQuantity,
          isEdited: true,
        },
        false,
        'quantity'
      );
    }
  };

  const updatePrice = (listIndex: number, updatedPrice: number) => {
    const isValid = amountValidate(updatedPrice.toString()).success;
    const updatedLine = data?.find((line, index) => {
      return index === listIndex;
    });
    if (isValid) {
      onSave(
        {
          ...updatedLine,
          newPrice:
            updatedPrice > 0 ? updatedPrice : updatedLine?.discountedPrice,
          isEdited: true,
        },
        true,
        'price'
      );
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
  //@ts-ignore

  const getRowCellDataMap = (data: OrderDataLine[]) => {
    const hasMoreThanOneItem = data.length > 1;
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
          sNo: <span style={{ fontSize: '14px' }}>{index + 1}</span>,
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
              isEdit={isEdit}
              text={item?.title || item?.uploadedProductName || '-'}
              promotionId={
                item?.promotionIds && !_.isEmpty(item?.promotionIds)
                  ? Number(item?.promotionIds[0])
                  : 0
              }
              textOverflowLimit={24}
              uploadedProductName={item?.uploadedProductName}
              productVariantId={item?.productVariantId}
              discountDetails={
                //@ts-ignore
                BeforeConfirmedOrderStatuses.includes(status) &&
                  item?.productVariantId
                  ? {
                    oldPrice: item?.price,
                    discount: item?.discount,
                    newPrice: item?.newPrice,
                    quantity: item?.quantity,
                    lineDiscount: item?.lineDiscount,
                  }
                  : undefined
              }
              promotionName={item?.promotionNames?.[0]}
              updateDiscount={({ discountType, discount }) => {
                setEditLineId(
                  item?.productVariantId || item?.poFileLineId || ''
                );
                if (!_.isNaN(discount)) {
                  const updatedLine = data?.find((line, i) => {
                    return i === index;
                  });
                  onSave(
                    {
                      ...updatedLine,
                      discountType,
                      discount,
                      isEdited: true,
                    },
                    false,
                    'discount'
                  );
                }
              }}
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
              <div style={{ fontSize: 14, textAlign: 'center' }}>
                {item.quantity || 0}
              </div>
              <div
                style={{
                  ...theme.fontConfig.regular,
                  color: '#808285',
                  fontSize: 12,
                  marginTop: 0,
                }}
              >
                Pack Size: {item?.packSize ?? '-'}
              </div>
            </div>
          ),
          price: isEdit ? (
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
                disabled={discount}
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
                  textAlign: 'right',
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
              <span style={{ fontSize: 14 }}>
                {getFormattedAmount(item?.discountedPrice || 0)}
              </span>
              <span
                style={{
                  textDecorationLine: 'line-through',
                  opacity: 0.7,
                  ...theme.fontConfig.regular,
                  color: '#808285',
                  fontSize: 12,
                  marginTop: 0,
                  textAlign: 'right',
                }}
              >
                {getFormattedAmount(item?.price || 0)}
              </span>
            </div>
          ) : (
            <span style={{ fontSize: 14 }}>
              {getFormattedAmount(item?.price || 0)}
            </span>
          ),
          total: (
            <span style={{ textAlign: 'right', display: 'block' }}>
              <span
                className="comms-font-size-regular"
                style={{ ...theme.fontConfig.semiBold, fontWeight: 500 }}
              >
                {discount
                  ? getFormattedAmount(item?.discountedTotal)
                  : getFormattedAmount(item?.total) || 0}
              </span>
              {item?.total - item?.discountedTotal ? (
                <span
                  style={{
                    ...theme.fontConfig.semiBold,
                    fontWeight: 500,
                    color: '#2ABB7F',
                    display: 'block',
                    fontSize: 12,
                  }}
                >
                  Saved{' '}
                  {getFormattedAmount(item?.total - item?.discountedTotal)}
                </span>
              ) : null}
            </span>
          ),
          action:
            isLoading &&
              (editLineId === item?.productVariantId ||
                editLineId === item?.poFileLineId) ? (
              <LoadingSpinner size={'small'} />
            ) : isEdit ? (
              <Popup
                trigger={
                  // <span
                  //   style={{
                  //     color: '#6265a5',
                  //     fontSize: 20,
                  //     cursor: 'pointer',
                  //   }}
                  // >
                  //   &#8942;
                  // </span>
                  <Button
                    id="composition-button"
                    style={{ minWidth: 'unset' }}
                    sx={{
                      '&.MuiButton-root:hover': {
                        background: '#DCF0FB 0% 0% no-repeat padding-box',
                      },
                      '&.MuiButton-root:active': {
                        background: '#DCF0FB 0% 0% no-repeat padding-box',
                      },
                      '&.MuiButton-root:focus': {
                        background: '#DCF0FB 0% 0% no-repeat padding-box',
                      },
                      padding: '0px 0px',
                      minWidth: '32px',
                      marginRight: '12px',
                    }}
                  >
                    {/* <img
                src={SHARED_SVGS.KebabMenuIcon2}
                style={{ width: 30, height: 30 }}
              /> */}
                    <CustomSvg
                      svg={SHARED_SVGS.KebabMenuIcon2}
                      height={30}
                      width={30}
                      colors={{
                        fill: theme.filter.text,
                      }}
                    />
                    {/* <MoreVertIcon /> */}
                  </Button>
                }
                position={['left bottom']}
                on={['click']}
                closeOnDocumentClick
                nested
                arrow={false}
                overlayStyle={{ zIndex: 99999999 }}
                contentStyle={{ zIndex: 99999999 }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'end',
                    alignItems: 'center',
                    gap: 0,
                    backgroundColor: '#fff',
                    border: '1px solid #e9e9e9',
                    boxShadow: '0px 4px 3px #0000001c',
                    padding: '4px 0',
                    borderTopLeftRadius: '4px',
                    borderBottomLeftRadius: '4px',
                    borderTopRightRadius: '4px',
                  }}
                >
                  {item.poFileLineId && (
                    <div
                      id="total_del_replace_sec"
                      style={{
                        padding: '10px 16px',
                        cursor: 'pointer',
                        display: 'flex',
                        gap: 10,
                        alignItems: 'center',
                        ...theme.fontConfig.regular,
                      }}
                      onClick={() => {
                        setEditLineId(
                          item?.productVariantId || item?.poFileLineId
                        );
                        onReplace(
                          item?.productVariantId
                            ? item?.title
                            : item?.uploadedProductName,
                          item.poFileLineId || ''
                        );
                      }}
                    >
                      <COMMS_SVGS.ReplaceIcon />
                      <span className="comms-font-size-small">Replace</span>
                    </div>
                  )}
                  {hasMoreThanOneItem && (
                    <div
                      id="total_del_replace_sec"
                      style={{
                        padding: '6px 16px',
                        cursor: 'pointer',
                        display: 'flex',
                        gap: 4,
                        alignItems: 'center',
                        ...theme.fontConfig.regular,
                      }}
                      onClick={() => {
                        setEditLineId(
                          item?.productVariantId || item?.poFileLineId || ''
                        );
                        onDelete();
                      }}
                    >
                      <COMMS_SVGS.DeleteIcon
                        color="#EA0500"
                        width={24}
                        height={24}
                      />
                      <span
                        className="comms-font-size-small"
                        style={{ paddingRight: '5px' }}
                      >
                        Delete
                      </span>
                    </div>
                  )}
                </div>
              </Popup>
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
    if (data.length > 0) {
      const sorted = sortData(data || [], { by: sortBy, dir: sortDirection });
      setData(sorted);
    }
  }, [data, sortBy, sortDirection]);

  return (
    <AllInclusiveTable
      columns={columns}
      data={getRowCellDataMap(data || [])}
      customStyles={{ borderTop: 'none' }}
      currentActiveIndex={activeRowInput}
      overrideCellWidth={true}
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
  disabled,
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
  disabled?: boolean;
}) => {
  // const [val, setVal] = useState(
  //   initialVal !== undefined ? initialVal?.toString() : 0
  // );
  const [val, setVal] = useState<string>(
    initialVal !== undefined ? initialVal.toString() : '0'
  );

  // const ref = useRef(null);
  const ref = useRef<HTMLInputElement>(null);

  // useEffect(() => {
  //   if (activeInput) {
  //     ref.current.focus();
  //     ref.current.select();
  //   }
  // }, [activeInput]);
  useEffect(() => {
    if (activeInput && ref.current) {
      ref.current.focus();
      // Move cursor to the end of the input field on focus
      ref.current.setSelectionRange(val.length, val.length); // COMMENT: Set cursor position to end
    }
  }, [activeInput, val]);

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'flex-end',
        backgroundColor: '#FFFFFF',
      }}
    >
      {isMappedLine &&
        <div
          style={{
            display: 'flex',
            userSelect: 'none',
            borderRadius: 4,
            borderWidth: 1,
            borderColor: activeInput ? '#0067FF' : '#DCDFE4',
            borderStyle: 'solid',
            minWidth: 40,
            maxWidth: 65,
            alignItems: 'center',
            opacity: isMappedLine ? 1 : 0,
          }}
          // onClick={() => {
          //   setActiveRowInput(itemIndex);
          //   setActiveInputType(activeInputType);
          // }}
          onClick={() => {
            setActiveRowInput(itemIndex);
            setActiveInputType(activeInputType);
            // Move cursor to the end of the input field when clicked
            if (ref.current) {
              ref.current.setSelectionRange(val.length, val.length); // COMMENT: Set cursor position to end on click
            }
          }}
        >
          {prefix && (
            <span
              style={{
                paddingLeft: 10,
                paddingRight: 0,
                paddingTop: 8,
                paddingBottom: 8,
              }}
              className="comms-font-size-small"
            >
              {prefix}
            </span>
          )}
          <input
            style={{
              border: 'none',
              userSelect: 'none',
              textAlign: prefix ? 'left' : 'center',
              width: '100%',
              background: 'inherit',
              padding: 4,
              paddingTop: 8,
              paddingBottom: 8,
              paddingLeft: 0,
              fontFamily: 'Segoe-UI',
            }}
            className="comms-font-size-small"
            ref={ref}
            onChange={(e) => {
              if (!_.isNaN(Number(e.target.value))) {
                setVal(e?.target.value);
              }
            }}
            disabled={disabled}
            onKeyDown={(e) => {
              if (
                (e.shiftKey && e.code === 'Tab') ||
                e.key === 'Tab' ||
                e.key === 'Enter'
              ) {
                e.preventDefault();
                const newVal = Number(val);
                if (initialVal !== undefined && initialVal !== newVal) {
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
        </div>}
      {!isMappedLine && (
        <span
          style={{
            color: '#808080',
            borderRadius: 4,
            borderWidth: 1,
            borderColor: '#DCDFE4',
            borderStyle: 'solid',
            width: 64,
            paddingTop: 8,
            paddingBottom: 8,
            alignItems: 'center',
            fontSize: 12,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          0
        </span>
      )}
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
