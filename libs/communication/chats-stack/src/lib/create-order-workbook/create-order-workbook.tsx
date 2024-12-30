import React from 'react';
import './create-order-workbook.scss';
import { TailSpin } from 'react-loader-spinner';
import { getFormattedAmount } from '@zonofi/common';
import { highlight } from '@zonofi/shared';
import Parser from 'html-react-parser';
import { ChatSVGS } from '@zonofi/chats-common';
import { useCreateOrderWorkbook } from './hooks/useCreateOrderWorkbook';

export const CreateOrderWorkbook: React.FC = () => {
  const {
    dataRows,
    showKeys,
    setShowKeys,
    activeCell,
    activeRow,
    onChangeValue,
    onDelete,
    onSelectProduct,
    searchKey,
    setActiveCell,
    setActiveRow,
    setDataRows,
    setSearchKey,
    addToCartAPIResponse,
    listProductsAPIResponse,
  } = useCreateOrderWorkbook();

  console.log('dataRows: ', dataRows);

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
                    <input
                      value={row?.productTitle}
                      className="create-order-workbook-table-input"
                      onChange={(e) => {
                        onChangeValue(
                          'productTitle',
                          e?.target?.value,
                          rowIndex
                        );
                        setSearchKey(e?.target?.value);
                      }}
                      onFocus={(e) => {
                        setActiveRow(rowIndex);
                        setActiveCell(1);
                      }}
                    />
                  </td>
                  <td className="create-order-workbook-table-grey-text">
                    {row?.price ? getFormattedAmount(row?.price) : ''}
                  </td>
                  <td>{row?.discount}</td>
                  <td>{row?.qty}</td>
                  <td className="create-order-workbook-table-grey-text">
                    {row?.total ? getFormattedAmount(row?.total) : ''}
                  </td>
                  <td className="create-order-workbook-table-delete">
                    {row?.productVariantId ? (
                      <ChatSVGS.Delete onClick={() => onDelete(rowIndex)} />
                    ) : (
                      ''
                    )}
                  </td>

                  {activeCell === 1 &&
                    activeRow === rowIndex &&
                    searchKey?.length !== 0 && (
                      <div className="create-order-workbook-table-dropdown">
                        {listProductsAPIResponse?.isLoading ? (
                          <div className="create-order-workbook-table-dropdown-loading">
                            <TailSpin height={30} width={30} />
                          </div>
                        ) : (
                          <div className="create-order-workbook-table-dropdown-result">
                            <div className="create-order-workbook-table-dropdown-result-header">
                              <span>
                                {listProductsAPIResponse?.data?.total} products
                                found
                              </span>
                              <div>
                                <span>Enter to select</span>
                              </div>
                            </div>
                            <div className="create-order-workbook-table-dropdown-result-list">
                              {listProductsAPIResponse?.data?.products?.map(
                                (item) => {
                                  const isAddingToCart =
                                    addToCartAPIResponse?.isLoading &&
                                    addToCartAPIResponse?.originalArgs?.body
                                      ?.lines?.[0]?.productVariantId ===
                                      item?.productVariants?.[0]
                                        ?.productVariantId;
                                  return (
                                    <div
                                      className={`create-order-workbook-table-dropdown-result-list-item `}
                                      onClick={() =>
                                        isAddingToCart
                                          ? {}
                                          : onSelectProduct(item)
                                      }
                                      aria-disabled={isAddingToCart}
                                    >
                                      <div className="create-order-workbook-table-dropdown-result-list-item-left">
                                        <span className="font-primary">
                                          {Parser(
                                            highlight(
                                              item?.productVariants?.[0]?.name,
                                              searchKey
                                            )
                                          )}
                                        </span>
                                        <span>{/* Buy 30 Get 1 */}</span>
                                      </div>
                                      <span className="create-order-workbook-table-dropdown-result-list-item-right">
                                        {isAddingToCart && (
                                          <TailSpin height={20} width={20} />
                                        )}
                                        {getFormattedAmount(
                                          item?.productVariants?.[0]?.price /
                                            100
                                        )}
                                      </span>
                                    </div>
                                  );
                                }
                              )}
                            </div>
                            <div></div>
                          </div>
                        )}
                      </div>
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
