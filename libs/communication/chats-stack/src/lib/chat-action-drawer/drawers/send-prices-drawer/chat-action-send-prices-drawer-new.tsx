import React, { useContext, useState } from 'react';
import { ThemeContext } from '@zonofi/shared';
import {
  MessageType,
  PriceListMessageItem,
  ProductVariants,
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

import { DrawerWrapperNew } from '@zonofi/ui-components';
import SendPriceListHeader from './components/send-price-list-header';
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

const initialState = {
  activeStep: 'Select Products',
  totalSelectedItem: 0,
};

export const ChatActionSendPriceListDrawer: React.FC<
  ChatActionPricesDrawerProps
> = ({ publishMessage, suggestions }) => {
  const [priceStateData, setPriceState] = useState(initialState);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { theme } = useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId, customerId } = currentChannel || {};
    const [selectedOption, setSelectedOption] = useState<string[]>([]);


  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
  };

  const onChange = (key: string, value: any) => {
    setPriceState((prevState) => {
      return {
        ...prevState,
        [key]: value,
      };
    });
  };

  return (
    <DrawerWrapperNew onClose={onCloseActionDrawer} open={actionDrawer?.open}>
      <div className="chat-drawer-main" style={{ overflow: 'hidden' }}>
        <SendPriceListHeader
          priceStateData={priceStateData}
          onChange={onChange}
        />
        <SendPriceListTable
          priceStateData={priceStateData}
          onChange={onChange}
          selectedOption={selectedOption}
          setSelectedOption={setSelectedOption}
        />
        {selectedOption?.length > 0 && (
          <SendPriceListFooter
            numberOfSelectedProducts={selectedOption?.length}
          />
        )}
      </div>
    </DrawerWrapperNew>
  );
};
