import { useEffect, useState } from 'react';
import {
  Product,
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  useEditOrderMutation,
  useGetProductsListMutation,
  useLazyListCartQuery,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';

interface RowItem {
  productTitle: string;
  price: any;
  discount: any;
  qty: number;
  total: any;
  action: any;
  productVariantId: any;
}

export const useCreateOrderWorkbook = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentChannel = useAppSelector(getCurrentChannel);

  const [showKeys, setShowKeys] = useState(false);
  const [searchKey, setSearchKey] = useState('');
  const [activeCell, setActiveCell] = useState<number>(1);
  const [activeRow, setActiveRow] = useState<number>(0);
  const [dataRows, setDataRows] = useState<RowItem[]>([]);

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
          customerId:
            currentChannel?.customerId ||
            '138f2033-c749-49e4-9bb9-2b6d31921528',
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
        customerId:
          currentChannel?.customerId || '138f2033-c749-49e4-9bb9-2b6d31921528',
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

  const onProductTitleChange = (
    onChangeEvent: React.ChangeEvent<HTMLInputElement>,
    rowIndex: number
  ) => {
    onChangeValue('productTitle', onChangeEvent?.target?.value, rowIndex);
    setSearchKey(onChangeEvent?.target?.value);
  };

  const onQtyChange = (
    onChangeEvent: React.ChangeEvent<HTMLInputElement>,
    rowIndex: number
  ) => {
    onChangeValue('qty', onChangeEvent?.target?.value, rowIndex);
    setSearchKey(onChangeEvent?.target?.value);
  };

  const handleKeyPress = (
    onKeyDownEvent: React.KeyboardEvent<HTMLInputElement>,
    rowIndex: number
  ) => {
    if (onKeyDownEvent.key === 'Escape') {
      onKeyDownEvent.preventDefault();
      setActiveRow(-1);
      setActiveCell(-1);
      return;
    } else if (onKeyDownEvent.key === 'ArrowRight') {
      onKeyDownEvent.preventDefault();
      if (dataRows?.[rowIndex]?.productVariantId) {
        setActiveCell(4);
      }
      return;
    } else if (onKeyDownEvent.key === 'ArrowLeft') {
      onKeyDownEvent.preventDefault();
      setActiveCell(1);
      return;
    } else if (onKeyDownEvent.key === 'ArrowUp') {
      onKeyDownEvent.preventDefault();
      if (activeRow === 0) {
        return;
      }
      const nextIndex = activeRow - 1;
      setActiveRow(nextIndex);
    } else if (onKeyDownEvent.key === 'ArrowDown') {
      onKeyDownEvent.preventDefault();
      if (activeRow === dataRows?.length - 1) {
        return;
      }
      const nextIndex = activeRow + 1;
      if (isEmpty(dataRows?.[nextIndex]?.productVariantId)) {
        setActiveCell(1);
      }
      setActiveRow(nextIndex);
    }
  };

  useEffect(() => {
    if (searchKey?.length !== 0) {
      listProductsAPI({
        workspaceId,
        params: {
          customerId:
            currentChannel?.customerId ||
            '138f2033-c749-49e4-9bb9-2b6d31921528',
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
          qty: 0,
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
          customerId:
            currentChannel?.customerId ||
            '138f2033-c749-49e4-9bb9-2b6d31921528',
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

  console.log('activeRow: ', activeRow);
  console.log('activeCell: ', activeCell);

  return {
    showKeys,
    setShowKeys,
    searchKey,
    setSearchKey,
    activeCell,
    setActiveCell,
    activeRow,
    setActiveRow,
    dataRows,
    setDataRows,
    onChangeValue,
    onSelectProduct,
    onDelete,
    listProductsAPIResponse,
    addToCartAPIResponse,
    handleKeyPress,
    onProductTitleChange,
    onQtyChange,
  };
};
