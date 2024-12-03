import React from 'react';
import { DrawerWrapperNew } from '@zonofi/zo-components';
import SendPriceListHeader from './components/send-price-list-header';
import SendPriceListTable from './components/send-price-list-table';
import SendPriceListFooter from './components/send-price-list-footer';
import { AdditionalSettingsModal } from './components/additional-settings-modal';
import './chat-action-send-price-list-drawer.scss';

import { useChatActionSendPriceList } from '../../../data-hooks';
import Checkbox from '@mui/material/Checkbox';
import { SearchAndAddProductsDrawer } from './search-and-add-products-drawer/search-and-add-products-drawer';

export const ChatActionSendPriceListDrawer = () => {
  const {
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
  } = useChatActionSendPriceList();
  return (
    <DrawerWrapperNew onClose={onCloseActionDrawer} open={actionDrawer?.open}>
      <div
        className="chat-drawer-main"
        style={{ overflow: 'hidden', backgroundColor: '#ecf0f4' }}
      >
        <SendPriceListHeader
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
            isAdditionalSettingsModalOpen={isAdditionalSettingsModalOpen}
            setIsAdditionalSettingsModalOpen={setIsAdditionalSettingsModalOpen}
            notes={notes}
            setNotes={setNotes}
            expiryDate={expiryDate}
            setExpiryDate={setExpiryDate}
            onSendPriceList={onSendPriceList}
          />
          <SendPriceListFooter
            numberOfSelectedProducts={addedPriceListItems?.length}
            numberOfModifiedProducts={
              addedPriceListItems?.filter((item) => item.isModified).length
            }
            onContinue={() => {
              setIsAdditionalSettingsModalOpen(true);
            }}
          />
        </div>
      </div>
      <SearchAndAddProductsDrawer
        open={searchAndAddProductsDrawerOpen}
        onClose={() => {
          setSearchAndAddProductsDrawerOpen(false);
        }}
        addedPriceListItems={addedPriceListItems}
        setAddedPriceListItems={setAddedPriceListItems}
      />
    </DrawerWrapperNew>
  );
};
