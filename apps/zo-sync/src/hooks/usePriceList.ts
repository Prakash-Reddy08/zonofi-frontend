import { useMemo } from 'react';
import {
  ListErpUploadsStatus,
  useAppSelector,
  getUserData,
} from '@zonofi/sync-store';
import { MasterEntity } from '../screens/companies/enums';
import { useMasterEntityList } from './useMasterEntityList';

export interface PriceListRecord {
  priceListName: string;
  code: string;
  sku: string;
  productTitle: string;
  price: string;
  priceWithMargin: string;
  mappingStatus: ListErpUploadsStatus | string;
  status: ListErpUploadsStatus | string;
}

export const usePriceList = () => {
  const workspace = useAppSelector(getUserData);
  const sellerWorkspaceId = workspace.workspaceId;

  const mapResponseToRecords = (response: any): PriceListRecord[] => {
    return (
      response?.data?.records?.map((item: any) => ({
        priceListName: item?.priceListName || '-',
        code: item?.code || '-',
        sku: item?.sku || '-',
        productTitle: item?.productTitle || '-',
        price:
          item?.price != null
            ? `₹${(Number(item?.price) / 100).toFixed(2)}`
            : '-',
        priceWithMargin:
          item?.priceWithMargin != null
            ? `₹${(Number(item?.priceWithMargin) / 100).toFixed(2)}`
            : '-',
        mappingStatus: item?.mapping_status || '-',
        status: item?.upload_status || '-',
      })) || []
    );
  };

  const base = useMasterEntityList<PriceListRecord>({
    entity: MasterEntity.PRICE_LIST,
    mapResponseToRecords,
    mappingMasterKey: MasterEntity.PRICE_LIST,
    sellerWorkspaceId,
  });

  const filteredPriceListRecords = useMemo(
    () => base.filteredRecords,
    [base.filteredRecords]
  );

  return {
    config: base.config,
    erpSystemCode: base.erpSystemCode,
    isOnline: base.isOnline,
    loading: base.loading,
    selectedId: base.selectedId,
    dropdownOptions: base.dropdownOptions,
    currentPage: base.currentPage,
    totalPages: base.totalPages,
    filteredPriceListRecords,
    popupRef: base.popupRef,
    onDropdownClick: base.onDropdownClick,
    handleDropdownChange: base.handleDropdownChange,
    setCurrentPage: base.setCurrentPage,
    getStatusTag: (status: any) => status,
  } as const;
};
