import React from 'react';
import './list.scss';
import Criteria from './criteria';
import Details from './details';
import {
  PriceListState,
  FolderItem,
  CustomerGroupListItem,
} from '@zonofi/seller-rtk-store';

interface PriceListDetailsProps {
  priceListData: PriceListState;
  page?: number;
}

// Helper function to extract segment names from folder structure
const extractSegmentNames = (folders: FolderItem[]): string[] => {
  const segmentNames: string[] = [];

  const traverseFolders = (folderList: FolderItem[]) => {
    folderList.forEach((folder) => {
      // Add segment names from customerGroups
      folder.customerGroups.forEach((group: CustomerGroupListItem) => {
        segmentNames.push(group.name);
      });
      // Recursively traverse subfolders
      if (folder.subFolders && folder.subFolders.length > 0) {
        traverseFolders(folder.subFolders);
      }
    });
  };

  traverseFolders(folders);
  return segmentNames;
};

export const PriceListDetails: React.FC<PriceListDetailsProps> = ({
  priceListData,
  page,
}) => {
  return (
    <div className="price-list-details">
      <Details
        name={priceListData?.name}
        code={priceListData?.code}
        startDate={priceListData?.startDate}
        endDate={priceListData?.endDate}
      />

      <div className="divider" />
      <Criteria
        cfaNames={priceListData?.cfaData?.map((x) => x?.cfaName ?? '') ?? []}
        customerNames={
          priceListData?.customersData?.map((x) => x?.customerName ?? '') ?? []
        }
        segments={
          priceListData?.segmentsData
            ? extractSegmentNames(priceListData.segmentsData)
            : []
        }
        totalCount={priceListData?.totalCount}
      />
    </div>
  );
};

export default PriceListDetails;
