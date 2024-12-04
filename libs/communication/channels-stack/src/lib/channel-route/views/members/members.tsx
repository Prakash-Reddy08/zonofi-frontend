import React from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import { SiftScreenEnum } from '@zonofi/seller-rtk-store';
import { AllInclusiveTable } from '@zonofi/shared';
import './members.scss';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { columnConfig } from './members-table-columns-config';
import { custom } from 'zod';

interface CustomerData {
  id: number;
  companyName: string;
  contact: string;
  representative: string;
  location: string;
}

export const Members = () => {
  const [selectedTab, setSelectedTab] = React.useState(0);
  const tabs = ['Customers', 'Your Team Members'];

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  const customers: CustomerData[] = [
    {
      id: 1,
      companyName: 'Aditya',
      contact: '7880439843',
      representative: 'Chamnalal Nadela',
      location: 'Malkagiri, Hyderabad, TG - 567380',
    },
    {
      id: 2,
      companyName: 'Aditya',
      contact: '8020297256',
      representative: 'Vinod Yadav',
      location: 'Dadra and Nagar Haveli, Dadra and Nagar Haveli',
    },
    {
      id: 3,
      companyName: 'Aditya',
      contact: '8298509456',
      representative: 'Jaivardhan Shah',
      location: 'Tinsukia, Assam',
    },
    {
      id: 4,
      companyName: 'Aditya',
      contact: '8819239689',
      representative: 'Oppilan Chan',
      location: 'Champhai, Mizoram',
    },
    {
      id: 5,
      companyName: 'Aditya',
      contact: '6701434320',
      representative: 'Kiaan Buddhavarapu',
      location: 'Navsari, Gujarat',
    },
    {
      id: 6,
      companyName: 'Username',
      contact: '8606961789',
      representative: 'Divij Lakkavajjula',
      location: 'Puducherry, Puducherry',
    },
    {
      id: 7,
      companyName: 'Aditya',
      contact: '7887823065',
      representative: 'Nikhil Sethi',
      location: 'Andrott, Lakshadweep',
    },
  ];

  const getRowCellDataMap = (customers: CustomerData[]) => {
    return customers.map((customer) => {
      return {
        customerName: {
          companyName: customer.companyName,
          profilePic: '',
          name: 'hi',
          status: '',
          textOverflowLimit: 100,
          isHyperLink: false,
        },
        location: customer.location,
        action: {
          onPress: () => {},
          text: 'Add',
        },
      };
    });
  };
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
            SiftScreenType={SiftScreenEnum.SEND_CAMPAIGN_SCREEN}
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
                marginRight: 8,
              },
            }}
          />
        </div>

        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(customers)}
          headerPaddingLeft={45}
          rowPaddingLeft={45}
          wrapperClassName={'fixActionColumn'}
        />
      </div>
    </div>
  );
};
