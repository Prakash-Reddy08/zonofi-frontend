import { CustomHeader } from '@zonofi/seller-design-system';
import React from 'react';
import { ChatActionCreateOrderTable } from '../components/chat-action-create-order-table';

export const ChatActionCreateOrderAllProducts: React.FC<any> = ({
  filteredResults,
  handleKeyDown,
  tableRefs,
  activeRow,
  getCategoryStyles,
  cartItems,
  handleAddToCart,
  handleRemoveFromCart,
  campaignName,
  startRecord,
  endRecord,
  total,
  setPageNo,
  pageNo,
  pageSize,
  setPageSize,
}) => {
  return (
    <>
      <div className="create-order-product-list-header">
        <CustomHeader
          left={['tabs']}
          right={['pagination']}
          filter={{}}
          heading={{ text: campaignName || '' }}
          pagination={{
            startRecord: startRecord || 1,
            endRecord: endRecord || 0,
            totalRecords: total || 0,

            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(total || 0 / pageSize),
            pageSize: pageSize,
            setPageSize: (pageSize) => {
              setPageSize(pageSize);
              setPageNo(1);
            },
          }}
        />
        {/* <span className="dhamakaSale"> <COMMS_SVGS.CampaignSaleIcon /> {campaignName}</span> */}
      </div>
      <ChatActionCreateOrderTable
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
  );
};
