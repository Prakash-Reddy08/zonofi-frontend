import { useMemo } from 'react';
import moment from 'moment';
import {
  ListErpUploadsStatus,
  useAppSelector,
  getUserData,
} from '@zonofi/sync-store';
import { MasterEntity } from '../screens/companies/enums';
import { useMasterEntityList } from './useMasterEntityList';

export interface OrderInboundRecord {
  orderNumber: string;
  customerName: string;
  orderDate: string;
  totalOrderValue: string;
  status: ListErpUploadsStatus | string;
}

export const useOrderInbound = () => {
  const workspace = useAppSelector(getUserData);
  const sellerWorkspaceId = workspace.workspaceId;

  const mapResponseToRecords = (response: any): OrderInboundRecord[] => {
    return (
      response?.data?.records?.map((item: any) => ({
        orderNumber:
          item?.erpOrderNumber ||
          item?.refOrderNumber ||
          item?.docNumber ||
          '-',
        customerName: item?.customerName || '-',
        orderDate:
          (item?.order_date && moment(item?.order_date).format('DD/MM/YYYY')) ||
          (item?.orderDate && moment(item?.orderDate).format('DD/MM/YYYY')) ||
          '-',
        totalOrderValue:
          (item?.totalOrderValue != null
            ? item?.totalOrderValue?.toString?.() || `${item?.totalOrderValue}`
            : '-') || '-',
        status: item?.upload_status || '-',
      })) || []
    );
  };

  const base = useMasterEntityList<OrderInboundRecord>({
    entity: MasterEntity.ORDER_INBOUND,
    mapResponseToRecords,
    mappingMasterKey: MasterEntity.ORDER_INBOUND,
    sellerWorkspaceId,
  });

  const filteredOrderRecords = useMemo(
    () => base.filteredRecords,
    [base.filteredRecords]
  );

  return {
    config: base.config,
    erpSystemCode: base.erpSystemCode,
    isOnline: base.isOnline,
    isOrderInboundMapped: base.isMapped,
    loading: base.loading,
    selectedId: base.selectedId,
    dropdownOptions: base.dropdownOptions,
    statusFilter: base.statusFilter,
    showFilter: base.showFilter,
    tempStatusFilter: base.tempStatusFilter,
    currentPage: base.currentPage,
    totalPages: base.totalPages,
    orderRecords: base.records,
    filteredOrderRecords,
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
