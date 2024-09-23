import { DrawerWrapperNew } from '@zonofi/ui-components';
import React, { useContext, useState } from 'react';
import SendPriceListHeader from '../components/send-price-list-header';
import { useChatActionSendPriceList } from '../../../../data-hooks';
import { Checkbox } from '@mui/material';
import SendPriceListTable from '../components/send-price-list-table';
import { AdditionalSettingsModal } from '../components/additional-settings-modal';
import SendPriceListFooter from '../components/send-price-list-footer';

interface ChatActionNoteOption {
  id: string;
  label: string;
}
interface SearchAndAddProductsDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const SearchAndAddProductsDrawer: React.FC<
  SearchAndAddProductsDrawerProps
> = ({ onClose, open }) => {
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
    <DrawerWrapperNew onClose={onClose} open={open}>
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
    </DrawerWrapperNew>
  );
};
