import React, { useEffect, useMemo, useState } from 'react';
import { ChatDrawer } from './chat-drawer';
import { ChatActionType, ThemeContext } from '@zonofi/shared';
import {
  getWorkspaceId,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { ChatActionProductCard } from './chat-action-product-card';

interface ActionDrawer {
  open: boolean;
  type: ChatActionType;
  subHeading: string | any;
}

interface ChatActionDrawerProps {
  actionDrawer: ActionDrawer;
  onCloseDrawer: any;
}

export const ChatActionDrawer: React.FC<ChatActionDrawerProps> = ({
  actionDrawer,
  onCloseDrawer,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const [listOptions, setListOptions] = useState<any[]>([]);
  const [showFooter, setShowFooter] = useState<boolean>(false);
  const [searchKey, setSearchKey] = useState<string>('');
  const [selectedOptions, setSelectedOptions] = useState([]);

  const workspaceId = useAppSelector(getWorkspaceId);

  const [productsListAPI, productsListAPIResponse] =
    useGetProductsListMutation();

  const renderItemCards = () => {
    if (actionDrawer?.type === ChatActionType.SEND_PRICES) {
      return (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {listOptions?.map((item) => {
            return <ChatActionProductCard product={item} />;
          })}
        </div>
      );
    }
    return <></>;
  };

  const renderFooter = () => {
    return (
      <div>
        <div></div>
      </div>
    );
  };

  const onSearch = (searchKey: string) => {
    console.log('searchKey: ', searchKey);
    setSearchKey(searchKey);
  };

  useEffect(() => {
    if (actionDrawer?.open) {
      if (actionDrawer?.type === ChatActionType.SEND_PRICES) {
        productsListAPI({
          workspaceId: workspaceId,
          params: undefined,
          body: {
            searchKey: searchKey,
          },
        });
      }
    }
  }, [actionDrawer?.open, searchKey]);

  useEffect(() => {
    if (productsListAPIResponse?.isSuccess && productsListAPIResponse?.data) {
      setListOptions(productsListAPIResponse?.data?.products);
    }
  }, [productsListAPIResponse]);

  return (
    <ChatDrawer
      isOpen={actionDrawer?.open}
      onCloseDrawer={onCloseDrawer}
      headingText={actionDrawer?.type}
      subHeadingText={actionDrawer?.subHeading}
      isLoading={productsListAPIResponse?.isLoading}
      onSearch={onSearch}
      renderItemCards={renderItemCards}
      showFooter={showFooter}
      footerCard={renderFooter}
    />
  );
};
