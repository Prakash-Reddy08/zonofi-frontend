import React from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import { AllInclusiveTable } from '@zonofi/shared';
import './members.scss';
import { useAssignMembers } from '../../hooks/useAssignMemebers';

export const Members = () => {
  const { selectedTab, tabs, setSelectedTab, columns, columnsData } =
    useAssignMembers();
  return (
    <div>
      <div className="members-list-container">
        <div style={{ paddingLeft: 4 }}>
          <CustomHeader
            left={['tabs']}
            right={['search', 'filter', 'pagination']}
            pagination={{
              startRecord: 0,
              endRecord: 0,
              totalRecords: 0,
              setPageNo: () => {},
              pageNo: 1,
              lastPage: Math.ceil(0 / 1),
              setPageSize: () => {},
              pageSize: 1,
            }}
            filter={{}}
            search={{
              placeholderText: 'Search by Campaign Name',
              searchActiveScreen: 'sendCampaignScreen',
            }}
            tabs={{
              setSelectedTab: setSelectedTab,
              selectedTab: selectedTab,
              tabContent: tabs,
              tabStyles: {
                borderTopLeftRadius: 50,
                borderBottomLeftRadius: 50,
                borderTopRightRadius: 50,
                borderBottomRightRadius: 50,
                marginLeft: 8,
              },
            }}
          />
        </div>

        <AllInclusiveTable
          columns={columns}
          data={columnsData}
          headerPaddingLeft={12}
          rowPaddingLeft={12}
          wrapperClassName={'fixActionColumn'}
          overrideCellWidth={true}
        />
      </div>
    </div>
  );
};
