import { useMemo } from 'react';
import moment from 'moment';
import {
  ListErpUploadsStatus,
  useAppSelector,
  getUserData,
} from '@zonofi/sync-store';
import { MasterEntity } from '../screens/companies/enums';
import { useMasterEntityList } from './useMasterEntityList';

export interface TrialBalanceRecord {
  customerCode: string;
  customerName: string;
  fromDate: string;
  toDate: string;
  openingBalance: string;
  closingBalance: string;
  status: ListErpUploadsStatus | string;
  reason: string;
}

export const useTrialBalance = () => {
  const workspace = useAppSelector(getUserData);
  const sellerWorkspaceId = workspace.workspaceId;

  const mapResponseToRecords = (response: any): TrialBalanceRecord[] => {
    return (
      response?.data?.records?.map((item: any) => ({
        customerCode: item?.customerCode || '-',
        customerName: item?.customerName || '-',
        fromDate: item?.fromDate
          ? moment(item?.fromDate).format('DD/MM/YYYY')
          : '-',
        toDate: item?.toDate ? moment(item?.toDate).format('DD/MM/YYYY') : '-',
        openingBalance:
          item?.openingBalance?.toString?.() || item?.openingBalance || '-',
        closingBalance:
          item?.closingBalance?.toString?.() || item?.closingBalance || '-',
        status: item?.upload_status || '-',
        reason: item?.mdmerror?.message || '-',
      })) || []
    );
  };
  const base = useMasterEntityList<TrialBalanceRecord>({
    entity: MasterEntity.TRIALBALANCE_MASTER,
    mapResponseToRecords,
    mappingMasterKey: MasterEntity.TRIALBALANCE_MASTER,
    sellerWorkspaceId,
  });

  const filteredTrialBalanceRecords = useMemo(
    () => base.filteredRecords,
    [base.filteredRecords]
  );

  return {
    config: base.config,
    erpSystemCode: base.erpSystemCode,
    isOnline: base.isOnline,
    isTrialBalanceMapped: base.isMapped,
    loading: base.loading,
    selectedId: base.selectedId,
    dropdownOptions: base.dropdownOptions,
    statusFilter: base.statusFilter,
    showFilter: base.showFilter,
    tempStatusFilter: base.tempStatusFilter,
    currentPage: base.currentPage,
    totalPages: base.totalPages,
    trialBalanceRecords: base.records,
    filteredTrialBalanceRecords,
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
