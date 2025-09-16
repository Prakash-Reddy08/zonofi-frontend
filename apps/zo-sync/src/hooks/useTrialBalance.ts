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
  const [isTrialBalanceMapped, setIsTrialBalanceMapped] =
    useState<boolean>(false);
  const [trialBalanceRecords, setTrialBalanceRecords] = useState<
    TrialBalanceRecord[]
  >(() => {
    const saved = sessionStorage.getItem('trialBalance');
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

  const fetchTrialBalanceDetails = async (override?: {
    erpSyncBatchId?: string;
  }) => {
    setLoading(true);
    try {
      const response: any = await getUploadBatchDetails({
        params: {
          pageNo: currentPage,
          pageSize: 10,
          entity: MasterEntity.TRIALBALANCE_MASTER,
          erpSystemCode,
          sellerWorkspaceId,
          ...(override?.erpSyncBatchId
            ? { erpSyncBatchId: override.erpSyncBatchId }
            : {}),
        },
      } as any);
      const records = mapResponseToRecords(response);
      setTrialBalanceRecords(records);
      setTotalPages(Math.ceil(response?.data?.totalRecords / 10));
    } catch (error) {
      console.error('Error fetching batch details:', error);
      setTrialBalanceRecords([]);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch and on page change
  useEffect(() => {
    fetchTrialBalanceDetails();
  }, [currentPage]);

  // Dropdown options fetch
  const listTrialBalanceCall = () => {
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
    listTrialBalanceCall();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Mapping check
  useEffect(() => {
    if (erpSystemCode !== 'CUSTOM') {
      setIsTrialBalanceMapped(true);
      return;
    }
    const handleCheckCustomerMapping = async () => {
      try {
        const response = await erpColumnMapping({
          params: { master: MasterEntity.TRIALBALANCE_MASTER, workspaceId },
        }).unwrap();
        setIsTrialBalanceMapped(response?.isMapped === true);
      } catch (error) {
        console.error('Error fetching TRIALBALANCE_MASTER mapping:', error);
      }
    };
    handleCheckCustomerMapping();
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

  const filteredTrialBalanceRecords = useMemo(() => {
    return trialBalanceRecords.filter((record) => {
      if (statusFilter === 'all') return true;
      if (statusFilter === 'failed')
        return record.status === ListErpUploadsStatus.FAILED;
      if (statusFilter === 'successful')
        return record.status === ListErpUploadsStatus.SUCCESSFUL;
      return true;
    });
  }, [trialBalanceRecords, statusFilter]);

  // Dropdown change handler
  const handleDropdownChange = async (selected: string) => {
    setSelectedId(selected);
    await fetchTrialBalanceDetails({ erpSyncBatchId: selected });
  };

  return {
    config,
    erpSystemCode,
    isOnline,
    isTrialBalanceMapped,
    loading,
    selectedId,
    dropdownOptions,
    statusFilter,
    showFilter,
    tempStatusFilter,
    currentPage,
    totalPages,
    trialBalanceRecords,
    filteredTrialBalanceRecords,
    popupRef,
    setShowFilter,
    setTempStatusFilter,
    applyFilter,
    clearFilter,
    onDropdownClick: listTrialBalanceCall,
    handleDropdownChange,
    setCurrentPage,
  } as const;
};
