import React, { useEffect, useRef, useState } from 'react';
import './create-order-workbook.scss';
import { TailSpin } from 'react-loader-spinner';
import {
  getFormattedAmount,
  getMaxDecimalPlaces,
  isValidCurrencyAmount,
  toMajorCurrency,
} from '@zonofi/common';
import { TableSkeleton } from '@zonofi/shared';
import { ChatSVGS } from '@zonofi/chats-common';
import { useCreateOrderWorkbook } from './hooks/useCreateOrderWorkbook';
import { CreateOrderWorkbookDropdown } from './components/create-order-workbook-dropdown';
import { COMMS_SVGS } from '../assets';
import { isUndefined } from 'lodash';
import {
  ActionIntention,
  DiscountType,
  OtherAdditionState,
  POLineData,
  SelectedLine,
  UpdatedLine,
} from '@zonofi/seller-rtk-store';
import {
  DiscountDetailsBelowSKU,
  OrderNoteDisplay,
} from '@zonofi/seller-design-system';
import { FooterFocusedAction } from '../chat-action-drawer/drawers/chat-action-create-order/hooks/interface';

interface CreateOrderWorkbookProps {
  callCartAPI: () => void;
  productsInCart: POLineData[];
  cartAPIResponse: any;
  onDelete: (
    selectedLine: SelectedLine,
    sellerWorkspaceId: string,
    customerId: string
  ) => void;
  onReplace: (
    selectedLine: SelectedLine,
    sellerWorkspaceId: string,
    customerId: string,
    newSelectedProduct: {
      productVariantId: number;
      moq: number;
    }
  ) => void;
  onReplaceUnMappedProduct: (
    selectedLine: SelectedLine,
    sellerWorkspaceId: string,
    customerId: string,
    newSelectedProduct: {
      productVariantId: number;
      moq: number;
    }
  ) => void;
  onChangeQuantity: (
    selectedLine: SelectedLine,
    qty: number,
    sellerWorkspaceId: string,
    customerId: string
  ) => void;
  onChangePrice: (
    selectedLine: SelectedLine,
    qty: number,
    newPrice: number,
    sellerWorkspaceId: string,
    customerId: string,
    actionIntention?: ActionIntention
  ) => void;
  editOrderResponse: any;
  footerRef: React.RefObject<HTMLDivElement>;
  onDeleteUnmapped: (
    selectedLine: SelectedLine,
    sellerWorkspaceId: string,
    customerId: string
  ) => void;
  onApplyLineLevelDiscount: (
    discount: number,
    discountType: DiscountType,
    selectedProduct: any
  ) => any;
  onCloseDrawer: () => void;
  triggerFooterKeyboardEvent: boolean;
  footerFocusedAction: FooterFocusedAction | null;
  setTriggerFooterKeyboardEvents: (val: boolean) => void;
  setFooterFocusedAction: (val: FooterFocusedAction | null) => void;
  replaceUnmappedProductAPIResponse: any;
  orderNotes: Record<string, any>;

  setOrderNotes: (val: Record<string, any>) => void;
  shippingAddress: any;
  otherDetails?: OtherAdditionState;
  updateDetails: (key: string, value: string) => void;
}

export const CreateOrderWorkbook: React.FC<CreateOrderWorkbookProps> = ({
  callCartAPI,
  productsInCart,
  cartAPIResponse,
  onDelete,
  onReplace,
  onChangeQuantity,
  editOrderResponse,
  footerRef,
  onDeleteUnmapped,
  onApplyLineLevelDiscount,
  onCloseDrawer,
  onReplaceUnMappedProduct,
  triggerFooterKeyboardEvent,
  footerFocusedAction,
  setTriggerFooterKeyboardEvents,
  setFooterFocusedAction,
  onChangePrice,
  replaceUnmappedProductAPIResponse,
  orderNotes,
  setOrderNotes,
  shippingAddress,
  otherDetails,
  updateDetails,
}) => {
  const {
    dataRows,
    showKeys,
    setShowKeys,
    activeCell,
    activeRow,
    onChangeValue,
    onDeleteProduct,
    onSelectProduct,
    onReplaceProduct,
    searchKey,
    setActiveCell,
    setActiveRow,
    setDataRows,
    setSearchKey,
    addToCartAPIResponse,
    listProductsAPIResponse,
    handleKeyPress,
    onProductTitleChange,
    onQtyChange,
    dropdownRef,
    activeProductItem,
    setShowDropdown,
    showDropdown,
    dropdownListItemsRef,
    dropdownPosition,
    tdRef,
    onQuantityBlur,
    onApplyDiscount,
    openDiscountForRowIndex,
    setOpenDiscountForRowIndex,
    onPriceBlur,
    onPriceChange,
    isUserAllowedToEditPrice,
    tableRef,
    dropDownMaxHeight,
    publishToBotAPIResponse,
    selected,
    setSelected,
    customerId,
  } = useCreateOrderWorkbook({
    callCartAPI,
    productsInCart,
    cartAPIResponse,
    onDelete,
    onChangeQuantity,
    editOrderResponse,
    footerRef,
    onReplace,
    onDeleteUnmapped,
    onApplyLineLevelDiscount,
    onCloseDrawer,
    onReplaceUnMappedProduct,
    triggerFooterKeyboardEvent,
    footerFocusedAction,
    setTriggerFooterKeyboardEvents,
    setFooterFocusedAction,
    onChangePrice,
    replaceUnmappedProductAPIResponse,
  });

  const discountRef = useRef<any>(null);
  if (
    (cartAPIResponse?.isLoading &&
      cartAPIResponse?.originalArgs?.isFirstCall) ||
    publishToBotAPIResponse?.isLoading
  ) {
    return <TableSkeleton columnCount={3} />;
  }

  return (
    <div className="create-order-workbook">
      <div className="create-order-workbook-keys">
        <div className="create-order-workbook-keys-tabs">
          <div
            className={`create-order-workbook-keys-tabs-tab ${
              selected === 0 ? 'selected' : ''
            }`}
            onClick={() => setSelected(0)}
          >
            <span className="primary-font-regular seller-font-size-regular">
              Items
            </span>
          </div>
          <div
            className={`create-order-workbook-keys-tabs-tab  ${
              selected === 1 ? 'selected' : ''
            }`}
            onClick={() => setSelected(1)}
          >
            <span className="primary-font-regular seller-font-size-regular">
              Other Details
            </span>
          </div>
        </div>
        <div
          className={`create-order-workbook-keys-left primary-font-regular ${
            showKeys ? 'show' : 'hide'
          }`}
        >
          <div className="create-order-workbook-keys-container">
            <COMMS_SVGS.EnterKey />
            <b>Enter</b> to replace
          </div>
          <div className="create-order-workbook-keys-container">
            <COMMS_SVGS.UpArrowKey />
            <COMMS_SVGS.DownArrowKey />
            <COMMS_SVGS.RightArrowKey />
            <COMMS_SVGS.LeftArrowKey />
            <b>Arrow</b> to move cells
          </div>
          <div className="create-order-workbook-keys-container">
            <COMMS_SVGS.DeleteKey />
            <b>Del</b> to remove
          </div>
          <div className="create-order-workbook-keys-container">
            <COMMS_SVGS.EscapeKey />
            <b>Escape</b> to close
          </div>
        </div>
        <span
          className="create-order-workbook-keys-hide primary-font-semibold"
          onClick={() => setShowKeys((prev) => !prev)}
        >
          {showKeys ? 'Hide' : 'Show'}
        </span>
      </div>
      {selected === 0 ? (
        <div className="create-order-workbook-table-root primary-font-regular">
          <table className="create-order-workbook-table" ref={tableRef}>
            <thead>
              <tr className="create-order-workbook-table-head-row primary-font-regular">
                <th>#</th>
                <th>Product Title</th>
                <th>Price</th>
                <th>Discount</th>
                <th>Qty</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {dataRows?.map((row, rowIndex) => {
                const discountApplied = row?.discountedPrice !== row?.price;
                return (
                  <tr key={rowIndex}>
                    <td>{rowIndex + 1}</td>
                    <td
                      className={
                        activeCell === 1 && activeRow === rowIndex
                          ? `create-order-workbook-table-title-active`
                          : 'create-order-workbook-table-title'
                      }
                      ref={
                        activeCell === 1 && activeRow === rowIndex
                          ? tdRef
                          : null
                      }
                    >
                      <ProductInputField
                        initialVal={row?.productTitle}
                        rowIndex={rowIndex}
                        inputActive={activeCell === 1 && activeRow === rowIndex}
                        onChange={(e) => {
                          onProductTitleChange(e, rowIndex);
                        }}
                        setActiveRow={setActiveRow}
                        setActiveCell={() => setActiveCell(1)}
                        handleKeyPress={(e: any) => {
                          handleKeyPress(e, rowIndex);
                        }}
                        setShowDropdown={setShowDropdown}
                        isUnmappedProduct={row?.isUnmappedProduct}
                      />
                    </td>
                    <td
                      className={`price-input-field ${
                        activeCell === 2 && activeRow === rowIndex
                          ? 'create-order-workbook-table-title-active'
                          : 'create-order-workbook-table-title'
                      }`}
                      onClick={() => {
                        if (row?.discountedPrice === undefined) return;
                        setActiveRow(rowIndex);
                        setActiveCell(2);
                      }}
                    >
                      {activeCell === 2 &&
                      activeRow === rowIndex &&
                      isUserAllowedToEditPrice &&
                      row?.discountedPrice !== undefined ? (
                        <PriceInputField
                          initialVal={toMajorCurrency(
                            row?.discountedPrice || 0
                          )}
                          rowIndex={rowIndex}
                          inputActive={
                            activeCell === 2 && activeRow === rowIndex
                          }
                          onChange={(e) => {
                            onPriceChange(e, rowIndex);
                          }}
                          setActiveRow={setActiveRow}
                          setActiveCell={() => {
                            setActiveCell(2);
                          }}
                          handleKeyPress={(e: any) => {
                            handleKeyPress(e, rowIndex);
                          }}
                          onPriceBlur={onPriceBlur}
                        />
                      ) : discountApplied ? (
                        <div className="create-order-workbook-table-discount">
                          <span>
                            {getFormattedAmount(row?.discountedPrice)}
                          </span>
                          <span className="create-order-workbook-table-strike-price">
                            {getFormattedAmount(row?.price)}
                          </span>
                        </div>
                      ) : !isUndefined(row?.price) ? (
                        isUndefined(row?.productVariantId) ? (
                          '-'
                        ) : (
                          getFormattedAmount(row?.price)
                        )
                      ) : (
                        ''
                      )}
                    </td>
                    <td
                      className={
                        activeCell === 3 && activeRow === rowIndex
                          ? `create-order-workbook-table-title-active`
                          : 'create-order-workbook-table-title'
                      }
                    >
                      {row?.productVariantId ? (
                        <button
                          ref={(button) => {
                            if (
                              openDiscountForRowIndex !== rowIndex &&
                              button &&
                              activeCell === 3 &&
                              activeRow === rowIndex
                            ) {
                              button.focus();
                            }
                          }}
                          onKeyDown={(e) => {
                            if (
                              (e.shiftKey && e.code === 'Tab') ||
                              e.key === 'Tab' ||
                              e.key === 'Enter'
                            ) {
                              e.currentTarget.blur();
                              e.preventDefault();
                            }
                            handleKeyPress(e, rowIndex);
                          }}
                        >
                          <DiscountDetailsBelowSKU
                            handleApplyDiscount={(val) =>
                              onApplyDiscount(val, rowIndex)
                            }
                            discountDetails={{
                              oldPrice: row?.price || 0,
                              discount: row?.discount,
                              newPrice: row?.discountedPrice || 0,
                              quantity: row?.qty,
                              lineDiscount: row?.discountType
                                ? {
                                    discount: row?.discount?.toString() || '',
                                    discountType: row?.discountType,
                                  }
                                : undefined,
                            }}
                            customButton={(handleOpen) => (
                              <COMMS_SVGS.DiscountTag
                                ref={
                                  activeRow === rowIndex ? discountRef : null
                                }
                                onClick={handleOpen}
                                className="create-order-workbook-table-discount-icon"
                              />
                            )}
                            discountRef={
                              activeRow === rowIndex ? discountRef : null
                            }
                            showPopOver={openDiscountForRowIndex === rowIndex}
                            setOpenDiscountForRowIndex={
                              setOpenDiscountForRowIndex
                            }
                          />
                        </button>
                      ) : (
                        ''
                      )}
                    </td>
                    <td
                      className={
                        activeCell === 4 && activeRow === rowIndex
                          ? `create-order-workbook-table-title-active`
                          : 'create-order-workbook-table-title'
                      }
                    >
                      {row?.qty === 0 ? (
                        ''
                      ) : (
                        <QtyInputField
                          initialVal={row?.qty}
                          rowIndex={rowIndex}
                          inputActive={
                            activeCell === 4 && activeRow === rowIndex
                          }
                          onChange={(e) => {
                            onQtyChange(e, rowIndex);
                          }}
                          setActiveRow={setActiveRow}
                          setActiveCell={() => setActiveCell(4)}
                          handleKeyPress={(e: any) => {
                            handleKeyPress(e, rowIndex);
                          }}
                          onQuantityBlur={onQuantityBlur}
                        />
                      )}
                    </td>
                    <td className="create-order-workbook-table-grey-text">
                      {!isUndefined(row?.total)
                        ? isUndefined(row?.productVariantId)
                          ? '-'
                          : getFormattedAmount(row?.total)
                        : ''}
                    </td>
                    <td
                      className={
                        activeCell === 6 && activeRow === rowIndex
                          ? `create-order-workbook-table-delete-active`
                          : 'create-order-workbook-table-delete'
                      }
                    >
                      {row?.isLoading ? (
                        <TailSpin height={20} width={20} />
                      ) : row?.productVariantId || row?.poFileLineId ? (
                        <button
                          ref={(button) => {
                            if (
                              button &&
                              activeCell === 6 &&
                              activeRow === rowIndex
                            ) {
                              button.focus();
                            }
                          }}
                          onKeyDown={(e) => {
                            if (
                              (e.shiftKey && e.code === 'Tab') ||
                              e.key === 'Tab' ||
                              e.key === 'Enter'
                            ) {
                              e.preventDefault();
                            }
                            console.log(e.key);
                            handleKeyPress(e, rowIndex);
                          }}
                          // onFocus={() => setActiveCell(6)}
                          onClick={() => onDeleteProduct(rowIndex)}
                        >
                          <ChatSVGS.Delete />
                        </button>
                      ) : (
                        ''
                      )}
                    </td>

                    {activeCell === 1 &&
                      activeRow === rowIndex &&
                      showDropdown && (
                        <CreateOrderWorkbookDropdown
                          dropdownRef={dropdownRef}
                          onSelectProduct={onSelectProduct}
                          onReplaceProduct={onReplaceProduct}
                          isLoading={listProductsAPIResponse?.isLoading}
                          searchKey={searchKey}
                          total={listProductsAPIResponse?.data?.total || 0}
                          productsList={listProductsAPIResponse?.data?.products}
                          addingToCart={
                            addToCartAPIResponse?.isLoading ||
                            editOrderResponse?.isLoading ||
                            replaceUnmappedProductAPIResponse?.isLoading
                          }
                          pvidAddingToCart={
                            addToCartAPIResponse?.originalArgs?.body?.lines?.[0]
                              ?.productVariantId ||
                            editOrderResponse?.originalArgs?.body?.lines?.[0]
                              ?.productVariantId ||
                            replaceUnmappedProductAPIResponse?.originalArgs
                              ?.body?.lines?.[0]?.productVariantId
                          }
                          dataRows={dataRows}
                          activeProductItem={activeProductItem}
                          dropdownListItemsRef={dropdownListItemsRef}
                          className={
                            dropdownPosition === 'top'
                              ? 'dropdown-top'
                              : 'dropdown-bottom'
                          }
                          activeRow={activeRow}
                          dropDownMaxHeight={dropDownMaxHeight}
                        />
                      )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <OrderNoteDisplay
          orderNoteData={orderNotes}
          customerId={customerId}
          lines={productsInCart?.map(
            (line) =>
              ({
                quantity: line?.quantity,
                productVariantId: line?.productVariantId,
                unitPrice: line?.unitPrice,

                orderId: line?.orderId,
                customerId: customerId,
              }) as UpdatedLine
          )}
          otherAdditionalState={otherDetails}
          updateAdditionalSetting={updateDetails}
          shippingAddress={shippingAddress}
        />
      )}
    </div>
  );
};

const ProductInputField = ({
  initialVal,
  rowIndex,
  onChange,
  inputActive,
  setActiveRow,
  setActiveCell,
  handleKeyPress,
  setShowDropdown,
  isUnmappedProduct,
}: {
  initialVal: any;
  rowIndex: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => any;
  inputActive: boolean;
  setActiveRow: (val: any) => any;
  setActiveCell: () => any;
  handleKeyPress: (e: any) => any;
  setShowDropdown: (val: boolean) => void;
  isUnmappedProduct: boolean;
}) => {
  const [val, setVal] = useState(initialVal);
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setVal(initialVal);
  }, [initialVal]);

  useEffect(() => {
    if (inputActive) {
      ref?.current?.focus();
      // ref?.current?.select();
    }
  }, [inputActive]);

  return (
    <input
      key={rowIndex}
      ref={ref}
      value={val}
      className={`create-order-workbook-table-input ${
        isUnmappedProduct ? 'unmapped-product' : ''
      }`}
      onKeyDown={(e) => {
        if (
          (e.shiftKey && e.code === 'Tab') ||
          e.key === 'Tab' ||
          e.key === 'Enter'
        ) {
          if (e.key === 'Tab') {
            e.currentTarget.blur();
          }
          e.preventDefault();
        }
        if (val?.length !== 0 && e.key === 'ArrowDown') {
          ref?.current?.blur();
        }
        const input = e.target as HTMLInputElement;
        const cursorAtStart = input.selectionStart === 0;
        const cursorAtEnd = input.selectionStart === input.value.length;
        const hasSelection = input.selectionStart !== input.selectionEnd;
        if (e.key === 'Enter' && val?.length === 0) {
          setShowDropdown(true);
        }
        if (e.key === 'Delete' && hasSelection) {
          e.key = 'Backspace';
          handleKeyPress(e);
        } else if (e.key === 'Delete') {
          e.preventDefault();
          handleKeyPress(e);
        } else if (e.key === 'ArrowLeft' && cursorAtStart) {
          e.preventDefault();
          handleKeyPress(e);
        } else if (e.key === 'ArrowRight' && cursorAtEnd) {
          e.preventDefault();
          handleKeyPress(e);
          e.currentTarget.blur();
        } else if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') {
          handleKeyPress(e);
        }
      }}
      onChange={(e) => {
        setVal(e?.target?.value);
        onChange(e);
      }}
      onFocus={(e) => {
        setActiveRow(rowIndex);
        setActiveCell();
      }}
    />
  );
};

const QtyInputField = ({
  initialVal,
  rowIndex,
  onChange,
  inputActive,
  setActiveRow,
  setActiveCell,
  handleKeyPress,
  onQuantityBlur,
}: {
  initialVal: any;
  rowIndex: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => any;
  inputActive: boolean;
  setActiveRow: (val: any) => any;
  setActiveCell: () => any;
  handleKeyPress: (e: any) => any;
  onQuantityBlur: () => void;
}) => {
  const [val, setVal] = useState(initialVal);
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setVal(initialVal);
  }, [initialVal]);

  useEffect(() => {
    if (inputActive) {
      ref?.current?.focus();
      // ref?.current?.select();
    }
  }, [inputActive]);

  return (
    <input
      key={rowIndex}
      ref={ref}
      value={val}
      type="input"
      className="create-order-workbook-table-input"
      onKeyDown={(e) => {
        if (
          (e.shiftKey && e.code === 'Tab') ||
          e.key === 'Tab' ||
          e.key === 'Enter'
        ) {
          if ((e.shiftKey && e.code === 'Tab') || e.key === 'Tab') {
            e.currentTarget.blur();
          }
          e.preventDefault();
        }
        const input = e.target as HTMLInputElement;
        const cursorAtStart = input.selectionStart === 0;
        const cursorAtEnd = input.selectionStart === input.value.length;
        const hasSelection = input.selectionStart !== input.selectionEnd;

        if (e.key === 'Delete' && hasSelection) {
          e.key = 'Backspace';
          handleKeyPress(e);
        } else if (e.key === 'ArrowLeft' && cursorAtStart) {
          e.preventDefault();
          handleKeyPress(e);
          e.currentTarget.blur();
        } else if (e.key === 'ArrowRight' && cursorAtEnd) {
          e.preventDefault();
          handleKeyPress(e);
          e.currentTarget.blur();
        } else if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') {
          handleKeyPress(e);
        }
        if (e.key === 'ArrowDown') {
          e.currentTarget.blur();
        } else if (e.key === 'ArrowUp' && rowIndex !== 0) {
          e.currentTarget.blur();
        }
      }}
      onChange={(e) => {
        const newValue = e.target.value.replace(/[^0-9]/g, '');
        if (Number(newValue) < 0) {
          setVal(0);
        } else {
          setVal(Number(newValue));
        }
        e.target.value = newValue;
        onChange(e);
      }}
      onBlur={() => {
        onQuantityBlur();
      }}
      onFocus={(e) => {
        e.target.select();
        setActiveRow(rowIndex);
        setActiveCell();
      }}
    />
  );
};

const PriceInputField = ({
  initialVal,
  rowIndex,
  onChange,
  inputActive,
  setActiveRow,
  setActiveCell,
  handleKeyPress,
  onPriceBlur,
}: {
  initialVal: any;
  rowIndex: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => any;
  inputActive: boolean;
  setActiveRow: (val: any) => any;
  setActiveCell: () => any;
  handleKeyPress: (e: any) => any;
  onPriceBlur: () => void;
}) => {
  const [val, setVal] = useState(initialVal);
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setVal(initialVal);
  }, [initialVal]);

  useEffect(() => {
    if (inputActive) {
      ref?.current?.focus();
      // ref?.current?.select();
    }
  }, [inputActive]);

  return (
    <input
      key={rowIndex}
      ref={ref}
      value={val}
      type="input"
      className="create-order-workbook-table-input"
      onKeyDown={(e) => {
        if (
          (e.shiftKey && e.code === 'Tab') ||
          e.key === 'Tab' ||
          e.key === 'Enter'
        ) {
          if ((e.shiftKey && e.code === 'Tab') || e.key === 'Tab') {
            e.currentTarget.blur();
          }
          e.preventDefault();
        }
        const input = e.target as HTMLInputElement;
        const cursorAtStart = input.selectionStart === 0;
        const cursorAtEnd = input.selectionStart === input.value.length;
        const hasSelection = input.selectionStart !== input.selectionEnd;

        if (e.key === 'Delete' && hasSelection) {
          e.key = 'Backspace';
          handleKeyPress(e);
        } else if (e.key === 'ArrowLeft' && cursorAtStart) {
          e.preventDefault();
          handleKeyPress(e);
          e.currentTarget.blur();
        } else if (e.key === 'ArrowRight' && cursorAtEnd) {
          e.preventDefault();
          handleKeyPress(e);
          e.currentTarget.blur();
        } else if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') {
          handleKeyPress(e);
        }
        if (e.key === 'ArrowDown') {
          e.currentTarget.blur();
        } else if (e.key === 'ArrowUp' && rowIndex !== 0) {
          e.currentTarget.blur();
        }
      }}
      onChange={(e) => {
        let newValue = e.target.value;
        console.log('newValBefore', newValue);
        newValue = newValue.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1');
        console.log('newValMid', newValue);

        if (!isValidCurrencyAmount(newValue)) {
          const [intPart, decPart] = newValue.split('.');
          const maxDecimals = getMaxDecimalPlaces();
          if (decPart && decPart.length > maxDecimals) {
            newValue = `${intPart}.${decPart.slice(0, maxDecimals)}`;
          }
        }
        console.log('newValAfter', newValue);
        setVal(newValue);
        e.target.value = newValue;
        onChange(e);
      }}
      onBlur={() => {
        onPriceBlur();
      }}
      onFocus={(e) => {
        e.target.select();
        setActiveRow(rowIndex);
        setActiveCell();
      }}
    />
  );
};
