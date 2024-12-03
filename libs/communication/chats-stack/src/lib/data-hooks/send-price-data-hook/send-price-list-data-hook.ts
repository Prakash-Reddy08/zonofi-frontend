import { useState, useEffect, useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import {
  Asset,
  CategoryFilterItem,
  Cfa,
  MultiToastType,
  actionToastContent,
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  getUserInviteId,
  getWorkspaceId,
  updateActionToastData,
  useAppSelector,
  usePriceListSearchMutation,
  usePublishToBotMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import uuid from 'react-native-uuid';

export interface PriceListItemForPayload {
  productVariantId: number;
  name: string;
  ptr: number;
  newPrice: number;
  pts: number;
  cfas: Cfa[];
  sku: string;
  isModified: boolean;
  categories?: CategoryFilterItem[];
  assets?: Asset[];
}

// Define the return type for the custom hook
interface UseChatActionSendPriceListReturn {
  currentStep: number;
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
  searchAndAddProductsDrawerOpen: boolean;
  setSearchAndAddProductsDrawerOpen: React.Dispatch<
    React.SetStateAction<boolean>
  >;
  expiryDate: any;
  setExpiryDate: React.Dispatch<React.SetStateAction<any>>;
  notes: string;
  setNotes: React.Dispatch<React.SetStateAction<string>>;
  isAdditionalSettingsModalOpen: boolean;
  setIsAdditionalSettingsModalOpen: React.Dispatch<
    React.SetStateAction<boolean>
  >;
  selectedOption: string[];
  setSelectedOption: React.Dispatch<React.SetStateAction<string[]>>;
  isGlobal: boolean;
  setIsGlobal: React.Dispatch<React.SetStateAction<boolean>>;
  addedPriceListItems: PriceListItemForPayload[];
  setAddedPriceListItems: React.Dispatch<
    React.SetStateAction<PriceListItemForPayload[]>
  >;
  theme: any; // Replace 'any' with the actual theme type if available
  actionDrawer: any; // Replace 'any' with the actual actionDrawer type
  currentChannel: any; // Replace 'any' with the actual currentChannel type
  searchPriceListAPI: any; // Replace 'any' with the actual searchPriceListAPI type
  searchPriceListAPIResponse: any; // Replace 'any' with the actual searchPriceListAPIResponse type
  onCloseActionDrawer: () => void;
  onSendPriceList: () => void;
}
export const useChatActionSendPriceList =
  (): UseChatActionSendPriceListReturn => {
    const [currentStep, setCurrentStep] = useState(0);
    const [searchAndAddProductsDrawerOpen, setSearchAndAddProductsDrawerOpen] =
      useState(false);
    const [expiryDate, setExpiryDate] = useState<any>('');
    const [notes, setNotes] = useState('');
    const [isAdditionalSettingsModalOpen, setIsAdditionalSettingsModalOpen] =
      useState(false);
    const [selectedOption, setSelectedOption] = useState<string[]>([]);
    const [isGlobal, setIsGlobal] = useState(false);
    const [addedPriceListItems, setAddedPriceListItems] = useState<
      PriceListItemForPayload[]
    >([]);

    const { theme } = useContext(ThemeContext);
    const actionDrawer = useAppSelector(getChatActionDrawer);
    const currentChannel = useAppSelector(getCurrentChannel);
    const workspaceId = useAppSelector(getWorkspaceId);
    const userInviteId = useAppSelector(getUserInviteId);
    const sellerWorkspaceId = useAppSelector(getWorkspaceId);

    const [postBotMessage, postBotMessageAPIResponse] =
      usePublishToBotMutation();
    const [searchPriceListAPI, searchPriceListAPIResponse] =
      usePriceListSearchMutation();

    const onCloseActionDrawer = () => {
      setCurrentStep(0);
      setAddedPriceListItems([]);
      setIsGlobal(false);
      setNotes('');
      dispatch(closeChatActionDrawer());
    };

    useEffect(() => {
      searchPriceListAPI({
        customerId: currentChannel?.customerId || '',
        sellerWorkspaceId: currentChannel?.sellerWorkspaceId || workspaceId,
      });
    }, []);

    useEffect(() => {
      if (
        searchPriceListAPIResponse?.isSuccess &&
        (searchPriceListAPIResponse?.data?.priceList?.exclusivePriceListId ||
          searchPriceListAPIResponse?.data?.priceList?.globalPriceListId)
      ) {
        const data = searchPriceListAPIResponse?.data?.products?.map(
          (item) => ({
            productVariantId: item.productVariants[0]?.id,
            name: item.productVariants[0]?.name,
            ptr: item.productVariants[0]?.PTR / 100,
            pts: item.productVariants[0]?.price / 100,
            sku: item.productVariants[0]?.sku,
            cfas: item.productVariants[0]?.cfas,
            newPrice: item.productVariants[0]?.price / 100,
            isModified: false,
            assets: item.productVariants[0]?.assets,
            // categories: item.productVariants[0]?.categories,
          })
        );
        setAddedPriceListItems(data);
      }
    }, [searchPriceListAPIResponse]);

    useEffect(() => {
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

    const onSendPriceList = () => {
      const isChannel = !currentChannel?.type?.includes('TH');
      let cfaIdsData: string[] = [];
      if (
        searchPriceListAPIResponse?.data?.priceList?.cfas?.length &&
        searchPriceListAPIResponse?.data?.priceList?.cfas?.length > 0
      ) {
        cfaIdsData = searchPriceListAPIResponse?.data?.priceList?.cfas.map(
          (item) => item.id
        );
      } else {
        addedPriceListItems.forEach((item) => {
          const cfaIds = item.cfas.map((cfa) => cfa.cfaId);
          cfaIdsData = cfaIdsData.concat(cfaIds);
        });
      }
      cfaIdsData = cfaIdsData.filter(
        (item, index) => cfaIdsData.indexOf(item) === index
      );
      const formData = new FormData();

      const newPriceListItems = addedPriceListItems.map((item) => ({
        productVariantId: item?.productVariantId,
        name: item?.name,
        ptr: item?.ptr,
        pts: item?.newPrice,
        sku: item?.sku,
      }));

      formData.append(
        'activity',
        JSON.stringify({
          type: 'send_price_list',
          intent: 'price_list',
          conversation: { id: uuid.v4() },
          channelId: currentChannel?.id,
          inviteId: currentChannel?.customerId,
          workspaceId: sellerWorkspaceId,
          sellerInviteId: userInviteId,
          text: 'send PriceList Request',
          sendPriceListRequest: {
            startDate: moment().format('YYYY-MM-DD'),
            endDate: expiryDate ? expiryDate : null,
            instructions: notes,
            globalPriceListId:
              searchPriceListAPIResponse?.data?.priceList?.globalPriceListId,
            exclusivePriceListId:
              searchPriceListAPIResponse?.data?.priceList?.exclusivePriceListId,
            inviteId: currentChannel?.customerId,
            cfaIds: cfaIdsData,
            priceListItems: newPriceListItems,
            isGlobal: isGlobal,
            updateAvailablePriceList: isGlobal,
          },
        })
      );
      setIsAdditionalSettingsModalOpen(false);

      postBotMessage({
        sellerInviteId: userInviteId,
        body: { formData, sellerWorkspaceId },
      });
    };

    return {
      currentStep,
      setCurrentStep,
      searchAndAddProductsDrawerOpen,
      setSearchAndAddProductsDrawerOpen,
      expiryDate,
      setExpiryDate,
      notes,
      setNotes,
      isAdditionalSettingsModalOpen,
      setIsAdditionalSettingsModalOpen,
      selectedOption,
      setSelectedOption,
      isGlobal,
      setIsGlobal,
      addedPriceListItems,
      setAddedPriceListItems,
      theme,
      actionDrawer,
      currentChannel,
      searchPriceListAPI,
      searchPriceListAPIResponse,
      onCloseActionDrawer,
      onSendPriceList,
    };
  };
