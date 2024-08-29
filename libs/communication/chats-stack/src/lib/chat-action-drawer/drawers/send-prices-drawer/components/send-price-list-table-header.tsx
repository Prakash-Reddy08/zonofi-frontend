import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { CustomFilters } from '@zonofi/shared';
import * as React from 'react';

export interface ISendPriceListTableHeaderProps {}

export default function SendPriceListTableHeader(
  props: ISendPriceListTableHeaderProps
) {
  return (
    <div
      className="chat-acion-send-price-list-table-header"
      style={{ backgroundColor: 'white' }}
    >
      {/* Table Header Left */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
          }}
          className="semi-bold-16"
        >
          Send Products
        </div>
        <div className="regular-12">
          Please select the products you want to send to the customer.
        </div>
      </div>
      {/* Table Header Right */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <COMMS_SVGS.Search />
        <CustomFilters
          multiSelection={true}
          options={[
            { id: '0', text: 'Rice' },
            { id: '1', text: 'Dal' },
          ]}
          setSelectedIds={() => {}}
          selectedIds={[]}
          searchInput={{
            isSearchIncludes: false,
          }}
          textWithImage={false}
          tabs={{
            tabItems: [],
            selectedTab: 0,
            tabButtonStyle: '',
            setSelectedTab: () => {},
          }}
        />
      </div>
    </div>
  );
}
