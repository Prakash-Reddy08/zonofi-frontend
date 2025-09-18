import { useMemo } from 'react';
import moment from 'moment';
import {
  ListErpUploadsStatus,
  useAppSelector,
  getUserData,
} from '@zonofi/sync-store';
import { MasterEntity } from '../screens/companies/enums';
import { useMasterEntityList } from './useMasterEntityList';

export interface LedgerRecord {
  transactionRefNumber: string;
  customerName: string;
  paymentDate: string;
  paymentId: string;
  amountPaid: string;
  transactionType: string;
  status: ListErpUploadsStatus | string;
}

export const useLedgers = () => {
  const workspace = useAppSelector(getUserData);
  const sellerWorkspaceId = workspace.workspaceId;

  const mapResponseToRecords = (response: any): LedgerRecord[] => {
    return (
      response?.data?.records?.map((item: any) => ({
        transactionRefNumber: item?.transactionReferenceCode || '-',
        customerName: item?.customerFirmName || '-',
        paymentDate: item?.transactionDate
          ? moment(item?.transactionDate).format('DD/MM/YYYY, hh:mm a')
          : '-',
        paymentId: item?.docNumber || '-',
        amountPaid: item?.transactionAmount || '-',
        transactionType: item?.transactionType || '-',
        status: item?.upload_status || '-',
      })) || []
    );
  };

  const base = useMasterEntityList<LedgerRecord>({
    entity: MasterEntity.LEDGER_DETAILS,
    mapResponseToRecords,
    mappingMasterKey: MasterEntity.LEDGER_DETAILS,
    sellerWorkspaceId,
  });

  const filteredLedgerRecords = useMemo(
    () => base.filteredRecords,
    [base.filteredRecords]
  );

  return {
    config: base.config,
    erpSystemCode: base.erpSystemCode,
    isOnline: base.isOnline,
    isLedgerMapped: base.isMapped,
    loading: base.loading,
    selectedId: base.selectedId,
    dropdownOptions: base.dropdownOptions,
    tempStatusFilter: base.tempStatusFilter,
    filteredLedgerRecords,
    currentPage: base.currentPage,
    totalPages: base.totalPages,
    popupRef: base.popupRef,
    setTempStatusFilter: base.setTempStatusFilter,
    applyFilter: base.applyFilter,
    clearFilter: base.clearFilter,
    onDropdownClick: base.onDropdownClick,
    handleDropdownChange: base.handleDropdownChange,
    setCurrentPage: base.setCurrentPage,
  } as const;
};
