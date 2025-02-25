import React, { useEffect, useRef, useState } from 'react';
import './priceList.scss';
import {
  getSelectedErpType,
  getUserData,
  getWorkspaceId,
  ListErpUploadsStatus,
  useAppSelector,
  useLazyGetUploadBatchUploadQuery,
  useListErpUploadsMutation,
} from '@zonofi/sync-store';
import Popup from 'reactjs-popup';
import Pagination from '../pagination/pagination';

interface PriceList {
  priceListName: string;
  code: string;
  sku: string;
  productTitle: string;
  price: string;
  priceWithMargin: string;
  customers: string[];
  mappingStatus: ListErpUploadsStatus;
  status: ListErpUploadsStatus;
}

export const usePricelist = () => {
  const workspace = useAppSelector(getUserData);
  const sellerWorkspaceId = workspace.workspaceId;
  const [selectedId, setSelectedId] = useState<string>('');
  const [getUploadBatchDetails] = useLazyGetUploadBatchUploadQuery();
  const [listErpHistoryAPI] = useListErpUploadsMutation();
  const [dropdownOptions, setDropdownOptions] = useState([]);
  const workspaceId = useAppSelector(getWorkspaceId);
  const erpSystemCode = useAppSelector(getSelectedErpType);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [priceListRecords, setpriceListRecords] = useState<PriceList[]>(() => {
    const savedLedgers = sessionStorage.getItem('pricelists');
    return savedLedgers ? JSON.parse(savedLedgers) : [];
  });
  const [customersListDrawer, setCustomersListDrawer] = useState<{
    open: boolean;
    customerList: {
      customerId: string;
      customerName: string;
    }[];
  }>({
    open: false,
    customerList: [],
  });
  const [loading, setLoading] = useState<boolean>(false);
  const popupRef = useRef<any>(null);
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'failed' | 'successful'
  >('all');
  const [showFilter, setShowFilter] = useState(false);
  const [tempStatusFilter, setTempStatusFilter] = useState<
    'all' | 'failed' | 'successful'
  >('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const updateOnlineStatus = () => {
      setIsOnline(navigator.onLine);
    };

    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);

    return () => {
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
    };
  }, []);

  const applyFilter = () => {
    setStatusFilter(tempStatusFilter);
    setShowFilter(false);
    if (popupRef.current) {
      popupRef.current.close();
    }
  };

  const clearFilter = () => {
    setTempStatusFilter('all');
    setStatusFilter('all');
    if (popupRef.current) {
      popupRef.current.close();
    }
  };

  const filteredLedgerRecords = priceListRecords.filter((pricelist) => {
    if (statusFilter === 'all') return true;
    if (statusFilter === 'failed')
      return pricelist.status === ListErpUploadsStatus.FAILED;
    if (statusFilter === 'successful')
      return pricelist.status === ListErpUploadsStatus.SUCCESSFUL;
    return true;
  });

  console.log('priceListRecords', priceListRecords);

  useEffect(() => {
    listLedgerCall();
  }, [currentPage, erpSystemCode, workspaceId]);

  useEffect(() => {
    const updateOnlineStatus = () => {
      setIsOnline(navigator.onLine);
    };

    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);

    return () => {
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
    };
  }, []);

  const getStatusTag = (status: ListErpUploadsStatus) => {
    switch (status) {
      case ListErpUploadsStatus.COLUMN_MAPPING_NOT_FOUND:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
            }}
          >
            COLUMN MAPPING NOT FOUND
          </span>
        );
      case ListErpUploadsStatus.MAPPING_NOT_FOUND:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
            }}
          >
            COLUMN MAPPING FOUND
          </span>
        );
      case ListErpUploadsStatus.READY_TO_PROCESS:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
            }}
          >
            READY TO PROCESS
          </span>
        );
      case ListErpUploadsStatus.ANALYSED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
            }}
          >
            ANALYSED
          </span>
        );
      case ListErpUploadsStatus.PREPARING:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
            }}
          >
            PREPARING
          </span>
        );
      case ListErpUploadsStatus.PROCESSING:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
            }}
          >
            PROCESSING
          </span>
        );
      case ListErpUploadsStatus.TRANSFORMED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
            }}
          >
            TRANSFORMED
          </span>
        );
      case ListErpUploadsStatus.COMPLETED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
            }}
          >
            COMPLETED
          </span>
        );
      case ListErpUploadsStatus.CONFIRMED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
            }}
          >
            CONFIRMED
          </span>
        );
      case ListErpUploadsStatus.EXISTING:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#DBE9FF',
              borderRadius: 4,
              color: '#0067FF',
              fontSize: 10,
            }}
          >
            EXISTING
          </span>
        );
      case ListErpUploadsStatus.SENTTOQUEUE:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
            }}
          >
            PROCESSING
          </span>
        );
      case ListErpUploadsStatus.SKIPPED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#8A2BE21A',
              borderRadius: 4,
              color: '#8A2BE2',
              fontSize: 10,
            }}
          >
            SKIPPED
          </span>
        );
      case ListErpUploadsStatus.FAILED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#c936311a',
              borderRadius: 4,
              color: '#c93631',
              fontSize: 10,
            }}
          >
            FAILED
          </span>
        );
      case ListErpUploadsStatus.SUCCESSFUL:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
            }}
          >
            SUCCESSFUL
          </span>
        );
      default:
        return <>-</>;
    }
  };

  const fetchLedgerDetails = async () => {
    setLoading(true);

    try {
      const params: any = {
        pageNo: currentPage,
        pageSize: 10,
        entity: 'PRICE_LIST',
        erpSystemCode,
        sellerWorkspaceId,
      };
      const response = await getUploadBatchDetails({ params });

      const pricelists: PriceList[] =
        response?.data?.records?.flatMap((item: any) => {
          const priceListItems = item?.priceListItems
            ? JSON.parse(item.priceListItems)
            : [];
          const customers =
            item?.customers?.map((customer: any) => ({
              customerId: customer?.customerCode || '-',
              customerName: customer?.customerName || '-',
            })) || [];

          return priceListItems.map((priceItem: any) => ({
            priceListName: item?.name || '-',
            code: item?.code || '-',
            sku: priceItem?.skuCode || '-',
            productTitle: priceItem?.productName || '-',
            price: priceItem?.pts || '-',
            priceWithMargin: priceItem?.ptr || '-',
            mappingStatus: item?.mapping_status || '-',
            status: item?.upload_status || '-',
            customers,
          }));
        }) || [];

      console.log(pricelists);
      setpriceListRecords(pricelists);

      setTotalPages(Math.ceil(response?.data?.totalRecords / 10));
    } catch (error) {
      console.error('Error fetching batch details:', error);
      setpriceListRecords([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLedgerDetails();
  }, [currentPage]);

  // useEffect(() => {
  //   const fetchLedgerDetails = () => {
  //     setLoading(true);

  //     const params: any = {
  //       pageNo: currentPage,
  //       pageSize: 10,
  //       entity: 'PRICE_LIST',
  //       erpSystemCode,
  //       sellerWorkspaceId,
  //     };

  //     const response = await getUploadBatchDetails({ params });

  //     const pricelists: PriceList[] =
  //       response?.data?.records?.flatMap((item: any) => {
  //         const priceListItems = item?.priceListItems ? JSON.parse(item.priceListItems) : [];
  //         const customerDetails = item?.customers || [];

  //         return priceListItems.flatMap((priceItem: any) =>
  //           customerDetails.map((customer: any) => ({
  //             priceListName: item?.name || '-',
  //             code: item?.code || '-',
  //             sku: priceItem?.skuCode || '-',
  //             productTitle: priceItem?.productName || '-',
  //             price: priceItem?.pts || '-',
  //             priceWithMargin: priceItem?.ptr || '-',
  //             mappingStatus: item?.mapping_status || '-',
  //             status: item?.upload_status || '-',
  //             customerName: customer?.customerName || '-',
  //           }))
  //         );
  //       }) || [];

  //     console.log(pricelists);
  //     setpriceListRecords(pricelists);

  //       })
  //       .catch((error) => {
  //         console.error('Error fetching batch details:', error);
  //         setpriceListRecords([]);
  //       })
  //       .finally(() => {
  //         setLoading(false);
  //       });
  //   };

  //   fetchLedgerDetails();
  // }, []);

  const listLedgerCall = () => {
    listErpHistoryAPI({
      workspaceId,
      params: {
        pageNo: currentPage,
        pageSize: 100,
        ...(erpSystemCode && { erpSystemCode }),
      },
    })
      .unwrap()
      .then((response: any) => {
        const options =
          response?.records?.map((record: any) => ({
            id: record.id,
            createdAt: record.createdAt,
          })) || [];
        setDropdownOptions(options);
      })
      .catch((error) => {
        console.error('Error fetching dropdown options:', error);
        setDropdownOptions([]);
      })
      .finally(() => {});
  };

  const onDropdownClick = () => {
    listLedgerCall();
  };

  const handleDropdownChange = async (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const selectedId = e.target.value;
    setSelectedId(selectedId);
  
    setLoading(true);
    try {
      const response: any = await getUploadBatchDetails({
        params: {
          pageNo: currentPage,
          pageSize: 10,
          ...(erpSystemCode && { erpSystemCode }),
          entity: 'PRICE_LIST',
          erpSyncBatchId: selectedId,
          sellerWorkspaceId,
        },
      });
  
      const pricelists: PriceList[] =
        response?.data?.records?.flatMap((item: any) => {
          const priceListItems = item?.priceListItems
            ? JSON.parse(item.priceListItems)
            : [];
          const customers =
            item?.customers?.map((customer: any) => ({
              customerName: customer?.customerName || '-',
            })) || [];
  
          return priceListItems.map((priceItem: any) => ({
            priceListName: item?.name || '-',
            code: item?.code || '-',
            sku: priceItem?.skuCode || '-',
            productTitle: priceItem?.productName || '-',
            price: priceItem?.pts || '-',
            priceWithMargin: priceItem?.ptr || '-',
            mappingStatus: item?.mapping_status || '-',
            status: item?.upload_status || '-',
            customers,
          }));
        }) || [];
  
      console.log(pricelists);
  
      setpriceListRecords(pricelists);
      setTotalPages(Math.ceil(response?.data?.totalRecords / 10));
    } catch (error) {
      console.error('Error fetching batch details:', error);
      setpriceListRecords([]);
    } finally {
      setLoading(false);
    }
  };
  
  return {
    erpSystemCode,
    isOnline,
    filteredLedgerRecords,
    selectedId,
    onDropdownClick,
    handleDropdownChange,
    loading,
    dropdownOptions,
    currentPage,
    totalPages,
    setCurrentPage,
    setCustomersListDrawer,
    getStatusTag,
    customersListDrawer,
  };
};
