import { useMemo } from 'react';
import {
  ListErpUploadsStatus,
  useAppSelector,
  getUserData,
} from '@zonofi/sync-store';
import { MasterEntity } from '../screens/companies/enums';
import { useMasterEntityList } from './useMasterEntityList';

export interface CustomerRecord {
  customerId: string;
  name: string;
  status: ListErpUploadsStatus | string;
  firmName: string;
  gstNumber: string;
  mobileNumber: string;
  customerCode: string;
}

export const useCustomers = () => {
  const workspace = useAppSelector(getUserData);
  const sellerWorkspaceId = workspace.workspaceId;

  const mapResponseToRecords = (response: any): CustomerRecord[] => {
    return (
      response?.data?.records?.map((item: any) => {
        const suggestedMapping = item?.mapping_suggested?.[0] || {};
        return {
          customerId: item?.id || '-',
          name: item?.customerDetails_name || '-',
          status: item?.upload_status || '-',
          firmName: item?.customerDetails_companyName || '-',
          gstNumber: suggestedMapping?.gstin || '-',
          mobileNumber: item?.phone || '-',
          customerCode: suggestedMapping?.distributorCode || '-',
        };
      }) || []
    );
  };

  const base = useMasterEntityList<CustomerRecord>({
    entity: MasterEntity.CUSTOMER_MASTER,
    mapResponseToRecords,
    mappingMasterKey: MasterEntity.CUSTOMER_MASTER,
    sellerWorkspaceId,
  });

  const filteredCustomerRecords = useMemo(
    () => base.filteredRecords,
    [base.filteredRecords]
  );

  return {
    config: base.config,
    erpSystemCode: base.erpSystemCode,
    isOnline: base.isOnline,
    isCustomerMapped: base.isMapped,
    loading: base.loading,
    selectedId: base.selectedId,
    dropdownOptions: base.dropdownOptions,
    statusFilter: base.statusFilter,
    showFilter: base.showFilter,
    tempStatusFilter: base.tempStatusFilter,
    currentPage: base.currentPage,
    totalPages: base.totalPages,
    customerRecords: base.records,
    filteredCustomerRecords,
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
