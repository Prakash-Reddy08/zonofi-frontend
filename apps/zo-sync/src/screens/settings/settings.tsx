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
  useGetErpColumnMappingMutation,
} from '@zonofi/sync-store';
import './settings.scss';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const Settings: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const getSettingsConfig = useAppSelector(getSettingsPreference);
  const selectedErpType = useAppSelector(getSelectedErpType);
  const workspaceId = useAppSelector(getWorkspaceId);
  const companyCode = useAppSelector(getWorkspace)?.code;
  const [loading, setLoading] = useState<boolean>(false);
  const [status, setStatus] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);
  const [erpFileUploadAPI, erpFileUploadAPIResponse] =
    useErpFileUploadMutation();
  const [productCustomerAlterId, setProductCustomerAlterId] = useState(null);
  const [vouchersAlterId, setVouchersAlterId] = useState(null);
  const [erpColumnMapping] = useGetErpColumnMappingMutation();
  const [isAllMapped, setIsAllMapped] = useState(false);
  const [Mapped, setMapped] = useState(false);

  const [config, setConfig] = useState({
    ipAddress: '',
    port: '9000',
    syncType: '',
    frequency: 1,
    folderPath: '',
    startDate: '',
    voucherStartDate: '',
    salesOrderDate: '',
    batchSize: '',
    isSyncMaster: false,
    isSyncVoucher: false,
    isSalesOrder: false,
    latestAuditLogDate: '',
  });
  const [isSaved, setIsSaved] = useState(false);
  const [isChanged, setChanged] = useState(false);
  const [isFirstTime, setIsFirstTime] = useState(true);

  useEffect(() => {
    const changesSaved = localStorage.getItem('settingsSaved');
    if (changesSaved === 'true') {
      setIsFirstTime(true);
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
    if (
      selectedErpType === 'TALLY' &&
      !config.isSyncMaster &&
      !config.isSyncVoucher
    ) {
      toast.error(
        'Please select at least one checkbox before saving changes.',
        {
          position: 'top-right',
          autoClose: 3000,
        }
      );
      return;
    }

    dispatch(
      updatePreferences({
        ipAddress: config?.ipAddress,
        port: config?.port,
        startDate: config?.startDate,
        voucherStartDate: config?.voucherStartDate,
        salesOrderDate: config?.salesOrderDate,
        folderPath: config?.folderPath,
        syncType: config?.syncType,
        frequency: config?.frequency,
        batchSize: config?.batchSize,
        isSyncMaster: config?.isSyncMaster,
        isSyncVoucher: config?.isSyncVoucher,
        isSalesOrder: config?.isSalesOrder,
        latestAuditLogDate: config?.latestAuditLogDate,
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
          voucherStartDate: config?.voucherStartDate,
          salesOrderDate: config.salesOrderDate,
          folderPath: config?.folderPath,
          syncType: config?.syncType,
          frequency: config?.frequency,
          batchSize: config?.batchSize,
          isSyncMaster: config.isSyncMaster,
          isSyncVoucher: config.isSyncVoucher,
          isSalesOrder: config.isSalesOrder,
          latestAuditLogDate: config?.latestAuditLogDate,
        },
      });
    });
    setIsSaved(true);
    setChanged(false);
    localStorage.setItem('settingsSaved', 'true');
    SaveChangesNavigation();
    toast.success('Changes Saved Succesfully.', {
      position: 'top-right',
      autoClose: 3000,
    });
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
      port: getSettingsConfig?.port || '9000',
      startDate: getSettingsConfig?.startDate,
      voucherStartDate: getSettingsConfig?.voucherStartDate,
      salesOrderDate: getSettingsConfig?.salesOrderDate,
      syncType: getSettingsConfig?.syncType,
      frequency: getSettingsConfig?.frequency,
      folderPath: getSettingsConfig?.folderPath,
      batchSize: getSettingsConfig?.batchSize?.toString(),
      isSyncMaster: getSettingsConfig.isSyncMaster,
      isSyncVoucher: getSettingsConfig.isSyncVoucher,
      isSalesOrder: getSettingsConfig?.isSalesOrder,
      latestAuditLogDate: getSettingsConfig?.latestAuditLogDate,
    });
  }, [getSettingsConfig, location?.pathname]);

  // const handleCheckConfiguration = () => {
  //   erpSettings({
  //     params: {
  //       sellerWorkspaceId: workspaceId,
  //     },
  //   })
  //     .then((seterpSettings) => {
  //       if (seterpSettings?.data?.erpSystemCode === 'CUSTOM') {
  //         setshowInstruction(true);
  //       }
  //     })
  //     .catch((error) => {
  //       console.error('Error fetching batch details:', error);
  //     });
  // };`
  const handleCheckConfiguration = () => {
    const masters = [
      'CUSTOMER_MASTER',
      'PRODUCT_MASTER',
      'LEDGER_DETAILS',
      'INVOICE_INBOUND',
    ];

    Promise.all(
      masters.map((master) =>
        erpColumnMapping({
          params: {
            master,
            workspaceId,
          },
        }).unwrap()
      )
    )
      .then((responses) => {
        const allMapped = responses.every(
          (response) => response?.isMapped === true
        );
        setIsAllMapped(allMapped);
      })
      .catch((error) => {
        console.error('Error fetching column mappings:', error);
      });
  };
  const handleGoToWebApp = () => {
    window.open('https://app-prod.zono.digital/', '_blank');
  };

  useEffect(() => {
    const fetchMappings = async () => {
      setLoading(true);
      try {
        const masters = [
          'CUSTOMER_MASTER',
          'PRODUCT_MASTER',
          'LEDGER_DETAILS',
          'INVOICE_INBOUND',
        ];
        const responses = await Promise.all(
          masters.map((master) =>
            erpColumnMapping({
              params: {
                master,
                workspaceId,
              },
            }).unwrap()
          )
        );

        const allMapped = responses.every(
          (response) => response?.isMapped === true
        );
        setIsAllMapped(allMapped);
      } catch (error) {
        console.error('Error fetching column mappings:', error);
      } finally {
        setLoading(false);
      }
    };

    if (workspaceId) fetchMappings();
  }, [workspaceId]);

  useEffect(() => {
    if (isAllMapped) {
      setMapped(true);
      console.log(true);
    } else {
      setMapped(false);
      console.log('falseeee');
    }
  }, [isAllMapped]);

  // useEffect(() => {
  //   const fetchBatchDetails = async () => {
  //     try {
  //       const seterpSettings = await erpSettings({
  //         params: {
  //           sellerWorkspaceId: workspaceId,
  //         },
  //       });
  //       if (seterpSettings?.error) {
  //         setshowInstruction(true);
  //       }
  //     } catch (error) {
  //       console.error('Error fetching batch details:', error);
  //     }
  //   };
  //   fetchBatchDetails();
  // }, [workspaceId]);

  useEffect(() => {
    // @ts-ignore
    window.electron?.getPreferences()?.then((pref) => {
      console.log('Preferences Response:', pref);

      setProductCustomerAlterId(
        pref?.PRODUCT_CUSTOMER_ALTERID?.[workspaceId] || null
      );
      setVouchersAlterId(pref?.VOUCHERS_ALTERID?.[workspaceId] || null);

      dispatch(
        updatePreferences({
          ipAddress: pref?.settings?.ipAddress,
          port: pref?.settings?.port || '9000',
          startDate: pref?.settings?.startDate,
          voucherStartDate: pref?.settings?.voucherStartDate,
          salesOrderDate: pref?.settings?.salesOrderDate,
          folderPath: pref?.settings?.folderPath,
          syncType: pref?.settings?.syncType,
          frequency: pref?.settings?.frequency,
          batchSize: pref?.settings?.batchSize,
          isSyncMaster: pref?.settings?.isSyncMaster,
          isSyncVoucher: pref?.settings?.isSyncVoucher,
          isSalesOrder: pref?.settings?.isSalesOrder,
          latestAuditLogDate: pref?.settings?.latestAuditLogDate,
        })
      );
    });
  }, [workspaceId]);

  return (
    <div className="settings">
      {loading ? (
        <div className="page-loading-container">
          <div className="loading-spinner" />
        </div>
      ) : (
        <div>
          {!Mapped && selectedErpType === 'CUSTOM' ? (
            <div className="instructions">
              <div className="setting_top_sec">
                <h2>Settings</h2>
                <p>
                  Choose a folder on your system to sync files, set frequency
                  and type of sync.
                </p>
              </div>
              <div className="errormsg">
                Column mapping configuration is not set up for your account! To
                proceed with file synchronization, complete the required setup
                in the web app.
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
                        placeholder="Enter the IP address"
                        value={config?.ipAddress}
                        onChange={(e) =>
                          onChangeVal('ipAddress', e.target.value)
                        }
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="port">Port:</label>
                      <input
                        type="text"
                        id="port"
                        placeholder="Enter the port number (Ex : 9000)"
                        value={config?.port}
                        onChange={(e) => onChangeVal('port', e.target.value)}
                      />
                    </div>
                    {!productCustomerAlterId && (
                      <div className="form-group">
                        <label htmlFor="startDate">Master Start Date:</label>
                        <input
                          type="text"
                          id="startDate"
                          placeholder="YYYYMMDD"
                          value={config?.startDate}
                          onChange={(e) =>
                            onChangeVal('startDate', e.target.value)
                          }
                        />
                      </div>
                    )}
                    {!vouchersAlterId && (
                      <div className="form-group">
                        <label htmlFor="voucherStartDate">
                          Voucher Start Date:
                        </label>
                        <input
                          type="text"
                          id="voucherStartDate"
                          placeholder="YYYYMMDD"
                          value={config?.voucherStartDate}
                          onChange={(e) =>
                            onChangeVal('voucherStartDate', e.target.value)
                          }
                        />
                      </div>
                    )}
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
                        className={`select-folder-btn ${
                          config?.folderPath ? 'selected' : 'blue'
                        }`}
                        disabled={isSyncing}
                        type="button"
                      >
                        <span>Select Folder</span>
                      </button>
                    </div>
                  </div>
                )}

                <div className="form-group">
                  <label>Sync Type:</label>
                  <div className="radio-group">
                    {/* <label
                      className={`custom-radio ${
                        config?.syncType === 'Automatic Sync' ? 'select' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="syncType"
                        value="Automatic Sync"
                        checked={config?.syncType === 'Automatic Sync'}
                        onChange={(e) =>
                          onChangeVal('syncType', e.target.value)
                        }
                      />
                      <span className="radio-icon"></span>
                      Automatic Sync
                    </label> */}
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
                        onChange={(e) =>
                          onChangeVal('syncType', e.target.value)
                        }
                      />
                      <span className="radio-icon"></span>
                      Manual Sync
                    </label>
                  </div>
                </div>

                {/* <div className="form-group arrow">
                  <label htmlFor="syncFrequency">Sync Frequency:</label>
                  <select
                    id="syncFrequency"
                    value={config?.frequency}
                    onChange={(e) => onChangeVal('frequency', e.target.value)}
                    disabled={config?.syncType === 'Manual Sync'}
                  >
                    <option value="1">Every 1 Minutes</option>
                    <option value="5">Every 5 Minutes</option>
                    <option value="30">Every 30 Minutes</option>
                    <option value="45">Every 45 Minutes</option>
                    <option value="60">Every 60 Minutes</option>
                  </select>
                </div> */}

                {selectedErpType === 'TALLY' && (
                  <>
                    <div className="form-group">
                      <label htmlFor="batchSize">Batch Size:</label>
                      <input
                        type="number"
                        id="batchSize"
                        placeholder="Enter the batch size (Ex : 5000)"
                        value={config?.batchSize}
                        onChange={(e) =>
                          onChangeVal('batchSize', e.target.value)
                        }
                      />
                    </div>

                    <div className="custom-checkbox-group">
                      <label>Sync Data:</label>
                      <div className="checkbox-container">
                        <label>
                          <input
                            type="checkbox"
                            checked={config.isSyncMaster}
                            onChange={(e) =>
                              onChangeVal('isSyncMaster', e.target.checked)
                            }
                          />
                          Master Data
                        </label>

                        <label>
                          <input
                            type="checkbox"
                            checked={config.isSyncVoucher}
                            onChange={(e) =>
                              onChangeVal('isSyncVoucher', e.target.checked)
                            }
                          />
                          Voucher Data
                        </label>
                      </div>
                    </div>
                  </>
                )}

                {!config?.latestAuditLogDate && (
                  <div className="form-group">
                    <label htmlFor="salesOrderDate">Sales Order Date:</label>
                    <input
                      type="text"
                      id="salesOrderDate"
                      placeholder="YYYY-MM-DD"
                      value={config.salesOrderDate}
                      onChange={(e) =>
                        onChangeVal('salesOrderDate', e.target.value)
                      }
                    />
                  </div>
                )}

                <div className="syncOrder">
                  <label htmlFor="isSalesOrder">Sync Sales Order:</label>
                  <input
                    type="checkbox"
                    checked={config?.isSalesOrder}
                    onChange={(e) =>
                      onChangeVal('isSalesOrder', e.target.checked)
                    }
                  />
                </div>

                <div className="savebutton">
                  <button
                    type="submit"
                    className="save-btn"
                    disabled={!isChanged}
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
