import { useEffect, useMemo, useRef, useState } from 'react';
import {
  getSelectedErpType,
  getSettingsPreference,
  getWorkspaceId,
  ListErpUploadsStatus,
  useAppSelector,
  useGetErpColumnMappingMutation,
  useLazyGetUploadBatchUploadQuery,
  useListErpUploadsMutation,
} from '@zonofi/sync-store';

export type StatusFilter = 'all' | 'failed' | 'successful';

export interface DropdownOption {
  id: string;
  fileName: string;
}

export interface UseMasterEntityListParams<TRecord> {
  entity: string;
  mapResponseToRecords: (response: any) => TRecord[];
  mappingMasterKey: string;
  sellerWorkspaceId: string;
}

export interface UseMasterEntityListResult<TRecord> {
  config: any;
  erpSystemCode: string;
  isOnline: boolean;
  isMapped: boolean;
  loading: boolean;
  selectedId: string;
  dropdownOptions: DropdownOption[];
  statusFilter: StatusFilter;
  showFilter: boolean;
  tempStatusFilter: StatusFilter;
  currentPage: number;
  totalPages: number;
  records: TRecord[];
  filteredRecords: TRecord[];
  popupRef: any;
  setShowFilter: (v: boolean) => void;
  setTempStatusFilter: (v: StatusFilter) => void;
  applyFilter: () => void;
  clearFilter: () => void;
  onDropdownClick: () => void;
  handleDropdownChange: (selected: string) => Promise<void>;
  setCurrentPage: (page: number) => void;
}

export const useMasterEntityList = <
  TRecord extends { status: ListErpUploadsStatus | string },
>(
  params: UseMasterEntityListParams<TRecord>
): UseMasterEntityListResult<TRecord> => {
  const { entity, mapResponseToRecords, mappingMasterKey, sellerWorkspaceId } =
    params;

  const erpSystemCode = useAppSelector(getSelectedErpType);
  const workspaceId = useAppSelector(getWorkspaceId);
  const config = useAppSelector(getSettingsPreference);

  const [getUploadBatchDetails] = useLazyGetUploadBatchUploadQuery();
  const [listErpHistoryAPI] = useListErpUploadsMutation();
  const [erpColumnMapping] = useGetErpColumnMappingMutation();

  const [selectedId, setSelectedId] = useState<string>('');
  const [dropdownOptions, setDropdownOptions] = useState<DropdownOption[]>([]);
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [isMapped, setIsMapped] = useState<boolean>(false);
  const [records, setRecords] = useState<TRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const popupRef = useRef<any>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [showFilter, setShowFilter] = useState<boolean>(false);
  const [tempStatusFilter, setTempStatusFilter] = useState<StatusFilter>('all');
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

  const fetchRecords = async (override?: { erpSyncBatchId?: string }) => {
    setLoading(true);
    try {
      const response: any = await getUploadBatchDetails({
        params: {
          pageNo: currentPage,
          pageSize: 10,
          entity,
          erpSystemCode,
          sellerWorkspaceId,
          ...(override?.erpSyncBatchId
            ? { erpSyncBatchId: override.erpSyncBatchId }
            : {}),
        },
      } as any);
      const mapped = mapResponseToRecords(response);
      setRecords(mapped);
      setTotalPages(Math.ceil(response?.data?.totalRecords / 10));
    } catch (error) {
      console.error('Error fetching batch details:', error);
      setRecords([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, [currentPage]);

  const listBatches = () => {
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
    listBatches();
  }, []);

  // Mapping check
  useEffect(() => {
    if (erpSystemCode !== 'CUSTOM') {
      setIsMapped(true);
      return;
    }
    const checkMapping = async () => {
      try {
        const response = await erpColumnMapping({
          params: { master: mappingMasterKey, workspaceId },
        }).unwrap();
        setIsMapped(response?.isMapped === true);
      } catch (error) {
        console.error(`Error fetching ${mappingMasterKey} mapping:`, error);
      }
    };
    checkMapping();
  }, [workspaceId, erpSystemCode, mappingMasterKey, erpColumnMapping]);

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

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      if (statusFilter === 'all') return true;
      if (statusFilter === 'failed')
        return record.status === ListErpUploadsStatus.FAILED;
      if (statusFilter === 'successful')
        return record.status === ListErpUploadsStatus.SUCCESSFUL;
      return true;
    });
  }, [records, statusFilter]);

  const handleDropdownChange = async (selected: string) => {
    setSelectedId(selected);
    await fetchRecords({ erpSyncBatchId: selected });
  };

  return {
    config,
    erpSystemCode,
    isOnline,
    isMapped,
    loading,
    selectedId,
    dropdownOptions,
    statusFilter,
    showFilter,
    tempStatusFilter,
    currentPage,
    totalPages,
    records,
    filteredRecords,
    popupRef,
    setShowFilter,
    setTempStatusFilter,
    applyFilter,
    clearFilter,
    onDropdownClick: listBatches,
    handleDropdownChange,
    setCurrentPage,
  } as const;
};
