import {
  AllCategoryColumns,
  CampaignCategoryColumns,
  FilterCategoryData,
  OrderCategoryColumns,
  TabsCategories,
} from '@zonofi/comms-threads-stack';
import { useState } from 'react';

const initializeFilterCategoryData = (): FilterCategoryData => ({
  [TabsCategories.All]: {
    [AllCategoryColumns.Campaign]: [
      {
        customerName: 'John Doe',
        customerId: 'CUST123',
        // threadTags: [{ id: 'tag1', name: 'VIP' }],
        lifeCycleState: 'sent',
        lastActivity: '2025-02-10T12:34:56Z',
        updatedOn: '2025-02-11T10:22:00Z',
        price: '100.50',
        quantity: '2',
        text: 'Campaign message sent to John Doe',
      },
    ],
    [AllCategoryColumns.Order]: [
      {
        customerName: 'Jane Smith',
        customerId: 'CUST456',
        // threadTags: [{ id: 'tag2', name: 'Frequent Buyer' }],
        lifeCycleState: 'draft',
        lastActivity: '2025-02-09T09:15:30Z',
        updatedOn: '2025-02-10T08:45:00Z',
        price: '250.00',
        quantity: '5',
        text: 'Order in draft stage for Jane Smith',
      },
    ],
  },
  [TabsCategories.Campaign]: {
    [CampaignCategoryColumns.Sent]: [
      {
        customerName: 'Alice Johnson',
        customerId: 'CUST789',
        // threadTags: [{ id: 'tag3', name: 'New Customer' }],
        lifeCycleState: 'sent',
        lastActivity: '2025-02-12T14:20:00Z',
        updatedOn: '2025-02-12T14:25:00Z',
        price: '150.00',
        quantity: '3',
        text: 'Campaign message sent to Alice Johnson',
      },
    ],
    [CampaignCategoryColumns.Seen]: [
      {
        customerName: 'Alice Johnson',
        customerId: 'CUST789',
        // threadTags: [{ id: 'tag3', name: 'New Customer' }],
        lifeCycleState: 'seen',
        lastActivity: '2025-02-12T14:20:00Z',
        updatedOn: '2025-02-12T14:25:00Z',
        price: '150.00',
        quantity: '3',
        text: 'Campaign message sent to Alice Johnson',
      },
    ],
    [CampaignCategoryColumns.Engaged]: [],
    [CampaignCategoryColumns.Impression]: [
      {
        customerName: 'Bob Brown',
        customerId: 'CUST001',
        // threadTags: [{ id: 'tag4', name: 'Interested' }],
        lifeCycleState: 'impression',
        lastActivity: '2025-02-10T10:10:10Z',
        updatedOn: '2025-02-11T12:00:00Z',
        price: '200.00',
        quantity: '4',
        text: 'Campaign impression logged for Bob Brown',
      },
    ],
    [CampaignCategoryColumns.Ordered]: [],
  },
  [TabsCategories.Order]: {
    [OrderCategoryColumns.Draft]: [
      {
        customerName: 'Charlie White',
        customerId: 'CUST002',
        // threadTags: [{ id: 'tag5', name: 'Potential Buyer' }],
        lifeCycleState: 'draft',
        lastActivity: '2025-02-08T16:45:00Z',
        updatedOn: '2025-02-09T17:00:00Z',
        price: '300.00',
        quantity: '6',
        text: 'Order draft created for Charlie White',
      },
    ],
    [OrderCategoryColumns.Submitted]: [],
    [OrderCategoryColumns.Accepted]: [
      {
        customerName: 'Emily Black',
        customerId: 'CUST003',
        // threadTags: [{ id: 'tag6', name: 'Regular Buyer' }],
        lifeCycleState: 'accepted',
        lastActivity: '2025-02-06T11:30:00Z',
        updatedOn: '2025-02-07T09:45:00Z',
        price: '400.00',
        quantity: '8',
        text: 'Order accepted for Emily Black',
      },
    ],
    [OrderCategoryColumns.Billed]: [],
    [OrderCategoryColumns.Dispatched]: [],
  },
});

export const useThreadsDashboard = () => {
  const [activeTab, setActiveTab] = useState(1);
  const [filterCategoryData, setFilterCategoryData] =
    useState<FilterCategoryData>(initializeFilterCategoryData());
  return { activeTab, setActiveTab, filterCategoryData, setFilterCategoryData };
};
