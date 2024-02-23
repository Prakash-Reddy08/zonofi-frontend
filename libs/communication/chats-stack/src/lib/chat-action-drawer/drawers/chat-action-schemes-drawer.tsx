import React, { useEffect, useMemo, useState } from 'react';
import { ChatDrawer } from './chat-drawer';
import {
  ActionDrawer,
  ChatActionNoteOption,
  MessageType,
  SchemeTypes,
} from '@zonofi/shared';
import {
  SchemeListMessage,
  getWorkspaceId,
  useAppSelector,
  Scheme,
  useGetAllSchemesMutation,
} from '@zonofi/seller-rtk-store';
import { ChatActionSchemeCard } from '../cards/chat-action-scheme-card';

interface ChatActionSchemesDrawerProps {
  actionDrawer: ActionDrawer;
  onCloseDrawer: () => void;
  publishMessage: (
    type: MessageType,
    data: SchemeListMessage[],
    text?: string
  ) => void;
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

export const ChatActionSchemesDrawer: React.FC<
  ChatActionSchemesDrawerProps
> = ({ actionDrawer, onCloseDrawer, publishMessage }) => {
  const [listOptions, setListOptions] = useState<Scheme[]>([]);
  const [searchKey, setSearchKey] = useState<string>('');
  const [selectedOptions, setSelectedOptions] = useState<Scheme[]>([]);
  const [note, setNote] = useState('');
  const workspaceId = useAppSelector(getWorkspaceId);

  const [schemesListAPI, schemesListAPIResponse] = useGetAllSchemesMutation();

  const messageData = useMemo(() => {
    return selectedOptions.map((product) => {
      const { id, pts, title, sku, minimumQty } = product;
      return {
        id,
        pts,
        title,
        sku,
        minimumQty,
      };
    });
  }, [selectedOptions]);

  const updatePrice = (schemeId: number, newPrice: string) => {
    setSelectedOptions(
      selectedOptions?.map((scheme) => {
        if (scheme?.id === schemeId) {
          return {
            ...scheme,
            pts: Number((Number(newPrice) * 100)?.toFixed(2)),
          };
        } else {
          return scheme;
        }
      })
    );
  };

  const onCheckUnCheck = (item: Scheme) => {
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
      schemesListAPI({
        principalWorkspaceId: workspaceId,
        params: {
          searchKey: searchKey,
        },
      });
    }
  }, [actionDrawer?.open, searchKey]);

  useEffect(() => {
    if (schemesListAPIResponse?.isSuccess && schemesListAPIResponse?.data) {
      setListOptions(schemesListAPIResponse?.data?.promotions);
    }
  }, [schemesListAPIResponse]);

  const onClosePriceDrawer = () => {
    setSelectedOptions([]);
    onCloseDrawer();
    setNote('');
  };

  return (
    <ChatDrawer
      isOpen={actionDrawer?.open}
      onCloseDrawer={onClosePriceDrawer}
      search={{
        searchKey,
        onSearch: (text) => setSearchKey(text),
        placeholder: 'Search SKU, Product Name',
        suggestions: [],
      }}
      headingText={actionDrawer?.type}
      list={listOptions}
      selectedOptions={selectedOptions}
      renderItem={(item, isSelected, isReview) => (
        <ChatActionSchemeCard
          scheme={item}
          isSelected={isSelected}
          onCheckUnCheck={onCheckUnCheck}
          isReview={isReview}
          updatePrice={updatePrice}
        />
      )}
      noteOptions={NOTE_OPTIONS}
      actionNote={note}
      setActionNote={setNote}
      publishMessage={() => {
        publishMessage(MessageType.SCHEME_LIST, messageData, note);
        onClosePriceDrawer();
      }}
      isLoading={schemesListAPIResponse?.isLoading}
      emptyStateMessage={'No schemes to list'}
    />
  );
};
