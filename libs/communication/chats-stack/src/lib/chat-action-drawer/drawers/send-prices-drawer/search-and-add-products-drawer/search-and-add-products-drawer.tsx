import { DrawerWrapperNew } from '@zonofi/ui-components';
import React, { useContext, useState } from 'react';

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
  return (
    <DrawerWrapperNew onClose={onClose} open={open}>
      <div
        className="chat-drawer-main"
        style={{ overflow: 'hidden', backgroundColor: '#ecf0f4' }}
      >
        {/* <SendPriceListHeader
          priceStateData={priceStateData}
          onChange={onChange}
          onCloseActionDrawer={onCloseActionDrawer}
          currentStep={currentStep}
          setCurrentStep={setCurrentStep}
          setSearchAndAddProductsDrawerOpen={setSearchAndAddProductsDrawerOpen}
        /> */}
        <div
          className="contents"
          style={{
            padding: '16px 24px 0px 24px',
            margin: '0px',
            background: 'white',
          }}
        >
          Content
        </div>
      </div>
    </DrawerWrapperNew>
  );
};
