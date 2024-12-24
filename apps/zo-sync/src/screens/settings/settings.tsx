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
import { useLocation, useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';

export const Settings: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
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
  const [isConfigChecked, setConfigChecked] = useState(false);
  const [isFirstTime, setIsFirstTime] = useState(true);
  useEffect(() => {
    const visited = localStorage.getItem('visited');
    const changesSaved = localStorage.getItem('settingsSaved');
    if (visited && changesSaved === 'true') {
      setIsFirstTime(false);
    } else {
      localStorage.setItem('visited', 'true');
    }
  }, []);

  const SaveChangesNavigation = () => {
    if (selectedErpType === 'TALLY') {
      navigate('/home?screen=companies');
    } else {
      navigate('/home?screen=syncHistory');
    }
  };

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
      })
    );
    // @ts-ignore
    window.electron?.getPreferences()?.then((pref) => {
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
        },
      });
    });
    setIsSaved(true);
    setChanged(false);
    localStorage.setItem('settingsSaved', 'true'); // Save the flag to localStorage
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

  // Handle click on "Check Configuration" to switch to the form UI (Code 2)
  const handleCheckConfiguration = () => {
    setConfigChecked(true);
  };

  const handleGoToWebApp = () => {
    window.open('https://app-prod.zono.digital/', '_blank');
  };

  return (
    <div className="settings">
      <ToastContainer />
      <div
        className={`instructions-and-form ${
          isConfigChecked ? 'show-form' : ''
        }`}
      >
        {!isConfigChecked && isFirstTime && !localStorage.getItem('settingsSaved') ? (
          <div className="instructions">
            <div className="setting_top_sec">
              <h2>Settings</h2>
              <p>
                Choose a folder on your system to sync files, set frequency and
                type of sync.
              </p>
            </div>
            <div className="errormsg">
              Column mapping configuration is not set up for your account! To
              proceed with file synchronization, complete the required setup in
              the web app.
            </div>
            <div className="inst_steps">
              <h3>Step-by-Step Instructions:</h3>
              <h5>Step 1:</h5>
              <p>
                Go to the web app:{' '}
                <a href="https://app-prod.zono.digital" target="_blank">
                  https://app-prod.zono.digital/
                </a>{' '}
                and configure column mapping settings.
                <br />
                Location: Setting / Import / ERP Data Sync / New Data Sync
              </p>
              <h5>Step 2: Upload the following Master files</h5>
              <ul>
                <li>Customers</li>
                <li>Products</li>
                <li>Ledger</li>
              </ul>
              <h5>Step 3:</h5>
              <p>
                Once configuration is complete, return to this extension to
                start syncing files from the selected local folder.
              </p>
              <div className="btn_sec">
                <button
                  type="button"
                  className="goToWebApp"
                  onClick={handleGoToWebApp}
                >
                  Go to Web App
                </button>
                <button
                  type="button"
                  className="checkConfiguration"
                  onClick={handleCheckConfiguration}
                >
                  Check Configuration
                </button>
              </div>
            </div>
          </div>
        ) : (
          // Show Code 2 UI (Settings Form)
          <div>
            <div className="setting_top_sec">
              <h2>Settings</h2>
              <p>
                Setup host & port, sync frequency, which kind of vouchers to
                sync
              </p>
            </div>
            <form onSubmit={handleSubmit}>
              {selectedErpType === 'TALLY' ? (
                <>
                  <div className="form-group">
                    <label htmlFor="ipAddress">IP Address:</label>
                    <input
                      type="text"
                      id="ipAddress"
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
                      onChange={(e) =>
                        onChangeVal('folderPath', e.target.value)
                      }
                    />
                    <button
                      onClick={handleSelectFolder}
                      className="select-folder-btn"
                      disabled={isSyncing}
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
              </div>

              <div className="form-group arrow">
                <label htmlFor="syncFrequency">Sync Frequency:</label>
                <select
                  id="syncFrequency"
                  value={config?.frequency}
                  onChange={(e) => onChangeVal('frequency', e.target.value)}
                  disabled={config?.syncType === 'Manual Sync'}
                >
                  <option value="15">Every 15 Minutes</option>
                  <option value="30">Every 30 Minutes</option>
                  <option value="60">Every 60 Minutes</option>
                </select>
              </div>

              <div className="savebutton">
                <button
                  type="submit"
                  className="save-btn"
                  disabled={!isChanged}
                  onClick={SaveChangesNavigation}
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
