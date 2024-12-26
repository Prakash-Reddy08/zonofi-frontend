import React, { useEffect, useState } from 'react';
import './create-order-workbook.scss';
import { TailSpin } from 'react-loader-spinner';
import {
  Product,
  getWorkspaceId,
  useAppSelector,
  useEditOrderMutation,
  useGetProductsListMutation,
  useLazyListCartQuery,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';
import { highlight } from '@zonofi/shared';
import Parser from 'html-react-parser';
import { ChatSVGS } from '@zonofi/chats-common';

interface RowItem {
  productTitle: string;
  price: any;
  discount: any;
  qty: any;
  total: any;
  action: any;
  productVariantId: any;
}

export const CreateOrderWorkbook: React.FC = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [showKeys, setShowKeys] = useState(true);
  const [searchKey, setSearchKey] = useState('');
  const [activeCell, setActiveCell] = useState<number>();
  const [activeRow, setActiveRow] = useState<number>();
  const [dataRows, setDataRows] = useState<RowItem[]>();

  const [listProductsAPI, listProductsAPIResponse] =
    useGetProductsListMutation();
  const [addToCartAPI, addToCartAPIResponse] =
    useUpdateActiveOrderItemMutation();
  const [editOrder, editOrderResponse] = useEditOrderMutation();
  const [getCartAPI, getCartAPIResponse] = useLazyListCartQuery();

  const onChangeValue = (name: string, value: string, rowIndex: number) => {
    setDataRows((prevState) => {
      return prevState?.map((i, index) => {
        if (index === rowIndex) {
          return {
            ...i,
            [name]: value,
          };
        }
        return i;
      });
    });
  };

  const onSelectProduct = async (selectedProduct: Product) => {
    if (selectedProduct?.productVariants?.[0]?.productVariantId) {
      await addToCartAPI({
        body: {
          customerId: '7d4595be-cbae-4a18-aec6-16706cf0034c',
          sellerWorkspaceId: workspaceId,
          source: 'whatsapp',
          lines: [
            {
              productVariantId:
                selectedProduct?.productVariants?.[0]?.productVariantId,
              quantity: selectedProduct?.productVariants?.[0]?.minOrderQty,
              operator: 'add',
            },
          ],
        },
        sellerWorkspaceId: workspaceId,
      })
        ?.unwrap()
        ?.then((res) => {
          const itemAddedToCart = res?.orders?.[0]?.orderLine?.find(
            (i) =>
              i?.productVariantId ===
              selectedProduct?.productVariants?.[0]?.productVariantId
          );
          if (itemAddedToCart) {
            setDataRows((prevState) => {
              return prevState?.map((rowItem, jindex) => {
                if (activeRow === jindex) {
                  return {
                    ...rowItem,
                    productTitle: itemAddedToCart?.skuName,
                    price: Number(itemAddedToCart?.unitPrice),
                    discount: '',
                    qty: itemAddedToCart?.quantity,
                    total: Number(itemAddedToCart?.discountedLinePrice),
                    productVariantId: itemAddedToCart?.productVariantId,
                  };
                }
                return rowItem;
              });
            });
            setActiveRow(-1);
            setActiveCell(-1);
            setSearchKey('');
          }
        });
    }
  };

  const onDelete = (rowIndex: number) => {
    const productVariantId = dataRows?.[rowIndex]?.productVariantId;
    editOrder({
      workspaceId: workspaceId,
      body: {
        customerId: '7d4595be-cbae-4a18-aec6-16706cf0034c',
        lines: [
          {
            quantity: 0,
            productVariantId: productVariantId,
          },
        ],
        orderId: addToCartAPIResponse?.data?.orders?.[0]?.orderLine
          ?.find((i) => i?.productVariantId === productVariantId)
          ?.orderId?.toString(),
      },
    });
  };

  useEffect(() => {
    if (searchKey?.length !== 0) {
      listProductsAPI({
        workspaceId,
        params: {
          customerId: '7d4595be-cbae-4a18-aec6-16706cf0034c',
          pageNo: 1,
          pageSize: 40,
        },
        body: {
          searchKey: searchKey,
          sortDirection: 'ASC',
        },
      });
    }
  }, [searchKey]);

  useEffect(() => {
    setDataRows(() => {
      return Array.from(Array(30).keys()).map((i, index) => {
        return {
          productTitle: '',
          price: '',
          discount: '',
          qty: '',
          total: '',
          action: '',
          productVariantId: undefined,
        };
      });
    });
  }, []);

  useEffect(() => {
    if (workspaceId) {
      getCartAPI({
        workspaceId,
        body: {
          customerId: '7d4595be-cbae-4a18-aec6-16706cf0034c',
          includeActiveOrders: true,
          includeSummary: false,
          importSource: 'whatsapp',
        },
      });
    }
  }, [workspaceId]);

  useEffect(() => {
    if (getCartAPIResponse?.isSuccess) {
      const manualOrder = getCartAPIResponse?.data?.files?.filter(
        (i) => i?.importSource === 'manual'
      )?.[0];
      const whatsappOrder = getCartAPIResponse?.data?.files?.filter(
        (i) => i?.importSource === 'whatsapp'
      )?.[0];
      if (whatsappOrder && whatsappOrder?.lines) {
        const lines = whatsappOrder?.lines?.map((line) => {
          return {
            productTitle: line?.product?.description || '',
            price: line?.discountedUnitPrice,
            discount: '',
            qty: line?.quantity,
            total: line?.discountedLinePrice,
            action: '',
            productVariantId: line?.productVariantId,
          };
        });
        setDataRows((prevState) => {
          return [...lines, ...(prevState ? [...prevState] : [])];
        });
      }
    }
  }, [getCartAPIResponse]);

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
                                        <span>Buy 30 Get 1</span>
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
