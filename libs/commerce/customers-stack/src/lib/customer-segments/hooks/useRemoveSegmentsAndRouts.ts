import React, { useState } from 'react';
import { Channel } from '../Drawer/components/segment-group';

const FolderArray: Channel[] = [
  { id: 13, name: 'dsfs' },
  { id: 233, name: 'dfsdf' },
];
const tabs = [{ tabName: 'Routs' }, { tabName: 'Customer Segments' }];
interface UseRemoveSegmentsAndRouts {
  selectedRouteChannels: string[];
  setSelectedRouteChannels: React.Dispatch<React.SetStateAction<string[]>>;
  selectedCustomerSegmentChannels: string[];
  setSelectedCustomerSegmentChannels: React.Dispatch<
    React.SetStateAction<string[]>
  >;
}
export const useRemoveSegmentsAndRouts = ({
  selectedRouteChannels,
  setSelectedRouteChannels,
  selectedCustomerSegmentChannels,
  setSelectedCustomerSegmentChannels,
}: UseRemoveSegmentsAndRouts) => {
  const [selectedTab, setSelectedTab] = useState<number>(0);
  const [routeChannels, setRouteChannels] = useState<Channel[]>(FolderArray);
  const [customerSegmentChannels, setCustomerSegmentChannels] =
    useState<Channel[]>(FolderArray);
  const [searchText, setSearchText] = useState('');
  const clearAllSelected = () => {};
  const onSearch = (value: string) => {
    setSearchText(value);
  };
  return {
    clearAllSelected,
    routeChannels,
    customerSegmentChannels,
    selectedTab,
    setSelectedTab,
    tabs,
    onSearch,
    searchText,
  };
};
