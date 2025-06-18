import React from 'react';
import { useBeatCustomersDetails } from './useBeatCustomersDetails';

import { ZoSelect } from '@zonofi/zo-components';
import { BeatPlanRouteList } from '../../beat-plan-route-container';

interface BeatCustomerDetailsProps {
  BeatRouteList: BeatPlanRouteList;
  setBeatRouteList: React.Dispatch<React.SetStateAction<BeatPlanRouteList>>;
}

export const BeatCustomersDetails: React.FC<BeatCustomerDetailsProps> = ({
  BeatRouteList,
  setBeatRouteList,
}) => {
  // const {} = useBeatCustomersDetails({ setBeatRouteList });
  const customerLists = [
    {
      date: '12/05/2025 (Monday)',
      type: 'Retail',
      customersList: [
        {
          name: 'John Doe',
          phoneNumber: '123-456-7890',
          Address: '123 Main Street, Springfield, IL',
        },
        {
          name: 'Jane Smith',
          phoneNumber: '987-654-3210',
          Address: '456 Oak Avenue, Metropolis, NY',
        },
        {
          name: 'Alice Johnson',
          phoneNumber: '555-123-4567',
          Address: '789 Pine Road, Gotham City, NJ',
        },
      ],
    },
    {
      date: '13/05/2025 (Tuesday)',
      type: 'Wholesale',
      customersList: [
        {
          name: 'Bob Martin',
          phoneNumber: '222-333-4444',
          Address: '321 Cedar Blvd, Star City, CA',
        },
        {
          name: 'Emily Davis',
          phoneNumber: '111-222-3333',
          Address: '654 Birch Lane, Central City, TX',
        },
      ],
    },
    {
      date: '14/05/2025 (Wednesday)',
      type: 'Online',
      customersList: [
        {
          name: 'Carlos Reyes',
          phoneNumber: '444-555-6666',
          Address: '101 Maple Drive, Coast City, FL',
        },
        {
          name: 'Samantha Lee',
          phoneNumber: '777-888-9999',
          Address: '202 Walnut St, Blüdhaven, WA',
        },
        {
          name: 'David Kim',
          phoneNumber: '333-222-1111',
          Address: '303 Ash Ave, Keystone City, OR',
        },
      ],
    },
  ];
  return (
    <div className="create-beat-customers">
      <span className="create-beat-customers-header">
        Weekly (12/05/2025 - 18/05/2025) - 7 Days
      </span>
      <div className="create-beat-customers-container">
        {customerLists?.map((eachBeatRoute, index) => {
          return (
            <div key={index} className="create-beat-customers-container-each">
              <div className="create-beat-customers-container-each-header">
                <span className="create-beat-customers-container-each-header-text">
                  12/05/2025 (Monday)
                </span>
                <div className="create-beat-customers-container-each-header-right">
                  <span className="create-beat-customers-container-each-header-right-text">
                    Type:
                  </span>
                  <ZoSelect
                    options={[]}
                    value={undefined}
                    onSelectValue={function (val: any): void {
                      throw new Error('Function not implemented.');
                    }}
                    placeholder={''}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
