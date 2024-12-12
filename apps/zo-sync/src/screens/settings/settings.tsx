import React, { useEffect, useState } from 'react';
import {
  dispatch,
  getSettingsPreference,
  updateMyCompany,
  updatePreferences,
  useAppSelector,
} from '@zonofi/sync-store';
import './settings.scss';
import { useLocation } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import { tallyCompaniesRequestPayload } from '@zonofi/sync-components';

export const Settings: React.FC = () => {
  const location = useLocation();
  const getSettingsConfig = useAppSelector(getSettingsPreference);
  const [config, setConfig] = useState({
    ipAddress: '',
    port: '',
    syncType: 'Manual Sync',
    frequency: 1,
  });
  const [isSaved, setIsSaved] = useState(false);
  const [isChanged, setChanged] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(
      updatePreferences({
        ipAddress: config?.ipAddress,
        port: config?.port,
        folderPath: undefined,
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
    setIsSaved(false);
  };

  useEffect(() => {
    setConfig({
      ipAddress: getSettingsConfig?.ipAddress,
      port: getSettingsConfig?.port,
      syncType: getSettingsConfig?.syncType,
      frequency: getSettingsConfig?.frequency,
    });
  }, [location?.pathname]);

  useEffect(() => {
    if (config?.ipAddress || config?.port) {
      const hostname = config?.ipAddress 
      ? `http://${config.ipAddress}:${config.port}` 
      : `http://localhost:${config?.port}`;
      // @ts-ignore
      window.electron
        .getCompanies({
          hostname: hostname,
          xmlReqData: tallyCompaniesRequestPayload,
        })
        .then((response) => {
          const parser = new DOMParser();
          const xmlDoc = parser.parseFromString(response, 'application/xml');
            const company = xmlDoc.querySelector('COMPANY > NAME');
          if (company) {
            const companyNameFromXml = company.textContent;
            // console.log('response',companyNameFromXml);
            dispatch(updateMyCompany(companyNameFromXml));
          }
        })
        .catch((error) => {
          console.error('Error fetching companies:', error);
        });
    }
  }, [config]);
  

  return (
    <div className="settings">
      <ToastContainer />
      <div className="setting_top_sec">
        <h2>Settings</h2>
        <p>Setup host & port, sync frequency, which kind of vouchers to sync</p>
      </div>
      <form onSubmit={handleSubmit}>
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
          <button type="submit" className="save-btn" disabled={!isChanged}>
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};
