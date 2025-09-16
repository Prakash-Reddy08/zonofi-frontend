import { useMemo } from 'react';
import moment from 'moment';
import {
  ListErpUploadsStatus,
  useAppSelector,
  getUserData,
} from '@zonofi/sync-store';
import { MasterEntity } from '../screens/companies/enums';
import { useMasterEntityList } from './useMasterEntityList';

export interface InvoiceRecord {
  invoiceNumber: string;
  invoiceDate: string;
  customerName: string;
  invoiceAmount: string;
  invoiceStatus: string;
  status: ListErpUploadsStatus | string;
}

export const useInvoices = () => {
  const workspace = useAppSelector(getUserData);
  const sellerWorkspaceId = workspace.workspaceId;

  const mapResponseToRecords = (response: any): InvoiceRecord[] => {
    return (
      response?.data?.records?.map((item: any) => ({
        invoiceNumber: item?.docNumber || 'N/A',
        invoiceDate: item?.createdAt
          ? moment(item?.createdAt).format('DD/MM/YYYY, hh:mm a')
          : '-',
        customerName: item?.customerName || '-',
        invoiceAmount:
          item?.invoiceAmount != null
            ? `₹${(Number(item.invoiceAmount) / 100).toFixed(2)}`
            : '-',
        invoiceStatus: item?.invoiceStatus || '-',
        status: item?.upload_status || '-',
      })) || []
    );
  };

  const base = useMasterEntityList<InvoiceRecord>({
    entity: MasterEntity.INVOICE_INBOUND,
    mapResponseToRecords,
    mappingMasterKey: MasterEntity.INVOICE_INBOUND,
    sellerWorkspaceId,
  });

  const filteredInvoiceRecords = useMemo(
    () => base.filteredRecords,
    [base.filteredRecords]
  );

  return {
    config: base.config,
    erpSystemCode: base.erpSystemCode,
    isOnline: base.isOnline,
    isInvoiceMapped: base.isMapped,
    loading: base.loading,
    selectedId: base.selectedId,
    dropdownOptions: base.dropdownOptions,
    tempStatusFilter: base.tempStatusFilter,
    filteredInvoiceRecords,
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
