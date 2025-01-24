import { CustomHeader } from '@zonofi/seller-design-system';
import React from 'react';
import { ChatActionCreateOrderTable } from '../components/chat-action-create-order-table';
import { getChatActionDrawer, useAppSelector, useLazyGetCampaignDetailsV2Query } from '@zonofi/seller-rtk-store';

export const ChatActionCreateOrderRecommended: React.FC<any> = ({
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

  const campaignId = useAppSelector(getChatActionDrawer)?.entityId || '';

  const [getCampaigDetails, getCampaigDetailsResponse] =
    useLazyGetCampaignDetailsV2Query();

  return (
    <>
      <div className="create-order-product-list-header">
        <CustomHeader
          left={['tabs']}
          right={[]}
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
