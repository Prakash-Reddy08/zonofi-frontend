import React from 'react';
import { COMMS_SVGS } from '../../assets';
import { PriceListDropdown } from '@zonofi/shared';

export const WorkbookHeader: React.FC<{
  selected: number;
  setSelected: (val: number) => void;
  showKeys: boolean;
  setShowKeys: (val: boolean) => void;
  selectedPriceList: { id: string; name: string };
  setSelectedPriceList: React.Dispatch<
    React.SetStateAction<{
      id: string;
      name: string;
    }>
  >;
}> = ({
  selected,
  setSelected,
  setShowKeys,
  showKeys,
  selectedPriceList,
  setSelectedPriceList,
}) => {
  return (
    <div className="create-order-workbook-keys">
      <div className="create-order-workbook-keys-tabs">
        <div
          className={`create-order-workbook-keys-tabs-tab ${
            selected === 0 ? 'selected' : ''
          }`}
          onClick={() => setSelected(0)}
        >
          <span className="primary-font-regular seller-font-size-regular">
            Items
          </span>
        </div>
        <div
          className={`create-order-workbook-keys-tabs-tab  ${
            selected === 1 ? 'selected' : ''
          }`}
          onClick={() => setSelected(1)}
        >
          <span className="primary-font-regular seller-font-size-regular">
            Other Details
          </span>
        </div>
      </div>
      {/* <div
        className={`create-order-workbook-keys-left primary-font-regular ${
          showKeys ? 'show' : 'hide'
        }`}
      >
        <div className="create-order-workbook-keys-container">
          <COMMS_SVGS.EnterKey />
          <b>Enter</b> to replace
        </div>
        <div className="create-order-workbook-keys-container">
          <COMMS_SVGS.UpArrowKey />
          <COMMS_SVGS.DownArrowKey />
          <COMMS_SVGS.RightArrowKey />
          <COMMS_SVGS.LeftArrowKey />
          <b>Arrow</b> to move cells
        </div>
        <div className="create-order-workbook-keys-container">
          <COMMS_SVGS.DeleteKey />
          <b>Del</b> to remove
        </div>
        <div className="create-order-workbook-keys-container">
          <COMMS_SVGS.EscapeKey />
          <b>Escape</b> to close
        </div>
      </div> */}
      {/* <span
        className="create-order-workbook-keys-hide primary-font-semibold"
        onClick={() => setShowKeys(!showKeys)}
      >
        {showKeys ? 'Hide' : 'Show'}
      </span> */}
      <PriceListDropdown
        onChange={(value) => {
          setSelectedPriceList({
            id: value.priceListId || '',
            name: value.title,
          });
        }}
        value={{
          id: selectedPriceList.id,
          title: selectedPriceList.name,
        }}
        className="create-order-workbook-price-list-dropdown"
      />
    </div>
  );
};
