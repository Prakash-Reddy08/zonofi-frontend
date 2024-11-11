import * as React from 'react';
import { COMMS_SVGS } from '../../../../assets';
import './../chat-action-send-price-list-drawer.scss';

export interface SearchAndAddProductsDrawerHeaderProps {
  onCloseActionDrawer: () => void;
  setSearchAndAddProductsDrawerOpen: (val: boolean) => void;
}

export default function SearchAndAddProductsDrawerHeader(
  props: SearchAndAddProductsDrawerHeaderProps
) {
  const { onCloseActionDrawer, setSearchAndAddProductsDrawerOpen } = props;

  return (
    <div className="search-and-add-products-drawer-header">
      <div
        style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}
      >
        <div
          onClick={() => {
            onCloseActionDrawer();
          }}
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            marginRight: 12,
          }}
          className="add-search-add-product"
        >
          <COMMS_SVGS.RightArrow
            style={{ rotate: '180deg', height: '16px' }}
            width={8}
          />
        </div>
        <div className="title">
          <span className="sub-heading semi-bold-16">Product Catalogue</span>
        </div>
      </div>
    </div>
  );
}
