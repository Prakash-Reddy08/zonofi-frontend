import React, { useState } from 'react';
import { Folder } from '../Drawer/components/segment-group';

const FolderArray: Folder[] = [
  {
    id: '01250210-f463-4f44-aa13-47e30044ecf3',
    name: 'routes',
    colorCode: '#9F48A0',
    shadeVariation: '1',
    channels: [{ id: 13, name: 'dsfs' }],
    subFolders: [
      {
        id: '01250210-f443-4f44-aa13-47e30044ecf3',
        name: 'sub folder 1',
        colorCode: '#9F48A0',
        shadeVariation: '1',
        channels: [{ id: 143, name: 'ngg' }],
        subFolders: [
          {
            id: '01250210-f4f63-4f44-aa13-47e30044ecf3',
            name: 'sub-sub-folder',
            colorCode: '#9F48A0',
            shadeVariation: '1',
            channels: [{ id: 1443, name: 'nggfjds' }],
            subFolders: [],
          },
        ],
      },
    ],
  },
];
const tabs = [{ tabName: 'Routs' }, { tabName: 'Customer Segments' }];
interface UseAssignSegmentsAndRouts {
  selectedRouteSegments: string[];
  setSelectedRouteSegments: React.Dispatch<React.SetStateAction<string[]>>;
  selectedCustomerSegments: string[];
  setSelectedCustomerSegments: React.Dispatch<React.SetStateAction<string[]>>;
}
export const useAssignSegmentsAndRouts = ({
  selectedRouteSegments,
  setSelectedRouteSegments,
  selectedCustomerSegments,
  setSelectedCustomerSegments,
}: UseAssignSegmentsAndRouts) => {
  const [selectedTab, setSelectedTab] = useState<number>(0);
  const [routs, setRouts] = useState<Folder[]>(FolderArray);
  const [customerSegments, setCustomerSegments] =
    useState<Folder[]>(FolderArray);
  const [searchText, setSearchText] = useState('');

  const clearAllSelected = () => {};
  const onSearch = (value: string) => {
    setSearchText(value);
  };
  return {
    clearAllSelected,
    routs,
    customerSegments,
    selectedTab,
    setSelectedTab,
    tabs,
    onSearch,
    searchText,
  };
};
