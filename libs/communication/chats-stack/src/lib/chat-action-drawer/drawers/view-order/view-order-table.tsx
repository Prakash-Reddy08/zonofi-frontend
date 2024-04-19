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
import { OrderData, OrderDataLine } from './interface';
import {
  SkuNameOrderDetails,
  TextWithOffer,
} from '@zonofi/seller-design-system';
import Popup from 'reactjs-popup';
import { ReplaceProductInChat } from './replace-product-in-chat/replace-product-in-chat';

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
  toggleSearch: () => void;
  isEdit: boolean;
  orderData: OrderData;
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
  toggleSearch,
  isEdit,
  orderData,
}) => {
  const { theme } = React.useContext(ThemeContext);

  const [sortBy, setSortBy] = useState('');
  const [activeRowInput, setActiveRowInput] = useState<number>(0);
  const [activeInputType, setActiveInputType] = useState<'price' | 'quantity'>(
    'price'
  );
  const [sortDirection, setSortDirection] = useState('ASC');

  const loggedInUser = useGetLoggedInUserType();

  const handleKeyPress = (itemIndex: number, event?: KeyboardEvent) => {
    if (event.shiftKey && event.code === 'Tab') {
      event.preventDefault();
      if (activeInputType === 'price') {
        if (itemIndex === 0) {
          return;
        }
        const nextIndex = itemIndex - 1;
        setActiveRowInput(nextIndex);
        setActiveInputType('quantity');
      } else {
        setActiveInputType('price');
      }
    } else if (event.key === 'Tab') {
      event.preventDefault();
      if (activeInputType === 'quantity') {
        if (itemIndex === data?.length - 1) {
          return;
        }
        const nextIndex = itemIndex + 1;
        setActiveRowInput(nextIndex);
        setActiveInputType('price');
      } else {
        setActiveInputType('quantity');
      }
    } else if (event.key === 'ArrowUp') {
      if (itemIndex === 0) {
        return;
      }
      const nextIndex = itemIndex - 1;
      setActiveRowInput(nextIndex);
    } else if (event.key === 'ArrowDown') {
      if (itemIndex === data?.length - 1) {
        return;
      }
      const nextIndex = itemIndex + 1;
      setActiveRowInput(nextIndex);
    } else if (event.key === 'Delete') {
      const item = data?.[itemIndex];
      setEditLineId(item?.productVariantId || item?.poFileLineId || '');
      onDelete();
    } else if (event.code === 'KeyR') {
      event.preventDefault();
      const selectedLine = data[activeRowInput];
      if (selectedLine?.poFileLineId) {
        onReplace(
          selectedLine?.productVariantId
            ? selectedLine?.title
            : selectedLine?.uploadedProductName,
          selectedLine.poFileLineId || ''
        );
      }
    } else if (event.ctrlKey && event.code === 'KeyF') {
      event.preventDefault();
      toggleSearch();
      setActiveRowInput(-1);
      setActiveInputType('price');
    }
  };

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

  console.log(data, 'view order table data');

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
        console.log(item, 'fkn Item');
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
              text={item?.title || item?.uploadedProductName || '-'}
              promotionId={
                item?.promotionIds && !_.isEmpty(item?.promotionIds)
                  ? Number(item?.promotionIds[0])
                  : 0
              }
              textOverflowLimit={24}
              uploadedProductName={item?.uploadedProductName}
              productVariantId={item?.productVariantId}
              promotionName={item?.promotionNames?.[0]}
            />
          ),
          quantity:
            isEdit && item?.productVariantId ? (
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
                  keyboardHandler={handleKeyPress}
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
            isEdit &&
            item?.productVariantId &&
            !['distributor', 'sales'].includes(loggedInUser) ? (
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
                  keyboardHandler={handleKeyPress}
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
          total: (
            <span className="comms-font-size-regular">
              {getFormattedAmount(item?.total) || 0}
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
                  <span
                    style={{
                      color: '#9295a5',
                      fontSize: 24,
                      cursor: 'pointer',
                    }}
                  >
                    &#8942;
                  </span>
                }
                position={['left bottom']}
                on={['click']}
                closeOnDocumentClick
                nested
                arrow={false}
              >
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'end',
                    alignItems: 'center',
                    gap: 4,
                    backgroundColor: '#fff',
                    border: '1px solid #efefef',
                    boxShadow: '0px 2px 10px 3px #0000001c',
                  }}
                >
                  {item.poFileLineId && (
                    <div
                      style={{
                        padding: 8,
                        cursor: 'pointer',
                        display: 'flex',
                        gap: 10,
                        alignItems: 'center',
                        ...theme.fontConfig.regular,
                      }}
                      onClick={() => {
                        setEditLineId(item.poFileLineId);
                        onReplace(
                          item?.productVariantId
                            ? item?.title
                            : item?.uploadedProductName,
                          item.poFileLineId || ''
                        );
                      }}
                    >
                      <ReplaceProductInChat orderData={orderData} />
                      {/* <COMMS_SVGS.ReplaceIcon />
                      <span className="comms-font-size-small">Replace</span> */}
                    </div>
                  )}
                  <div
                    style={{
                      padding: 8,
                      cursor: 'pointer',
                      display: 'flex',
                      gap: 10,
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
                    <span className="comms-font-size-small">Delete</span>
                  </div>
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
    const sorted = sortData(data || [], { by: sortBy, dir: sortDirection });
    setData(sorted);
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
}: {
  initialVal: number;
  prefix?: string;
  onChange: (index: number, val: number) => void;
  theme: Theme;
  itemIndex: number;
  activeInput: boolean;
  activeInputType: 'price' | 'quantity';
  keyboardHandler: (itemIndex: number, e?: any) => any;
  setActiveRowInput: (val: any) => any;
  setActiveInputType: (val: any) => any;
}) => {
  const [val, setVal] = useState(initialVal?.toString());
  const ref = useRef(null);

  useEffect(() => {
    if (activeInput) {
      ref.current.focus();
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
          borderColor: `${theme.secondary}80`,
          borderStyle: 'solid',
          minWidth: 40,
          maxWidth: 65,
          alignItems: 'center',
        }}
        onClick={() => {
          setActiveRowInput(itemIndex);
          setActiveInputType(activeInputType);
        }}
      >
        {prefix && (
          <span
            style={{ padding: 6, paddingTop: 4, paddingBottom: 4 }}
            className="comms-font-size-small"
          >
            {prefix}
          </span>
        )}
        <input
          style={{
            border: 'none',
            textAlign: prefix ? 'left' : 'center',
            width: '100%',
            background: 'inherit',
            padding: 4,
            paddingTop: 6,
            paddingBottom: 6,
          }}
          className="comms-font-size-small"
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
            keyboardHandler(itemIndex, e);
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
