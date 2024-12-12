import React, { useEffect, useState } from 'react';
import {
  dispatch,
  getSelectedErpType,
  getSettingsPreference,
  updatePreferences,
  useAppSelector,
} from '@zonofi/sync-store';
import './settings.scss';
import { useLocation } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';

export const Settings: React.FC = () => {
  const location = useLocation();
  const getSettingsConfig = useAppSelector(getSettingsPreference);
  const selectedErpType = useAppSelector(getSelectedErpType);

  const [config, setConfig] = useState({
    ipAddress: '',
    port: '',
    syncType: 'Manual Sync',
    frequency: 1,
    folderPath: '',
  });
  const [isSaved, setIsSaved] = useState(false);
  const [isChanged, setChanged] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(
      updatePreferences({
        ipAddress: config?.ipAddress,
        port: config?.port,
        folderPath: config?.folderPath,
        syncType: config?.syncType,
        frequency: config?.frequency,
        scheduler: {
          type: undefined,
          frequenncy: undefined,
        },
      })
    );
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

  const syncNow = () => {};

  useEffect(() => {
    setConfig({
      ipAddress: getSettingsConfig?.ipAddress,
      port: getSettingsConfig?.port,
      syncType: getSettingsConfig?.syncType,
      frequency: getSettingsConfig?.frequency,
      folderPath: getSettingsConfig?.folderPath,
    });
  }, [location?.pathname]);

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
            <button className="sync-now-btn" onClick={syncNow}>
              Sync Now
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
