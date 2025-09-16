import { useEffect, useMemo, useRef, useState } from 'react';
import moment from 'moment';
import {
  getSelectedErpType,
  getSettingsPreference,
  getUserData,
  getWorkspaceId,
  ListErpUploadsStatus,
  useAppSelector,
  useGetErpColumnMappingMutation,
  useLazyGetUploadBatchUploadQuery,
  useListErpUploadsMutation,
} from '@zonofi/sync-store';
import { MasterEntity } from '../screens/companies/enums';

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
  const workspaceId = useAppSelector(getWorkspaceId);
  const erpSystemCode = useAppSelector(getSelectedErpType);
  const config = useAppSelector(getSettingsPreference);

  const [getUploadBatchDetails] = useLazyGetUploadBatchUploadQuery();
  const [listErpHistoryAPI] = useListErpUploadsMutation();
  const [erpColumnMapping] = useGetErpColumnMappingMutation();

  const [selectedId, setSelectedId] = useState<string>('');
  const [dropdownOptions, setDropdownOptions] = useState<
    { id: string; fileName: string }[]
  >([]);
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [isOrderInboundMapped, setIsOrderInboundMapped] =
    useState<boolean>(false);
  const [orderRecords, setOrderRecords] = useState<OrderInboundRecord[]>(() => {
    const saved = sessionStorage.getItem('orderInbound');
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = useState<boolean>(false);
  const popupRef = useRef<any>(null);
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'failed' | 'successful'
  >('all');
  const [showFilter, setShowFilter] = useState<boolean>(false);
  const [tempStatusFilter, setTempStatusFilter] = useState<
    'all' | 'failed' | 'successful'
  >('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);

  // Online/Offline listener
  useEffect(() => {
    const updateOnlineStatus = () => setIsOnline(navigator.onLine);
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    return () => {
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
    };
  }, []);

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

  const fetchOrderInboundDetails = async (override?: {
    erpSyncBatchId?: string;
  }) => {
    setLoading(true);
    try {
      const response: any = await getUploadBatchDetails({
        params: {
          pageNo: currentPage,
          pageSize: 10,
          entity: MasterEntity.ORDER_INBOUND,
          erpSystemCode,
          sellerWorkspaceId,
          ...(override?.erpSyncBatchId
            ? { erpSyncBatchId: override.erpSyncBatchId }
            : {}),
        },
      } as any);
      const records = mapResponseToRecords(response);
      setOrderRecords(records);
      setTotalPages(Math.ceil(response?.data?.totalRecords / 10));
    } catch (error) {
      console.error('Error fetching batch details:', error);
      setOrderRecords([]);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch and on page change
  useEffect(() => {
    fetchOrderInboundDetails();
  }, [currentPage]);

  // Dropdown options fetch
  const listOrderInboundCall = () => {
    listErpHistoryAPI({
      workspaceId,
      params: {
        pageNo: currentPage,
        pageSize: 100,
        ...(erpSystemCode ? { erpSystemCode } : {}),
      },
    })
      .unwrap()
      .then((response: any) => {
        const options =
          response?.records?.map((record: any) => ({
            id: record?.id,
            fileName: record?.fileName,
          })) || [];
        setDropdownOptions(options);
      })
      .catch((error) => {
        console.error('Error fetching dropdown options:', error);
        setDropdownOptions([]);
      });
  };

  useEffect(() => {
    listOrderInboundCall();
  }, []);

  // Mapping check
  useEffect(() => {
    if (erpSystemCode !== 'CUSTOM') {
      setIsOrderInboundMapped(true);
      return;
    }
    const handleCheckMapping = async () => {
      try {
        const response = await erpColumnMapping({
          params: { master: MasterEntity.ORDER_INBOUND, workspaceId },
        }).unwrap();
        setIsOrderInboundMapped(response?.isMapped === true);
      } catch (error) {
        console.error('Error fetching ORDER_INBOUND mapping:', error);
      }
    };
    handleCheckMapping();
  }, [workspaceId, erpSystemCode, erpColumnMapping]);

  // Filters
  const applyFilter = () => {
    setStatusFilter(tempStatusFilter);
    setShowFilter(false);
    if (popupRef.current) popupRef.current.close();
  };

  const clearFilter = () => {
    setTempStatusFilter('all');
    setStatusFilter('all');
    if (popupRef.current) popupRef.current.close();
  };

  const filteredOrderRecords = useMemo(() => {
    return orderRecords.filter((record) => {
      if (statusFilter === 'all') return true;
      if (statusFilter === 'failed')
        return record.status === ListErpUploadsStatus.FAILED;
      if (statusFilter === 'successful')
        return record.status === ListErpUploadsStatus.SUCCESSFUL;
      return true;
    });
  }, [orderRecords, statusFilter]);

  // Dropdown change handler
  const handleDropdownChange = async (selected: string) => {
    setSelectedId(selected);
    await fetchOrderInboundDetails({ erpSyncBatchId: selected });
  };

  return {
    config,
    erpSystemCode,
    isOnline,
    isOrderInboundMapped,
    loading,
    selectedId,
    dropdownOptions,
    statusFilter,
    showFilter,
    tempStatusFilter,
    currentPage,
    totalPages,
    orderRecords,
    filteredOrderRecords,
    popupRef,
    setShowFilter,
    setTempStatusFilter,
    applyFilter,
    clearFilter,
    onDropdownClick: listOrderInboundCall,
    handleDropdownChange,
    setCurrentPage,
  } as const;
};
