import React, { useEffect, useMemo, useRef, useState } from 'react';
import { DrawerWrapper } from '../../drawer-wrapper';
import {
  closeChatActionDrawer,
  dispatch,
  getCartSummary,
  getChatActionDrawer,
  getPrincipalWorkspaceDetails,
  getSelectedPrincipalAccount,
  useAddItemsToOrderMutation,
  useAppSelector,
  useCheckoutOrdersMutation,
  useGetCfaProductsListMutation,
  useGetProductsListMutation,
  useLazyGetCartQuery,
  useLazyGetProductsByBuyerQuery,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import { Avatar } from '@zonofi/chats-web';
import { COMMS_SVGS } from '../../../assets';
import { getCurrentChannel } from '@zonofi/seller-rtk-store';
import { colors, ThemeContext, NewSwitchTabs, Theme } from '@zonofi/shared';
import './campaign-create-order.scss';
import { white } from 'react-native-paper/lib/typescript/styles/colors';
import { FormattedProduct, useCreateOrder } from './hooks/use-create-order';
import { CreateOrderWorkbook } from '../../../create-order-workbook/create-order-workbook';
import { ZoButton } from '@zonofi/zo-components';
import { CustomHeader } from '@zonofi/seller-design-system';
import { CampaignCreateOrderFooter } from './components/campaign-create-order-footer';
import { CampaignCreateOrderHeader } from './components/campaign-create-order-header';
import { CampaignCreateOrderTable } from './components/campaign-create-order-table';

const getCategoryStyles = (category: string) => {
  switch (category) {
    case 'Masala':
      return { backgroundColor: '#ceeaf9', color: '#164b68' };
    case 'Sprinkler':
      return { backgroundColor: '#e3d0ff', color: '#3f1b73' };
    case 'Chaat':
      return { backgroundColor: '#ffebc2', color: '#734d00' };
    default:
      return { backgroundColor: '#D3D3D3', color: '#333333' };
  }
};

export const CampaignCreateOrder: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);
  const [tab, setTab] = React.useState(0);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const orderSummary = useAppSelector(getCartSummary);
  const isOpen = actionDrawer?.open;

  const [isSearchBoxVisible, setIsSearchBoxVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  // const [fetchProducts, fetchProductsResponse] = useGetProductsListMutation();
  const [fetchProducts, fetchProductsResponse] =
    useGetCfaProductsListMutation();

  const { productsList, campaignName } = useCreateOrder();

  const orderList = productsList;

  const [filteredResults, setFilteredResults] = useState(orderList);
  const [isMicrophonePopupVisible, setIsMicrophonePopupVisible] =
    useState(false);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [cartItems, setCartItems] = useState<FormattedProduct[]>([]);
  const [refreshCart, setRefreshCart] = useState(false);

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
  useEffect(() => {
    if (isSearchBoxVisible && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isSearchBoxVisible]);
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

  const tabs = [
    { tabName: '', tabIcon: COMMS_SVGS.OrderNotepad },
    { tabName: '', tabIcon: COMMS_SVGS.FreeProduct },
    { tabName: 'All Products', tabIcon: '' },
  ];

  const tableRefs = useRef<(HTMLTableRowElement | null)[]>([]);
  const [activeRow, setActiveRow] = useState(0);

  useEffect(() => {
    if (tableRefs.current[activeRow]) {
      tableRefs.current[activeRow]?.focus();
    }
  }, [activeRow, filteredResults]);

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

  console.log(orderList, 'orderList');
  const [cartItemInProcess, setCartItemInProcess] =
    useState<FormattedProduct | null>(null);

  const [addItemToActiveOrder, addItemToActiveOrderResponse] =
    useUpdateActiveOrderItemMutation();
  const [removeItemFromActiveOrder, removeItemFromActiveOrderResponse] =
    useUpdateActiveOrderItemMutation();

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
  const [poFileIds, setPoFileIds] = useState<string[]>([]);

  React.useEffect(() => {
    if (addItemToActiveOrderResponse.isSuccess) {
      cartItemInProcess && setCartItems([...cartItems, cartItemInProcess]);
      setPoFileIds(
        addItemToActiveOrderResponse.data.orders?.map((order) =>
          order.pofileId.toString()
        )
      );
    }
  }, [addItemToActiveOrderResponse]);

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

  React.useEffect(() => {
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

  const [checkout, checkoutResponse] = useCheckoutOrdersMutation();

  React.useEffect(() => {
    if (checkoutResponse.isSuccess) {
      dispatch(closeChatActionDrawer());
    }
  }, [checkoutResponse.isSuccess]);

  React.useEffect(() => {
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

  React.useEffect(() => {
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

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(40);

  React.useEffect(() => {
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

  const [getCartAPI, getCartAPIResponse] = useLazyGetCartQuery();
  const [checkoutOrderAPI, checkoutOrderAPIResponse] =
    useCheckoutOrdersMutation();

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

  return (
    <DrawerWrapper open={isOpen} onClose={onCloseDrawer} width={'62%'}>
      <div
        className="chat-drawer-main create-order-product-list-section"
        style={{ background: '#ECF0F4' }}
      >
        <CampaignCreateOrderHeader
          tabs={tabs}
          tab={tab}
          setTab={setTab}
          isSearchBoxVisible={isSearchBoxVisible}
          searchQuery={searchQuery}
          handleSearchInputChange={handleSearchInputChange}
          setIsSearchBoxVisible={setIsSearchBoxVisible}
          toggleSearchBox={toggleSearchBox}
          filteredResults={filteredResults}
          isMicrophonePopupVisible={isMicrophonePopupVisible}
          closeMicrophonePopup={closeMicrophonePopup}
          toggleMicrophonePopup={toggleMicrophonePopup}
          isDropdownVisible={isDropdownVisible}
          dropdownRef={dropdownRef}
          handleDropdownToggle={handleDropdownToggle}
          inputRef={inputRef}
          onCloseDrawer={onCloseDrawer}
        />
        <div className="divider" />
        {tab === 0 ? (
          <CreateOrderWorkbook refreshCart={refreshCart} />
        ) : (
          <>
            <div
              className="create-order-product-list-header"
              style={theme.fontConfig.semiBold}
            >
              <CustomHeader
                left={['tabs']}
                right={tab === 2 ? ['pagination'] : []}
                filter={{}}
                heading={{ text: campaignName || '' }}
                pagination={{
                  startRecord: fetchProductsResponse?.data?.startRecord || 1,
                  endRecord: fetchProductsResponse?.data?.endRecord || 0,
                  totalRecords: fetchProductsResponse?.data?.total || 0,

                  setPageNo: setPageNo,
                  pageNo: pageNo,
                  lastPage: Math.ceil(
                    fetchProductsResponse?.data?.total || 0 / pageSize
                  ),
                  pageSize: pageSize,
                  setPageSize: (pageSize) => {
                    setPageSize(pageSize);
                    setPageNo(1);
                  },
                }}
              />
              {/* <span className="dhamakaSale"> <COMMS_SVGS.CampaignSaleIcon /> {campaignName}</span> */}
            </div>
            <CampaignCreateOrderTable
              filteredResults={filteredResults}
              handleKeyDown={handleKeyDown}
              tableRefs={tableRefs}
              activeRow={activeRow}
              getCategoryStyles={getCategoryStyles}
              cartItems={cartItems}
              handleAddToCart={handleAddToCart}
              handleRemoveFromCart={handleRemoveFromCart}
            />
          </>
        )}
        <CampaignCreateOrderFooter
          onCheckout={onCheckout}
          isCheckingOut={isCheckingOut}
          orderSummary={orderSummary}
        />
      </div>
    </DrawerWrapper>
  );
};
