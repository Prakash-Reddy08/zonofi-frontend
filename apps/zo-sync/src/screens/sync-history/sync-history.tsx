import React, { useEffect, useState } from 'react';
import './sync-history.scss';
import { ZO_SVGS } from '../../assets/svg';
import { ZO_SYNC_PNGS } from '../../assets/png';
import { useSyncHistory } from './hooks/useSyncHistory';
import { AllInclusiveTable } from '@zonofi/sync-components';
import {
  getSelectedErpType,
  getSettingsPreference,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useErpFileUploadMutation,
} from '@zonofi/sync-store';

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
  const { isPageLoading, listErpHistoryAPIResponse, columns, tableData, fetchData, Refreshing } =
    useSyncHistory();
  const workspaceId = useAppSelector(getWorkspaceId);
  const config = useAppSelector(getSettingsPreference);
  const [status, setStatus] = useState('');
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isSyncing, setIsSyncing] = useState(false);
  const selectedErpType = useAppSelector(getSelectedErpType);
  const companyCode = useAppSelector(getWorkspace)?.code;
  const [erpFileUploadAPI, erpFileUploadAPIResponse] =
    useErpFileUploadMutation();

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
          <div className="left">
            {/* <h2>Products</h2> */}
            <p>Sync Historys</p>
          </div>
          <div className="right">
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
            <li className="refresh">
              <button onClick={fetchData}
              title="Click to get latest Sync history">
              {Refreshing ? 'Refreshing...' : 'Refresh'}
              </button>
            </li>
            <select
              id="syncFrequency"
              value={syncFrequency}
              onChange={(e) => setSyncFrequency(e.target.value)}
            >
              <option value="Todays Sync">Todays Sync</option>
              <option value="Yesterday Sync">Yesterday Sync</option>
            </select>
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
