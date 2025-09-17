import { useMemo } from 'react';
import {
  ListErpUploadsStatus,
  useAppSelector,
  getUserData,
} from '@zonofi/sync-store';
import { MasterEntity } from '../screens/companies/enums';
import { useMasterEntityList } from './useMasterEntityList';

export interface ProductRecord {
  sku: string;
  name: string;
  sellerprice: string;
  status: ListErpUploadsStatus | string;
}

export const useProducts = () => {
  const workspace = useAppSelector(getUserData);
  const sellerWorkspaceId = workspace.workspaceId;

  const mapResponseToRecords = (response: any): ProductRecord[] => {
    return (
      response?.data?.records?.map((item: any) => ({
        sku: item?.parentSku || '-',
        name: item?.name || '-',
        sellerprice:
          item?.productVariants_listPrice != null
            ? `₹${(item.productVariants_listPrice / 100).toFixed(2)}`
            : '-',
        status: item?.upload_status || '-',
      })) || []
    );
  };

  const base = useMasterEntityList<ProductRecord>({
    entity: MasterEntity.PRODUCT_MASTER,
    mapResponseToRecords,
    mappingMasterKey: MasterEntity.PRODUCT_MASTER,
    sellerWorkspaceId,
  });

  const filteredProductRecords = useMemo(
    () => base.filteredRecords,
    [base.filteredRecords]
  );

  return {
    config: base.config,
    erpSystemCode: base.erpSystemCode,
    isOnline: base.isOnline,
    isProductMapped: base.isMapped,
    loading: base.loading,
    selectedId: base.selectedId,
    dropdownOptions: base.dropdownOptions,
    statusFilter: base.statusFilter,
    showFilter: base.showFilter,
    tempStatusFilter: base.tempStatusFilter,
    currentPage: base.currentPage,
    totalPages: base.totalPages,
    productRecords: base.records,
    filteredProductRecords,
    popupRef: base.popupRef,
    setShowFilter: base.setShowFilter,
    setTempStatusFilter: base.setTempStatusFilter,
    applyFilter: base.applyFilter,
    clearFilter: base.clearFilter,
    onDropdownClick: base.onDropdownClick,
    handleDropdownChange: base.handleDropdownChange,
    setCurrentPage: base.setCurrentPage,
  } as const;
};
