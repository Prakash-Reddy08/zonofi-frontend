import {} from '@zonofi/seller-rtk-store';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  getWorkspaceId,
  useLazyGetCampaignDetailsV2Query,
  closeChatActionDrawer,
  dispatch,
  getCartSummary,
  getChatActionDrawer,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useCheckoutOrdersMutation,
  useGetCfaProductsListMutation,
  useLazyGetCartQuery,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '../../../../assets';
import { getCurrentChannel } from '@zonofi/seller-rtk-store';

export interface FormattedProduct {
  id: string;
  title: string;
  category: string[];
  price: number;
  offer: null;
  discount: null;
}

export const useChatActionCreateOrder = () => {
  const campaignId = useAppSelector(getChatActionDrawer)?.entityId || '';

  const [getCampaigDetails, getCampaigDetailsResponse] =
    useLazyGetCampaignDetailsV2Query();
  const workspaceId = useAppSelector(getWorkspaceId);
  const customerId = useAppSelector(getChatActionDrawer)?.channelId;

  const formattedProducts = React.useMemo(() => {
    if (!getCampaigDetailsResponse?.data?.data?.productVariants) return [];

    return getCampaigDetailsResponse?.data?.data?.productVariants.map(
      (product): FormattedProduct => ({
        id: product.productVariants[0]?.id.toString(),
        title: product.productVariants[0]?.name,
        category:
          product.productVariants[0]?.categories.map(
            (category) => category.categoryName
          ) || [],
        price: product.productVariants[0]?.MRP / 100,
        offer: null,
        discount: null,
      })
    );
  }, [getCampaigDetailsResponse?.data?.data?.productVariants]);

  const [tab, setTab] = React.useState(0);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const orderSummary = useAppSelector(getCartSummary);
  const isOpen = actionDrawer?.open;

  const [isSearchBoxVisible, setIsSearchBoxVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  // const [fetchProducts, fetchProductsResponse] = useGetProductsListMutation();
  const [fetchProducts, fetchProductsResponse] =
    useGetCfaProductsListMutation();

  const [checkout, checkoutResponse] = useCheckoutOrdersMutation();
  const [getCartAPI, getCartAPIResponse] = useLazyGetCartQuery();
  const [checkoutOrderAPI, checkoutOrderAPIResponse] =
    useCheckoutOrdersMutation();
  const [addItemToActiveOrder, addItemToActiveOrderResponse] =
    useUpdateActiveOrderItemMutation();
  const [removeItemFromActiveOrder, removeItemFromActiveOrderResponse] =
    useUpdateActiveOrderItemMutation();

  const orderList = formattedProducts;

  const [filteredResults, setFilteredResults] = useState(orderList);
  const [isMicrophonePopupVisible, setIsMicrophonePopupVisible] =
    useState(false);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [cartItems, setCartItems] = useState<FormattedProduct[]>([]);
  const [refreshCart, setRefreshCart] = useState(false);
  const [activeRow, setActiveRow] = useState(0);
  const [cartItemInProcess, setCartItemInProcess] =
    useState<FormattedProduct | null>(null);
  const [poFileIds, setPoFileIds] = useState<string[]>([]);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(40);

  const onCloseDrawer = () => {
    dispatch(closeChatActionDrawer());
  };
  const toggleSearchBox = () => {
    setIsSearchBoxVisible(!isSearchBoxVisible);
  };
  const toggleMicrophonePopup = () => {
    setIsMicrophonePopupVisible(!isMicrophonePopupVisible);
  };
  const closeMicrophonePopup = () => {
    setIsMicrophonePopupVisible(false);
  };

  const inputRef = useRef<HTMLInputElement>(null);

  // search
  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    if (query) {
      const results = orderList.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.category.some((cat) => cat?.toLowerCase().includes(query))
      );
      // setFilteredResults(results);
    } else {
      // setFilteredResults(orderList); // Reset to full list if query is empty
    }
  };

  // dropdown
  const handleDropdownToggle = () => {
    setIsDropdownVisible(!isDropdownVisible);
  };

  const closeDropdown = () => {
    setIsDropdownVisible(false);
  };

  // Close dropdown if clicked outside
  const dropdownRef = useRef<HTMLDivElement>(null);

  const tabs = [
    { tabName: '', tabIcon: COMMS_SVGS.OrderNotepad },
    { tabName: '', tabIcon: COMMS_SVGS.FreeProduct },
    { tabName: 'All Products', tabIcon: '' },
  ];

  const tableRefs = useRef<(HTMLTableRowElement | null)[]>([]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Tab' && !e.shiftKey) {
      e.preventDefault();
      setActiveRow((prev) =>
        prev + 1 < filteredResults.length ? prev + 1 : prev
      );
    } else if (e.key === 'Tab' && e.shiftKey) {
      e.preventDefault();
      setActiveRow((prev) => (prev > 0 ? prev - 1 : prev));
    }
  };

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const currentChannel = useAppSelector(getCurrentChannel);
  const handleAddToCart = (product: FormattedProduct) => {
    addItemToActiveOrder({
      sellerWorkspaceId: selectedPrincipal?.sellerId,
      body: {
        customerId: currentChannel?.customerId || '',
        sellerWorkspaceId: selectedPrincipal?.sellerId,
        lines: [
          {
            productVariantId: Number(product.id),
            quantity: 1,
            operator: 'add',
          },
        ],
      },
    });
    setCartItemInProcess(product);
  };

  const handleRemoveFromCart = (product: FormattedProduct) => {
    setCartItemInProcess(product);
    removeItemFromActiveOrder({
      sellerWorkspaceId: selectedPrincipal?.sellerId,
      body: {
        customerId: currentChannel?.customerId || '',
        sellerWorkspaceId: selectedPrincipal?.sellerId,
        lines: [
          {
            productVariantId: Number(product.id),
            quantity: 1,
            operator: 'remove',
          },
        ],
      },
    });
  };

  const onCheckout = () => {
    getCartAPI({
      workspaceId: selectedPrincipal?.sellerId,
      params: {
        customerId: currentChannel?.customerId || '',
        sellerWorkspaceId: selectedPrincipal?.sellerId,
      },
    })
      ?.unwrap()
      ?.then((res) => {
        let poFileIds = res?.files?.map((i) => {
          return i?.id;
        });
        if (poFileIds && poFileIds?.length !== 0) {
          checkoutOrderAPI({
            customerId: currentChannel?.customerId || '',
            sellerWorkspaceId: selectedPrincipal?.sellerId,
            poFileIds: poFileIds,
          });
        }
      });
  };

  const isCheckingOut = useMemo(() => {
    return getCartAPIResponse?.isLoading || checkoutOrderAPIResponse?.isLoading;
  }, [getCartAPIResponse, checkoutOrderAPIResponse]);

  useEffect(() => {
    if (checkoutOrderAPIResponse?.isSuccess) {
      setRefreshCart(!refreshCart);
    }
  }, [checkoutOrderAPIResponse]);

  useEffect(() => {
    getCampaigDetails({
      params: {
        campaignId,
        customerId,
        includeProducts: true,
        sellerWorkspaceId: workspaceId,
      },
      workspaceId,
    });
  }, [campaignId]);

  useEffect(() => {
    if (isSearchBoxVisible && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isSearchBoxVisible]);

  useEffect(() => {
    setFilteredResults(orderList);
  }, [orderList]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        closeDropdown();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (tableRefs.current[activeRow]) {
      tableRefs.current[activeRow]?.focus();
    }
  }, [activeRow, filteredResults]);

  useEffect(() => {
    if (addItemToActiveOrderResponse.isSuccess) {
      cartItemInProcess && setCartItems([...cartItems, cartItemInProcess]);
      setPoFileIds(
        addItemToActiveOrderResponse.data.orders?.map((order) =>
          order.pofileId.toString()
        )
      );
    }
  }, [addItemToActiveOrderResponse]);

  useEffect(() => {
    if (removeItemFromActiveOrderResponse.isSuccess) {
      setCartItems((prevCartItems) =>
        prevCartItems.filter((item) => item.id !== cartItemInProcess?.id)
      );
      setPoFileIds(
        removeItemFromActiveOrderResponse.data.orders?.map((order) =>
          order.pofileId.toString()
        )
      );
    }
  }, [removeItemFromActiveOrderResponse]);

  useEffect(() => {
    if (checkoutResponse.isSuccess) {
      dispatch(closeChatActionDrawer());
    }
  }, [checkoutResponse.isSuccess]);

  useEffect(() => {
    if (tab === 2) {
      fetchProducts({
        workspaceId: selectedPrincipal?.sellerId,
        params: {
          pageNo: 1,
          pageSize: 40,
          customerId: currentChannel?.customerId,
          // cfaIds: [data?.cfaId],
        },
        body: {
          searchKey: searchQuery,
          includeFacets: false,
          includeDivisions: false,
          includeCfas: false,
          includeCategoryCodesList: true,
          sortDirection: 'ASC',
        },
      });
    }
    if (tab === 1) {
      setFilteredResults(orderList);
    }
  }, [tab]);

  useEffect(() => {
    if (fetchProductsResponse?.isSuccess) {
      const formattedProducts: FormattedProduct[] =
        fetchProductsResponse?.data?.products?.map((product) => ({
          id: product.id.toString(),
          title: product.productVariants?.[0]?.name ?? '',
          price: product.productVariants?.[0]?.MRP
            ? product.productVariants[0].MRP / 100
            : 0,
          category:
            product.productVariants?.[0]?.categories?.map(
              (cat) => cat.categoryName
            ) || [],
          offer: null,
          discount: null,
        }));
      setFilteredResults(formattedProducts);
    }
  }, [fetchProductsResponse]);

  useEffect(() => {
    if (tab === 2) {
      fetchProducts({
        workspaceId: selectedPrincipal?.sellerId,
        params: {
          pageNo: pageNo,
          pageSize: pageSize,
          customerId: currentChannel?.customerId,
        },
        body: {
          searchKey: searchQuery,
          includeFacets: false,
          includeDivisions: false,
          includeCfas: false,
          includeCategoryCodesList: true,
          sortDirection: 'ASC',
        },
      });
    }
  }, [searchQuery, pageNo, pageSize]);

  return {
    productsList: formattedProducts,
    campaignName: getCampaigDetailsResponse?.data?.data?.campaignName,
    isOpen,
    onCloseDrawer,
    tabs,
    tab,
    setTab,
    isSearchBoxVisible,
    searchQuery,
    handleSearchInputChange,
    setIsSearchBoxVisible,
    toggleSearchBox,
    filteredResults,
    isMicrophonePopupVisible,
    closeMicrophonePopup,
    toggleMicrophonePopup,
    isDropdownVisible,
    dropdownRef,
    handleDropdownToggle,
    inputRef,
    refreshCart,
    fetchProductsResponse,
    setPageNo,
    pageNo,
    pageSize,
    setPageSize,
    handleKeyDown,
    tableRefs,
    activeRow,
    cartItems,
    handleAddToCart,
    handleRemoveFromCart,
    onCheckout,
    isCheckingOut,
    orderSummary,
  };
};
