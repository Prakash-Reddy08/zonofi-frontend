import React, { useEffect, useState } from 'react';
import {
  dispatch,
  getSelectedErpType,
  getSettingsPreference,
  getWorkspace,
  getWorkspaceId,
  updatePreferences,
  useAppSelector,
  useErpFileUploadMutation,
} from '@zonofi/sync-store';
import './settings.scss';
import { useLocation } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';

export const Settings: React.FC = () => {
  const location = useLocation();
  const getSettingsConfig = useAppSelector(getSettingsPreference);
  const selectedErpType = useAppSelector(getSelectedErpType);
  const workspaceId = useAppSelector(getWorkspaceId);
  const companyCode = useAppSelector(getWorkspace)?.code;
  const [status, setStatus] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);
  const [erpFileUploadAPI, erpFileUploadAPIResponse] =
    useErpFileUploadMutation();

  const [config, setConfig] = useState({
    ipAddress: '',
    port: '',
    syncType: 'Manual Sync',
    frequency: 1,
    folderPath: '',
    startDate: '',
  });
  const [isSaved, setIsSaved] = useState(false);
  const [isChanged, setChanged] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(
      updatePreferences({
        ipAddress: config?.ipAddress,
        port: config?.port,
        startDate: config?.startDate,
        folderPath: config?.folderPath,
        syncType: config?.syncType,
        frequency: config?.frequency,
        scheduler: {
          type: undefined,
          frequenncy: undefined,
        },
      })
    );
    // @ts-ignore
    window.electron?.getPreferences()?.then((pref) => {
      console.log('Preferences Response:', pref);
      // @ts-ignore
      window.electron.setPreferences({
        ...pref,
        settings: {
          ipAddress: config?.ipAddress,
          port: config?.port,
          startDate: config?.startDate,
          folderPath: config?.folderPath,
          syncType: config?.syncType,
          frequency: config?.frequency,
          scheduler: {
            type: undefined,
            frequenncy: undefined,
          },
        },
      });
    });
    setIsSaved(true);
    setChanged(false);
    toast.success('Changes saved successfully!');
  };

  const onChangeVal = (name, value) => {
    const temp = { ...config };
    temp[name] = value;
    setConfig({ ...temp });
    setChanged(true);
  };

  const handleSelectFolder = async () => {
    //@ts-ignore
    window.electron
      .selectFolder()
      .then((response) => {
        console.log('Raw API Response:', response);
        if (response?.success) {
          onChangeVal('folderPath', response?.folderPath);
        } else {
          console.log('Folder selection was canceled.');
        }
      })
      .catch((error) => {
        console.error('Error fetching companies:', error);
      });
  };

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
                syncType: 'Manual',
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
  }, [erpFileUploadAPIResponse]);

  useEffect(() => {
    setConfig({
      ipAddress: getSettingsConfig?.ipAddress,
      port: getSettingsConfig?.port,
      startDate: getSettingsConfig?.startDate,
      syncType: getSettingsConfig?.syncType,
      frequency: getSettingsConfig?.frequency,
      folderPath: getSettingsConfig?.folderPath,
    });
  }, [location?.pathname]);

  useEffect(() => {
    //@ts-ignore
    window.electron?.getPreferences()?.then((pref) => {
      console.log('Preferences Response:', pref);
      dispatch(
        updatePreferences({
          ipAddress: pref?.settings?.ipAddress,
          port: pref?.settings?.port,
          startDate: pref?.settings?.startDate,
          folderPath: pref?.settings?.folderPath,
          syncType: pref?.settings?.syncType,
          frequency: pref?.settings?.frequency,
          scheduler: {
            type: undefined,
            frequenncy: undefined,
          },
        })
      );
    });
  }, []);

  return (
    <div className="settings">
      <ToastContainer />
      <div className="setting_top_sec">
        <h2>Settings</h2>
        <p>Setup host & port, sync frequency, which kind of vouchers to sync</p>
      </div>
      <form onSubmit={handleSubmit}>
        {selectedErpType === 'TALLY' ? (
          <>
            <div className="form-group">
              <label htmlFor="ipAddress">IP Address:</label>
              <input
                type="text"
                id="ipAddress"
                placeholder="Ex: localhost"
                value={config?.ipAddress}
                onChange={(e) => onChangeVal('ipAddress', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="port">Port:</label>
              <input
                type="text"
                id="port"
                placeholder="9000"
                value={config?.port}
                onChange={(e) => onChangeVal('port', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="startDate">Start Date:</label>
              <input
                type="text"
                id="startDate"
                placeholder="DD-MM-YYYY"
                value={config?.startDate}
                onChange={(e) => onChangeVal('startDate', e.target.value)}
              />
            </div>
          </>
        ) : (
          <div>
            <div className="form-group">
              <label htmlFor="port">Folder Path:</label>
              <input
                type="text"
                id="path"
                placeholder="Ex: D:/Documents/UserName/Desktop/Tally"
                value={config?.folderPath}
                onChange={(e) => onChangeVal('folderPath', e.target.value)}
              />
              <button
                onClick={handleSelectFolder}
                className="select-folder-btn"
                disabled={erpFileUploadAPIResponse?.isLoading || isSyncing}
              >
                <span>Select Folder</span>
              </button>
            </div>
          </div>
        )}

        <div className="form-group">
          <label>Sync Type:</label>
          <div className="radio-group">
            <label
              className={`custom-radio ${
                config?.syncType === 'Automatic Sync' ? 'select' : ''
              }`}
            >
              <input
                type="radio"
                name="syncType"
                value="Automatic Sync"
                checked={config?.syncType === 'Automatic Sync'}
                onChange={(e) => onChangeVal('syncType', e.target.value)}
              />
              <span className="radio-icon"></span>
              Automatic Sync
            </label>
            <label
              className={`custom-radio ${
                config?.syncType === 'Manual Sync' ? 'select' : ''
              }`}
            >
              <input
                type="radio"
                name="syncType"
                value="Manual Sync"
                checked={config?.syncType === 'Manual Sync'}
                onChange={(e) => onChangeVal('syncType', e.target.value)}
              />
              <span className="radio-icon"></span>
              Manual Sync
            </label>
          </div>
          {selectedErpType === 'CUSTOM' && config?.syncType === 'Manual Sync' && (
            <button className="sync-now-btn" onClick={syncNow} type="button">
              {erpFileUploadAPIResponse?.isLoading || isSyncing ? (
                <div className="sync-now-btn-loading-spinner" />
              ) : (
                <span>Sync Now</span>
              )}
            </button>
          )}
        </div>

        <div className="form-group arrow">
          <label htmlFor="syncFrequency">Sync Frequency:</label>
          <select
            id="syncFrequency"
            value={config?.frequency}
            onChange={(e) => onChangeVal('frequency', e.target.value)}
            disabled={config?.syncType === 'Manual Sync'}
          >
            <option value="1">Every 15 Minutes</option>
            <option value="2">Every 30 Minutes</option>
            <option value="3">Every 60 Minutes</option>
          </select>
        </div>

        <div className="savebutton">
          {/* <button type="submit" className={`save-btn`}>
            Save Changes
          </button> */}
          {/* {isSaved && (
            <button type="button" className="change-saved-btn">
              Changes Saved
            </button>
          )} */}
          <button type="submit" className="save-btn" disabled={!isChanged}>
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};
