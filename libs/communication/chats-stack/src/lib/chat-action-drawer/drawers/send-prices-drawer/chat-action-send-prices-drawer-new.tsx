import React, {
  KeyboardEvent,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  AllInclusiveTable,
  SHARED_SVGS,
  ScreenStepper,
  TableSkeleton,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import {
  MessageType,
  ChatActionViewVariant,
  PriceListMessageItem,
  ProductVariants,
  closeChatActionDrawer,
  SchemeTypes,
  dispatch,
  getAppliedFilters,
  getChatActionDrawer,
  getConfigByTableKey,
  getCurrentChannel,
  getPaginationKey,
  getWorkspaceId,
  updatePaginationKey,
  useAppSelector,
  useGetProductsListMutation,
  ListInputItemOptions,
  useGetCfaProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { isEmpty, isNaN } from 'lodash';
import { getFormattedAmount } from '@zonofi/common';
import { DrawerWrapperNew } from '@zonofi/ui-components';
import { Avatar } from '../../../avatar';
import SendPriceListHeader from './components/send-price-list-header';
import SendPriceListTableHeader from './components/send-price-list-table-header';
import SendPriceListTable from './components/send-price-list-table';
import SendPriceListFooter from './components/send-price-list-footer';
import './chat-action-send-price-list-drawer.scss';

interface ProductsList extends ProductVariants {
  newPrice?: string;
}

interface ChatActionNoteOption {
  id: string;
  label: string;
}
interface ChatActionPricesDrawerProps {
  publishMessage: (
    type: MessageType,
    data: PriceListMessageItem[],
    text?: string,
    isBot?: boolean,
    onSuccess?: () => void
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

export const ChatActionSendPriceListDrawer: React.FC<
  ChatActionPricesDrawerProps
> = ({ publishMessage, suggestions }) => {
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { theme } = useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId, customerId } = currentChannel || {};

  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
  };

  return (
    // <></>
    <DrawerWrapperNew onClose={onCloseActionDrawer} open={actionDrawer?.open}>
      <div className="chat-drawer-main">
        <SendPriceListHeader />
        <SendPriceListTableHeader />
        <SendPriceListTable />
        <SendPriceListFooter />
      </div>
    </DrawerWrapperNew>
  );
};
