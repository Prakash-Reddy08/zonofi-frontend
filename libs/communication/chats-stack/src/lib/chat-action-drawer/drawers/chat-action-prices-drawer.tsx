import React, { useEffect, useMemo, useState } from 'react';
import { ChatDrawer } from './chat-drawer';
import {
  ChatActionNoteOption,
  ChatActionType,
  MessageType,
  SchemeTypes,
} from '@zonofi/shared';
import {
  PriceListMessageItem,
  ProductVariants,
  dispatch,
  getChatActionDrawer,
  getWorkspaceId,
  updateChatActionDrawer,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { ChatActionProductCard } from '../cards/chat-action-product-card';

interface ChatActionPricesDrawerProps {
  publishMessage: (
    type: MessageType,
    data: PriceListMessageItem[],
    text?: string
  ) => void;
  suggestions: string[];
}

const NOTE_OPTIONS: ChatActionNoteOption[] = [
  { id: '1', label: 'Order today to avail at this prices' },
  { id: '2', label: 'Order more quantity to avail offers' },
  { id: '3', label: 'Logistic charges will be applied' },
  {
    id: '4',
    label: 'Logistic and Labour charges will be applied',
  },
  { id: 'custom', label: 'Custom note' },
];

export const ChatActionPricesDrawer: React.FC<ChatActionPricesDrawerProps> = ({
  publishMessage,
  suggestions,
}) => {
  const [listOptions, setListOptions] = useState<ProductVariants[]>([]);
  const [searchKey, setSearchKey] = useState<string>('');
  const [selectedOptions, setSelectedOptions] = useState<ProductVariants[]>([]);
  const [note, setNote] = useState('');
  const workspaceId = useAppSelector(getWorkspaceId);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const [productsListAPI, productsListAPIResponse] =
    useGetProductsListMutation();

  const messageData = useMemo(() => {
    return selectedOptions.map((product) => {
      const {
        id,
        price,
        minOrderQty,
        taxCategory,
        sku,
        name,
        promotions,
        enabled,
      } = product;

      let promotion = '';
      if (promotions.length > 0) {
        const { promotionType, minQtyASC, freeQtyASC, discount } =
          promotions[0];
        if (promotionType === SchemeTypes.BUYXGETY) {
          promotion = `Order ${minQtyASC} quantity and get ${freeQtyASC} free`;
        } else {
          promotion = `Order ${minQtyASC} quantity, get ${discount}% off`;
        }
      }

      return {
        id,
        price,
        minOrderQty,
        taxCategory: taxCategory.name,
        sku,
        name,
        promotion,
        isActive: enabled,
      };
    });
  }, [selectedOptions]);

  const updatePrice = (productId: number, newPrice: string) => {
    setSelectedOptions(
      selectedOptions?.map((product) => {
        if (product?.id === productId) {
          return {
            ...product,
            price: Number((Number(newPrice) * 100)?.toFixed(2)),
          };
        } else {
          return product;
        }
      })
    );
  };

  const onCheckUnCheck = (item: ProductVariants) => {
    console.log(item);
    if (selectedOptions?.find((i) => i?.id === item?.id)) {
      setSelectedOptions((prevState) => {
        return [...(prevState?.filter((i) => i?.id !== item?.id) || [])];
      });
    } else {
      setSelectedOptions((prevState) => {
        return [...prevState, item];
      });
    }
  };

  useEffect(() => {
    if (actionDrawer?.open) {
      productsListAPI({
        workspaceId: workspaceId,
        params: {},
        body: {
          searchKey: searchKey,
        },
      });
    }
  }, [actionDrawer?.open, searchKey]);

  useEffect(() => {
    if (productsListAPIResponse?.isSuccess && productsListAPIResponse?.data) {
      const productsData = productsListAPIResponse?.data?.products?.map(
        ({ productVariants }) => productVariants[0]
      );
      setListOptions(productsData);
    }
  }, [productsListAPIResponse]);

  const onClosePriceDrawer = () => {
    setSelectedOptions([]);
    setNote('');
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.SEND_PRICES,
        suggestions: [],
        orderId: null,
        customerId: undefined,
        timetoken: '',
      })
    );
  };

  return (
    <ChatDrawer
      isOpen={actionDrawer?.open}
      onCloseDrawer={onClosePriceDrawer}
      search={{
        searchKey,
        onSearch: (text) => setSearchKey(text),
        placeholder: 'Search SKU, Product Name',
        suggestions: suggestions,
      }}
      headingText={actionDrawer?.type}
      list={listOptions}
      selectedOptions={selectedOptions}
      renderItem={(item, isSelected, isReview) => (
        <ChatActionProductCard
          product={item}
          isSelected={isSelected}
          onCheckUnCheck={onCheckUnCheck}
          isReview={isReview}
          updatePrice={updatePrice}
        />
      )}
      noteOptions={NOTE_OPTIONS}
      actionNote={note}
      setActionNote={setNote}
      publishMessage={() =>
        publishMessage(MessageType.PRICE_LIST, messageData, note)
      }
      isLoading={productsListAPIResponse?.isLoading}
      emptyStateMessage={'No products to list'}
    />
  );
};
