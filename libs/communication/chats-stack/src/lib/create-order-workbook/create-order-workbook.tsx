import React, { useEffect, useRef, useState } from 'react';
import './create-order-workbook.scss';
import { TailSpin } from 'react-loader-spinner';
import { getFormattedAmount } from '@zonofi/common';
import { TableSkeleton } from '@zonofi/shared';
import { ChatSVGS } from '@zonofi/chats-common';
import { useCreateOrderWorkbook } from './hooks/useCreateOrderWorkbook';
import { CreateOrderWorkbookDropdown } from './components/create-order-workbook-dropdown';

export const CreateOrderWorkbook: React.FC = () => {
  const {
    dataRows,
    showKeys,
    setShowKeys,
    activeCell,
    activeRow,
    onChangeValue,
    onDeleteProduct,
    onSelectProduct,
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
    cartAPIResponse,
    dropdownRef,
    isDropdownOpen,
  } = useCreateOrderWorkbook();

  console.log('dataRows: ', dataRows);
  console.log('activeRow: ', activeRow);
  console.log('activeCell: ', activeCell);

  const [activeProductItem, setActiveProductItem] = useState(-1);

  const dropdownKeyboardHandler = (e: KeyboardEvent) => {
    console.log('key pressed e: ', e);
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (activeProductItem === 0) {
        setActiveProductItem(-1);
        let tempActiveRow = activeRow;
        setActiveRow(-1);
        setActiveRow(tempActiveRow);
        return;
      } else if (activeProductItem > 0) {
        const nextIndex = activeProductItem - 1;
        setActiveProductItem(nextIndex);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (
        listProductsAPIResponse?.data?.products &&
        activeProductItem ===
          listProductsAPIResponse?.data?.products?.length - 1
      ) {
        return;
      }
      const nextIndex = activeProductItem + 1;
      setActiveProductItem(nextIndex);
    } else if (e.key === 'Enter') {
      if (activeProductItem !== -1 && listProductsAPIResponse?.data?.products) {
        onSelectProduct(
          listProductsAPIResponse?.data?.products?.[activeProductItem]
        );
      }
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', dropdownKeyboardHandler);
    return () => {
      document.removeEventListener('keydown', dropdownKeyboardHandler);
    };
  }, [activeProductItem]);

  if (cartAPIResponse?.isLoading) {
    return <TableSkeleton columnCount={3} />;
  }

  return (
    <div className="create-order-workbook">
      {showKeys && (
        <div className="create-order-workbook-keys">
          <div></div>
          <span
            className="create-order-workbook-keys-hide primary-font-semibold"
            onClick={() => setShowKeys(false)}
          >
            Hide
          </span>
        </div>
      )}
      <div className="create-order-workbook-table-root primary-font-regular">
        <table className="create-order-workbook-table">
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
              return (
                <tr key={rowIndex}>
                  <td>{rowIndex + 1}</td>
                  <td
                    className={
                      activeCell === 1 && activeRow === rowIndex
                        ? `create-order-workbook-table-title-active`
                        : 'create-order-workbook-table-title'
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
                    />
                  </td>
                  <td className="create-order-workbook-table-grey-text">
                    {row?.price ? getFormattedAmount(row?.price) : ''}
                  </td>
                  <td>{row?.discount}</td>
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
                        inputActive={activeCell === 4 && activeRow === rowIndex}
                        onChange={(e) => {
                          onQtyChange(e, rowIndex);
                        }}
                        setActiveRow={setActiveRow}
                        setActiveCell={() => setActiveCell(4)}
                        handleKeyPress={(e: any) => {
                          handleKeyPress(e, rowIndex);
                        }}
                      />
                    )}
                  </td>
                  <td className="create-order-workbook-table-grey-text">
                    {row?.total ? getFormattedAmount(row?.total) : ''}
                  </td>
                  <td className="create-order-workbook-table-delete">
                    {row?.isLoading ? (
                      <TailSpin height={20} width={20} />
                    ) : row?.productVariantId ? (
                      <ChatSVGS.Delete
                        onClick={() => onDeleteProduct(rowIndex)}
                      />
                    ) : (
                      ''
                    )}
                  </td>

                  {isDropdownOpen(rowIndex) && (
                    <CreateOrderWorkbookDropdown
                      dropdownRef={dropdownRef}
                      onSelectProduct={onSelectProduct}
                      isLoading={listProductsAPIResponse?.isLoading}
                      searchKey={searchKey}
                      total={listProductsAPIResponse?.data?.total || 0}
                      productsList={listProductsAPIResponse?.data?.products}
                      addingToCart={addToCartAPIResponse?.isLoading}
                      pvidAddingToCart={
                        addToCartAPIResponse?.originalArgs?.body?.lines?.[0]
                          ?.productVariantId
                      }
                      dataRows={dataRows}
                      activeProductItem={activeProductItem}
                    />
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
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
}: {
  initialVal: any;
  rowIndex: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => any;
  inputActive: boolean;
  setActiveRow: (val: any) => any;
  setActiveCell: () => any;
  handleKeyPress: (e: any) => any;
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
      className="create-order-workbook-table-input"
      onKeyDown={(e) => {
        if (
          (e.shiftKey && e.code === 'Tab') ||
          e.key === 'Tab' ||
          e.key === 'Enter'
        ) {
          e.preventDefault();
        }
        if (val?.length !== 0 && e.key === 'ArrowDown') {
          ref?.current?.blur();
        }
        handleKeyPress(e);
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
}: {
  initialVal: any;
  rowIndex: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => any;
  inputActive: boolean;
  setActiveRow: (val: any) => any;
  setActiveCell: () => any;
  handleKeyPress: (e: any) => any;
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
      className="create-order-workbook-table-input"
      onKeyDown={(e) => {
        if (
          (e.shiftKey && e.code === 'Tab') ||
          e.key === 'Tab' ||
          e.key === 'Enter'
        ) {
          e.preventDefault();
        }
        handleKeyPress(e);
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
