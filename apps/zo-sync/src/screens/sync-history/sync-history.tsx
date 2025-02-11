import React, { useEffect, useRef, useState } from 'react';
import './sync-history.scss';
import { ZO_SVGS } from '../../assets/svg';
import { ZO_SYNC_PNGS } from '../../assets/png';
import { useSyncHistory } from './hooks/useSyncHistory';
import { AllInclusiveTable } from '@zonofi/sync-components';
import { DateRange } from 'react-date-range';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import { getTallySalesOrderInsert } from '@zonofi/sync-components';
import {
  getSelectedErpType,
  getSettingsPreference,
  getUserData,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useErpFileUploadMutation,
  useGetSalesOrdersMutation,
  useListErpUploadsMutation,
} from '@zonofi/sync-store';
import { width } from '@mui/system';

interface History {
  date: string;
  company: string;
  products: string;
  customers: string;
  vouchers: string;
  status: string;
}

export const Synchistory: React.FC = () => {
  const [syncFrequency, setSyncFrequency] = useState<string>('Todays Sync');
  const ErpSystemCode = useAppSelector(getSelectedErpType);
  const [state, setState] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: 'selection',
    },
  ]);
  const {
    isPageLoading,
    listErpHistoryAPIResponse,
    columns,
    tableData,
    fetchData,
    refreshing,
    isCalendarOpen,
    handleClear,
    handleDone,
    handleIconClick,
    appliedFilters,
  } = useSyncHistory({ state, setState });
  const workspaceId = useAppSelector(getWorkspaceId);
  const config = useAppSelector(getSettingsPreference);
  const [status, setStatus] = useState('');
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [salesOrderApi, resSalesOrder] = useGetSalesOrdersMutation();
  const [isSyncing, setIsSyncing] = useState(false);
  const selectedErpType = useAppSelector(getSelectedErpType);
    const userData = useAppSelector(getUserData);
  const SellerworkspaceId = userData.workspaceId;
  const companyCode = useAppSelector(getWorkspace)?.code;
  const calendarRef = useRef<HTMLDivElement>(null);
  const [erpFileUploadAPI, erpFileUploadAPIResponse] =
    useErpFileUploadMutation();

  const handleSelect = (ranges) => {
    setState([ranges.selection]);
    console.log('Start Date:', ranges.selection.startDate);
    console.log('End Date:', ranges.selection.endDate);
  };

  useEffect(() => {
    // @ts-ignore
    if (window.electron) {
      console.log('window.electron is available');
      console.log('electron called ', Math.random());
      // @ts-ignore
      window.electron.onSyncNow(syncNow);
    } else {
      console.error('window.electron is not available!');
    }
    return () => {
      // @ts-ignore
      if (window.electron) {
        // @ts-ignore
        window.electron.removeSyncDataListenerSyncNow(syncNow);
      }
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(event.target as Node)
      ) {
        handleIconClick();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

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

  function base64ToBlob(base64, mimeType = 'application/octet-stream') {
    const binaryString = atob(base64); // Decode Base64 string
    const byteArray = new Uint8Array(binaryString.length);

    for (let i = 0; i < binaryString.length; i++) {
      byteArray[i] = binaryString.charCodeAt(i);
    }

    return new Blob([byteArray], { type: mimeType });
  }

    const SyncOrder = async (): Promise<void> => {
      try {
        console.log("Starting order synchronization...");
    
        const response: any = await salesOrderApi({
          params: {
            sellerWorkspaceId: SellerworkspaceId,
            timestamp: config.salesOrderDate,
          },
        }).unwrap();
    
        console.log("Sales order data received:", response);
    
        if (Array.isArray(response) && response.length && selectedErpType === 'CUSTOM') {
          const formattedData = response.flatMap((order: any) =>
            order.lines?.map((line: any) => ({
              OrderNumber: order.refOrderNumber || "N/A",
              poNumber: order.poNumber || "N/A",
              OrderDate: order.date || "N/A",
              ProductTitle: line.name || "N/A",
              OrderedQTY: line.quantity || "N/A",
              OrderedAMT: order.total || "N/A",
              SKUCount: line.sku || "N/A",
              CustomerName: order.customerName || "N/A",
              customerCode: order.customerCode || "N/A",
              cfaCode: order.cfaCode || "N/A",
              OrderedQuantity: line.quantity || "N/A",
              TotalAmount: order.total || 0,
            })) || []
          );
    
          console.log("Formatted Data for Excel:", formattedData);
    
          // @ts-ignore
          const { success, filePath } = await window.electron.saveSalesOrdersExcel(formattedData);
    
          if (success) {
            console.log(`Excel file successfully saved at: ${filePath}`);
          } else {
            console.error("Failed to save Excel file");
            return;
          }
        } else {
          console.error("No valid orders found in the response.");
        }
          } catch (error) {
        console.error("Error in SyncOrder:", error);
      }
    };

  const syncNow = () => {
    setIsSyncing(true);
    // @ts-ignore
    window.electron
      .getLocalFiles({
        folderPath: config?.folderPath,
      })
      .then(
        (response: {
          success: boolean;
          message: string;
          files: {
            base64Content: string;
            fileName: string;
            fileType: string;
          }[];
        }) => {
          console.log('Raw API Response:', response);
          setStatus(response?.message);

          if (response?.files?.length !== 0) {
            const formData = new FormData();

            response?.files?.forEach((file) => {
              const blobFile = base64ToBlob(
                file?.base64Content,
                file?.fileType
              );
              console.log('blobFile: ', blobFile);
              formData.append('files', blobFile, `${file?.fileName}`);
            });

            console.log('formData: ', formData?.getAll('files'));

            erpFileUploadAPI({
              params: {
                syncType: 'Automatic',
                erpSystemCode: selectedErpType,
                companyCode,
              },
              workspaceId,
              body: formData,
            });
          } else {
            setIsSyncing(false);
          }
        }
      )
      .catch((error) => {
        console.error('Error fetching companies:', error);
        setIsSyncing(false);
      });
  };

  useEffect(() => {
    if (!erpFileUploadAPIResponse?.isLoading) {
      setIsSyncing(false);
    }
  }, [erpFileUploadAPIResponse?.isLoading]);

  useEffect(() => {
    if (erpFileUploadAPIResponse?.isSuccess) {
      console.log('erpFileUploadAPIResponse: ', erpFileUploadAPIResponse?.data);
      //@ts-ignore
      window.electron
        .moveLocalFiles({
          folderPath: config?.folderPath,
        })
        .then((response: { success: boolean; message: string }) => {
          setIsSyncing(false);
        })
        .catch((err) => {
          setIsSyncing(false);
        });
    }
    console.log('folderpathss');
  }, [erpFileUploadAPIResponse]);

  return (
    <div className="masters">
      {ErpSystemCode === 'TALLY' ? (
        <div className="masters_top_sec">
          <div className="tally_logo">
            <img src={ZO_SVGS.TallyLogo} alt="Tally Logo" />
          </div>
          <div className="tallyconnect_online">
            <ul>
              <li>
                <a href="/">
                  <span className="connecticon">connect icon</span>Tally
                  Connected
                </a>
                <span className="pipeline">|</span>
              </li>
              <li>
                <a href="/">
                  <span className={isOnline ? 'onlineicon' : 'offlineicon'}>
                    <img
                      src={isOnline ? ZO_SVGS.Vector : ZO_SVGS.Disconnected}
                      alt={isOnline ? 'Online Icon' : 'Offline Icon'}
                    />
                  </span>
                  {isOnline ? 'Online' : 'Offline'}
                </a>
              </li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="masters_top_sec">
          <div className="custom_logo">
            <img src={ZO_SYNC_PNGS.FolderLogo} alt="Custom Logo" />
            <span>Custom Setup</span>
          </div>
          <div className="tallyconnect_online">
            <ul>
              <li>
                <a href="/">
                  <span className="connecticon">connect icon</span>Tally
                  Connected
                </a>
                <span className="pipeline">|</span>
              </li>
              <li>
                <a href="/">
                  <span className={isOnline ? 'onlineicon' : 'offlineicon'}>
                    <img
                      src={isOnline ? ZO_SVGS.Vector : ZO_SVGS.Disconnected}
                      alt={isOnline ? 'Online Icon' : 'Offline Icon'}
                    />
                  </span>
                  {isOnline ? 'Online' : 'Offline'}
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}

      <div className="history_list_sec">
        <div className="heading">
          <div className="sync-history-container">
            <div className="left">
              <p>Sync History</p>
            </div>
            {appliedFilters && (
              <div className="applied-filters-container">
                <span className="applied-filters-text">
                  Applied Filters:
                  <span className="filters-spacing"></span>
                  {appliedFilters.startDate} - {appliedFilters.endDate}
                </span>
                <span onClick={handleClear} className="clear-filters-text">
                  Clear Filters
                </span>
              </div>
            )}
          </div>
          <div className="right">
            <div className="calender-container">
              <div className="calendar-icon-container">
                <img
                  src={ZO_SVGS.Calendar}
                  width={'25px'}
                  alt="Calendar Icon"
                  onClick={handleIconClick}
                  style={{ cursor: 'pointer', marginTop: '5px' }}
                />
              </div>
              {isCalendarOpen && (
                <div ref={calendarRef} className="calendar-container">
                  <DateRange
                    editableDateInputs={true}
                    onChange={handleSelect}
                    moveRangeOnFirstSelection={false}
                    ranges={state}
                  />
                  <div className="calendar-buttons">
                    <button onClick={handleClear} className="clear-button">
                      Clear
                    </button>

                    <button onClick={handleDone} className="done-button">
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
            {selectedErpType === 'CUSTOM' &&
              config?.syncType === 'Manual Sync' && (
                <button
                  className="sync-now-btn"
                  onClick={syncNow}
                  type="button"
                >
                  {isSyncing ? 'Syncing...' : 'Sync Now'}
                </button>                
              )}
               <button
                  className="sync-now-btn"
                  onClick={SyncOrder}
                  type="button"
                >
                  {isSyncing ? 'Syncing...' : 'Sync Order'}
                </button>

            <div className="refresh">
              <button
                onClick={fetchData}
                title="Click to get latest Sync history"
              >
                {refreshing ? 'Refreshing...' : 'Refresh'}
              </button>
            </div>
          </div>
        </div>
        {isPageLoading ? (
          <div className="page-loading-container">
            <div className="loading-spinner" />
          </div>
        ) : (
          <div className="history_list">
            <AllInclusiveTable data={tableData} columns={columns} />
          </div>
        )}
      </div>
    </div>
  );
};
