import React from 'react';
import { DrawerWrapper } from '../../drawer-wrapper';
import { ThemeContext } from '@zonofi/shared';
import './chat-action-create-order.scss';
import { CreateOrderWorkbook } from '../../../create-order-workbook/create-order-workbook';
import { ChatActionCreateOrderFooter } from './components/chat-action-create-order-footer';
import { ChatActionCreateOrderHeader } from './components/chat-action-create-order-header';
import { useChatActionCreateOrder } from './hooks/use-chat-action-create-order';
import { ChatActionCreateOrderAllProducts } from './tabs/all-products';
import { ChatActionCreateOrderRecommended } from './tabs/recommended-products';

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

export const ChatActionCreateOrder: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);

  const {
    productsList,
    campaignName,
    isOpen,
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
    onCloseDrawer,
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
  } = useChatActionCreateOrder();

  return (
    <DrawerWrapper open={isOpen} onClose={onCloseDrawer} width={'62%'}>
      <div
        className="chat-drawer-main create-order-product-list-section"
        style={{ background: '#ECF0F4' }}
      >
        <ChatActionCreateOrderHeader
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
        ) : tab === 1 ? (
          <ChatActionCreateOrderRecommended
            filteredResults={filteredResults}
            handleKeyDown={handleKeyDown}
            tableRefs={tableRefs}
            activeRow={activeRow}
            getCategoryStyles={getCategoryStyles}
            cartItems={cartItems}
            handleAddToCart={handleAddToCart}
            handleRemoveFromCart={handleRemoveFromCart}
            campaignName={campaignName}
            startRecord={fetchProductsResponse?.data?.startRecord}
            endRecord={fetchProductsResponse?.data?.endRecord}
            total={fetchProductsResponse?.data?.total}
            setPageNo={setPageNo}
            pageNo={pageNo}
            pageSize={pageSize}
            setPageSize={setPageSize}
          />
        ) : (
          <ChatActionCreateOrderAllProducts
            filteredResults={filteredResults}
            handleKeyDown={handleKeyDown}
            tableRefs={tableRefs}
            activeRow={activeRow}
            getCategoryStyles={getCategoryStyles}
            cartItems={cartItems}
            handleAddToCart={handleAddToCart}
            handleRemoveFromCart={handleRemoveFromCart}
            campaignName={campaignName}
            startRecord={fetchProductsResponse?.data?.startRecord}
            endRecord={fetchProductsResponse?.data?.endRecord}
            total={fetchProductsResponse?.data?.total}
            setPageNo={setPageNo}
            pageNo={pageNo}
            pageSize={pageSize}
            setPageSize={setPageSize}
          />
        )}
        <ChatActionCreateOrderFooter
          onCheckout={onCheckout}
          isCheckingOut={isCheckingOut}
          orderSummary={orderSummary}
        />
      </div>
    </DrawerWrapper>
  );
};
