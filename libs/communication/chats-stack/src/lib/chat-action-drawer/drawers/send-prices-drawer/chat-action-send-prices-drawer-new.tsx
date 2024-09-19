import React, { useContext, useState } from 'react';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import {
  Cfa,
  MultiToastType,
  PriceListMessageItem,
  ProductVariants,
  actionToastContent,
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  getUserInviteId,
  getWorkspace,
  getWorkspaceId,
  updateActionToastData,
  useAppSelector,
  useLazySearchCustomerQuery,
  usePriceListSearchMutation,
  usePublishToBotMutation,
} from '@zonofi/seller-rtk-store';
import uuid from 'react-native-uuid';

import { DrawerWrapperNew } from '@zonofi/ui-components';
import SendPriceListHeader from './components/send-price-list-header';
import SendPriceListTable from './components/send-price-list-table';
import SendPriceListFooter from './components/send-price-list-footer';
import { AdditionalSettingsModal } from './components/additional-settings-modal';
import './chat-action-send-price-list-drawer.scss';
import { SendPriceListConfigurationBody } from './components/send-price-list-configuration-body';
import moment from 'moment';
import { MessageType } from '@zonofi/common';
import {
  PriceListItemForPayload,
  useSendPriceListDataHook,
} from '../../../data-hooks';
import Checkbox from '@mui/material/Checkbox';
import { Drawer } from '@mui/material';
import { SearchAndAddProductsDrawer } from './search-and-add-products-drawer/search-and-add-products-drawer';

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
  const [currentStep, setCurrentStep] = useState(0);
  const [searchAndAddProductsDrawerOpen, setSearchAndAddProductsDrawerOpen] =
    useState(false);
  const [expiryDate, setExpiryDate] = useState<any>('');
  const [notes, setNotes] = React.useState('');

  const [postBotMessage, postBotMessageAPIResponse] = usePublishToBotMutation();
  const [searchPriceListAPI, searchPriceListAPIResponse] =
    usePriceListSearchMutation();
  const [isAddditionalSettingsModalOpen, setIsAdditionalSettingsModalOpen] =
    useState(false);

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { theme } = useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId, customerId } = currentChannel || {};
  const [selectedOption, setSelectedOption] = useState<string[]>([]);
  const [isGlobal, setIsGlobal] = React.useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [addedPriceListItems, setAddedPriceListItems] = useState<
    PriceListItemForPayload[]
  >([]);

  const onCloseActionDrawer = () => {
    // setAddProductsDrawerOpen(true);
    setCurrentStep(0);
    setAddedPriceListItems([]);
    setIsGlobal(false);
    setNotes('');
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

  React.useEffect(() => {
    searchPriceListAPI({
      customerId: currentChannel?.customerId || '',
      sellerWorkspaceId: currentChannel?.sellerWorkspaceId || workspaceId,
    });
  }, []);

  React.useEffect(() => {
    if (
      searchPriceListAPIResponse?.isSuccess &&
      (searchPriceListAPIResponse?.data?.priceList?.exclusivePriceListId ||
        searchPriceListAPIResponse?.data?.priceList?.globalPriceListId)
    ) {
      const data = searchPriceListAPIResponse?.data?.products?.map((item) => {
        return {
          productVariantId: item.productVariants[0]?.id,
          name: item.productVariants[0]?.name,
          ptr: item.productVariants[0]?.PTR / 100,
          pts: item.productVariants[0]?.price / 100,
          sku: item.productVariants[0]?.sku,
          cfas: item.productVariants[0]?.cfas,
          newPrice: item.productVariants[0]?.price / 100,
          isModified: false,
        };
      });
      setAddedPriceListItems(data);
    }
  }, [searchPriceListAPIResponse]);

  React.useEffect(() => {
    if (postBotMessageAPIResponse.isSuccess) {
      const actionToastContentData = actionToastContent({
        actionPerformed: 'sent',
        entity: 'price list',
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description: actionToastContentData.description,
          type: MultiToastType.SUCCESS,
        })
      );
      onCloseActionDrawer();
    }
  }, [postBotMessageAPIResponse]);
  return (
    <DrawerWrapperNew onClose={onCloseActionDrawer} open={actionDrawer?.open}>
      <div
        className="chat-drawer-main"
        style={{ overflow: 'hidden', backgroundColor: '#ecf0f4' }}
      >
        <SendPriceListHeader
          priceStateData={priceStateData}
          onChange={onChange}
          onCloseActionDrawer={onCloseActionDrawer}
          currentStep={currentStep}
          setCurrentStep={setCurrentStep}
          setSearchAndAddProductsDrawerOpen={setSearchAndAddProductsDrawerOpen}
        />
        {
          <div className="info">
            <Checkbox
              value={isGlobal}
              onChange={(e) => setIsGlobal(e.target.checked)}
              style={{ borderColor: '#DBE9FF' }}
              sx={{ borderColor: '#DBE9FF', width: 20, height: 20 }}
            />
            <span
              style={{
                ...theme.fontConfig.regular,
                color: '#002966',
                fontSize: '12px',
              }}
            >
              Currently Prices are exclusive to
              <strong style={{ marginLeft: 4, marginRight: 4 }}>
                {currentChannel?.customerName}.
              </strong>
              Please check the box if you want to update for all customers
            </span>
          </div>
        }
        <div
          className="contents"
          style={{
            padding: '16px 24px 0px 24px',
            margin: '0px',
            background: 'white',
          }}
        >
          <SendPriceListTable
            selectedOption={selectedOption}
            setSelectedOption={setSelectedOption}
            addedPriceListItems={addedPriceListItems}
            setAddedPriceListItems={setAddedPriceListItems}
            searchPriceListAPI={searchPriceListAPI}
            searchPriceListAPIResponse={searchPriceListAPIResponse}
          />
          <AdditionalSettingsModal
            isAdditionalSettingsModalOpen={isAddditionalSettingsModalOpen}
            setIsAdditionalSettingsModalOpen={setIsAdditionalSettingsModalOpen}
          />
          <SendPriceListFooter
            numberOfSelectedProducts={addedPriceListItems?.length}
            onContinue={() => {
              setIsAdditionalSettingsModalOpen(true);
              currentStep < 2 && setCurrentStep(currentStep + 1);

              // if (currentStep === 2) {
              //   let cfaIdsData: string[] = [];
              //   if (
              //     searchPriceListAPIResponse?.data?.priceList?.cfas?.length > 0
              //   ) {
              //     cfaIdsData =
              //       searchPriceListAPIResponse?.data?.priceList?.cfas.map(
              //         (item) => item.id
              //       );
              //   } else {
              //     selectedPriceListItem.forEach((item) => {
              //       const cfaIds = item.cfas.map((cfa) => cfa.cfaId);
              //       cfaIdsData = cfaIdsData.concat(cfaIds);
              //     });
              //   }
              //   cfaIdsData = cfaIdsData.filter(
              //     (item, index) => cfaIdsData.indexOf(item) === index
              //   );
              //   const formData = new FormData();

              //   const newPriceListItems = selectedPriceListItem.map((item) => {
              //     const newItem = {
              //       productVariantId: item?.productVariantId,
              //       name: item?.name,
              //       ptr: item?.ptr,
              //       pts: item?.pts,
              //       sku: item?.sku,
              //     };
              //     return newItem;
              //   });
              //   formData.append(
              //     'activity',
              //     JSON.stringify({
              //       type: 'send_price_list',
              //       intent: 'price_list',
              //       conversation: { id: uuid.v4() },
              //       channelId: currentChannel?.id,
              //       inviteId: currentChannel?.customerId,
              //       workspaceId: sellerWorkspaceId,
              //       sellerInviteId: userInviteId,
              //       text: 'send PriceList Request',
              //       sendPriceListRequest: {
              //         startDate: moment().format('YYYY-MM-DD'),
              //         endDate: expiryDate
              //           ? expiryDate.format('YYYY-MM-DD')
              //           : null,
              //         instructions: notes,

              //         globalPriceListId:
              //           searchPriceListAPIResponse?.data?.priceList
              //             ?.globalPriceListId,
              //         exclusivePriceListId:
              //           searchPriceListAPIResponse?.data?.priceList
              //             ?.exclusivePriceListId,
              //         inviteId: currentChannel?.customerId,
              //         cfaIds: cfaIdsData,
              //         priceListItems: newPriceListItems,
              //         isGlobal: isGlobal,
              //       },
              //     })
              //   );
              //   postBotMessage({
              //     sellerInviteId: userInviteId,
              //     body: { formData, sellerWorkspaceId },
              //   });
              // }
            }}
          />
        </div>
      </div>
      <SearchAndAddProductsDrawer
        open={searchAndAddProductsDrawerOpen}
        onClose={() => {
          setSearchAndAddProductsDrawerOpen(false);
        }}
      />
    </DrawerWrapperNew>
  );
};
