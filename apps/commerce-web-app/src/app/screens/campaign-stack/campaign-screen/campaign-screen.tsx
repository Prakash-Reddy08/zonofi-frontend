import React from 'react';
import './campaign-screen.scss';
import { CustomHeader } from '@zonofi/seller-design-system';
import { AllInclusiveTable } from '@zonofi/shared';
import { useCampaingScreen } from '../hooks/useCampaignScreen';
import { CreateCampaignDrawer } from '@zonofi/commerce-campaign-stack';
export const CampaignScreen: React.FC<{}> = () => {
  const { columns, openDrawer, setOpenDrawer, getColumnData, CreateCampaign } =
    useCampaingScreen();

  return (
    <>
      <div className="campaign-screen">
        <CustomHeader
          left={['heading']}
          right={[
            'search',
            'columns',
            'filter',
            'other',
            'break',
            'pagination',
          ]}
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
        <div className="campaign-screen-table-wrapper">
          <AllInclusiveTable
            columns={columns}
            data={getColumnData() || []}
            overrideCellWidth={true}
            customStyles={{
              borderTop: '1px solid #EEEFF2',
              borderBottom: '1px solid #EEEFF2',
            }}
            wrapperClassName={'fixActionColumn'}
          />
        </div>
      </div>
      <CreateCampaignDrawer
        open={openDrawer}
        onClose={() => setOpenDrawer(false)}
      />
    </>
  );
};
