import React from 'react';
import './campaign-list.scss';
import { CustomHeader } from '@zonofi/seller-design-system';
import { AllInclusiveTable } from '@zonofi/shared';
import { useCampaingList } from '../hooks/useCampaignList';
export const CampaignScreen: React.FC<{}> = () => {
  const { columns, getColumnData, CreateCampaign } = useCampaingList();

  return (
    <div className="campaign-list">
      <CustomHeader
        left={['heading']}
        right={['search', 'columns', 'filter', 'other', 'break', 'pagination']}
        heading={{ text: 'Campaigns' }}
        pagination={{
          startRecord: 0,
          endRecord: 0,
          totalRecords: 0,
          setPageNo: () => {},
          pageNo: 0,
          lastPage: 0, //Math.ceil(priceListResonse?.data?.totalRecords / pageSize),
          setPageSize: () => {},
          pageSize: 0,
        }}
        search={{
          placeholderText: 'Search by Name, Code',
        }}
        extraJSXElements={[<CreateCampaign />]}
      />
      <div style={{ flex: 1, display: 'flex', overflow:'scroll' }}>
        <AllInclusiveTable
          columns={columns}
          data={getColumnData() || []}
          overrideCellWidth = {true}
          customStyles={{
            borderTop: '1px solid #EEEFF2',
            borderBottom: '1px solid #EEEFF2',
          }}
          wrapperClassName={'fixActionColumn'}
        />
      </div>
    </div>
  );
};
