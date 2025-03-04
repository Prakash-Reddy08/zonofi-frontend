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
import 'react-datepicker/dist/react-datepicker.css';
import TallyConfiguration from './tallyConfiguration';
import CustomConfiguration from './CustomConfiguration';

export const Settings: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const getSettingsConfig = useAppSelector(getSettingsPreference);
  const selectedErpType = useAppSelector(getSelectedErpType);
  const workspaceId = useAppSelector(getWorkspaceId);
  const companyCode = useAppSelector(getWorkspace)?.code; // Do not remove this line
  const [loading, setLoading] = useState<boolean>(false);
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
    salesFolderPath: '',
    startDate: '',
    voucherStartDate: '',
    salesOrderDate: '',
    batchSize: '',
    isSyncMaster: false,
    isSyncVoucher: false,
    isSalesOrder: false,
    isSyncCustomer: false,
    isSyncProducts: false,
    isSyncPriceList: false,
    isSyncInvoices: false,
    isSyncLedger: false,
    isAll: false,
    latestAuditLogDate: null,
  });
  const [isSaved, setIsSaved] = useState(false);
  const [isChanged, setChanged] = useState(false);
  const [isFirstTime, setIsFirstTime] = useState(true);

  const [startDate, setStartDate] = useState<Date | null>(
    config?.salesOrderDate ? new Date(config.salesOrderDate) : null
  );

  const [voucherStartDate, setVoucherStartDate] = useState<Date | null>(
    config?.voucherStartDate ? new Date(config.voucherStartDate) : null
  );

  const [masterStartDate, setMasterStartDate] = useState<Date | null>(
    config?.startDate ? new Date(config.startDate) : null
  );
  const [isCustomerMapped, setIsCustomerMapped] = useState(false);
  const [isProductMapped, setIsProductMapped] = useState(false);
  const [isLedgerMapped, setIsLedgerMapped] = useState(false);
  const [isInvoiceMapped, setIsInvoiceMapped] = useState(false);
  const [isPriceListMapped, setIsPriceListMapped] = useState(false);
  const [masterAlterId, setMasterAlterId] = useState<string>('');
  const [voucherAlterId, setVoucherAlterId] = useState<string>('');

  useEffect(() => {
    const fetchPreferences = async () => {
      // @ts-ignore
      const preferences = await window.electron.getPreferences();

      const masterAlterIdValue =
        preferences?.PRODUCT_CUSTOMER_ALTERID?.[workspaceId];
      const voucherAlterIdValue = preferences?.VOUCHERS_ALTERID?.[workspaceId];

      if (masterAlterIdValue !== undefined) {
        setMasterAlterId(masterAlterIdValue);
      }

      if (voucherAlterIdValue !== undefined) {
        setVoucherAlterId(voucherAlterIdValue);
      }
    };

    fetchPreferences();
  }, [workspaceId]);

  const savePreferences = async () => {
    try {
      // @ts-ignore
      const pref = await window.electron?.getPreferences();
      // @ts-ignore
      window.electron.setPreferences({
        ...pref,
        userData: {
          ...pref?.userData,
          masterAlterId, // Saving masterAlterId to preferences
          voucherAlterId, // Saving voucherAlterId to preferences
        },
      });
    } catch (error) {
      console.error('Error saving preferences:', error);
    }
  };

  useEffect(() => {
    if (masterAlterId || voucherAlterId) {
      savePreferences();
    }
  }, [masterAlterId, voucherAlterId]);

  const handleMasterAlterIdChange = (e) => {
    setMasterAlterId(e.target.value);
    setChanged(true);
  };

  const handleVoucherAlterIdChange = (e) => {
    setVoucherAlterId(e.target.value);
    setChanged(true);
  };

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // if (
    //   selectedErpType === 'TALLY' &&
    //   !config.isSyncMaster &&
    //   !config.isSyncVoucher
    // ) {
    //   toast.error(
    //     'Please select at least one checkbox before saving changes.',
    //     {
    //       position: 'top-right',
    //       autoClose: 3000,
    //     }
    //   );
    //   return;
    // }

    try {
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
          salesFolderPath: config?.salesFolderPath,
          isSyncCustomer: config?.isSyncCustomer,
          isSyncProducts: config?.isSyncProducts,
          isSyncPriceList: config?.isSyncPriceList,
          isSyncInvoices: config?.isSyncInvoices,
          isSyncLedger: config?.isSyncLedger,
          isAll: config?.isAll,
        })
      );
      //@ts-ignore
      if (window.electron?.getPreferences) {
        //@ts-ignore
        const pref = await window.electron.getPreferences();
        //@ts-ignore
        await window.electron.setPreferences({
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
            salesFolderPath: config?.salesFolderPath,
            isSyncCustomer: config?.isSyncCustomer,
            isSyncProducts: config?.isSyncProducts,
            isSyncPriceList: config?.isSyncPriceList,
            isSyncInvoices: config?.isSyncInvoices,
            isSyncLedger: config?.isSyncLedger,
            isAll: config?.isAll,
          },
        });
      }

      setIsSaved(true);
      setChanged(false);
      localStorage.setItem('settingsSaved', 'true');

      SaveChangesNavigation();
      toast.success('Changes Saved Successfully.', {
        position: 'top-right',
        autoClose: 3000,
      });
    } catch (error) {
      console.error('Error saving preferences:', error);
    }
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

  const handleSalesSelectFolder = async () => {
    //@ts-ignore
    window.electron
      .selectSalesFolder()
      .then((response) => {
        console.log('Raw API Response2:', response);
        if (response?.success) {
          onChangeVal('salesFolderPath', response?.salesFolderPath);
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
      salesFolderPath: getSettingsConfig?.salesFolderPath,
      isSyncCustomer: getSettingsConfig?.isSyncCustomer,
      isSyncProducts: getSettingsConfig?.isSyncProducts,
      isSyncPriceList: getSettingsConfig?.isSyncPriceList,
      isSyncInvoices: getSettingsConfig?.isSyncInvoices,
      isSyncLedger: getSettingsConfig?.isSyncLedger,
      isAll: getSettingsConfig?.isAll,
    });
  }, [getSettingsConfig, location?.pathname]);

  const unmappedColumns: string[] = [
    !isProductMapped && 'Products',
    !isInvoiceMapped && 'Invoices',
    !isPriceListMapped && 'Price List',
    !isCustomerMapped && 'Customers',
    !isLedgerMapped && 'Ledgers',
  ].filter(Boolean) as string[];

  const handleCheckConfiguration = () => {
    const masters = [
      'CUSTOMER_MASTER',
      'PRODUCT_MASTER',
      'LEDGER_DETAILS',
      'INVOICE_INBOUND',
      'PRICE_LIST',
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
        responses.forEach((response, index) => {
          const master = masters[index];
          const isMapped = response?.isMapped === true;

          switch (master) {
            case 'CUSTOMER_MASTER':
              setIsCustomerMapped(isMapped);
              break;
            case 'PRODUCT_MASTER':
              setIsProductMapped(isMapped);
              break;
            case 'LEDGER_DETAILS':
              setIsLedgerMapped(isMapped);
              break;
            case 'INVOICE_INBOUND':
              setIsInvoiceMapped(isMapped);
              break;
            case 'PRICE_LIST':
              setIsPriceListMapped(isMapped);
              break;
            default:
              break;
          }
        });

        // Check if all masters are mapped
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
          'PRICE_LIST',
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

        responses.forEach((response, index) => {
          const master = masters[index];
          const isMapped = response?.isMapped === true;

          switch (master) {
            case 'CUSTOMER_MASTER':
              setIsCustomerMapped(isMapped);
              break;
            case 'PRODUCT_MASTER':
              setIsProductMapped(isMapped);
              break;
            case 'LEDGER_DETAILS':
              setIsLedgerMapped(isMapped);
              break;
            case 'INVOICE_INBOUND':
              setIsInvoiceMapped(isMapped);
              break;
            case 'PRICE_LIST':
              setIsPriceListMapped(isMapped);
              break;
            default:
              break;
          }
        });

        const mappedMaster = responses.some(
          (response) => response?.isMapped === true
        );
        setIsAllMapped(mappedMaster);
        // handleCheckConfiguration();
      } catch (error) {
        console.error('Error fetching column mappings:', error);
      } finally {
        setLoading(false);
      }
    };

    if (workspaceId && selectedErpType === 'CUSTOM') {
      fetchMappings();
    }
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
          salesFolderPath: pref?.settings?.salesFolderPath,
          isSyncCustomer: pref?.settings?.isSyncCustomer,
          isSyncProducts: pref?.settings?.isSyncProducts,
          isSyncPriceList: pref?.settings?.isSyncPriceList,
          isSyncInvoices: pref?.settings?.isSyncInvoices,
          isSyncLedger: pref?.settings?.isSyncLedger,
          isAll: pref?.settings?.isAll,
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
                <h2>ZoSync Custom Setup</h2>
                <p>Sync your data files with the ZoTok platform.</p>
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
                  <li>Price Lists</li>
                  <li>Invoices</li>
                </ul>
                <h5>Step 3:</h5>
                <p>
                  Once configuration is complete, return to this screen and
                  click on "refresh configuration".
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
                    Refresh Configuration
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
                  <TallyConfiguration
                    config={config}
                    masterStartDate={masterStartDate}
                    voucherStartDate={voucherStartDate}
                    startDate={startDate}
                    setMasterStartDate={setMasterStartDate}
                    setVoucherStartDate={setVoucherStartDate}
                    setStartDate={setStartDate}
                    onChangeVal={onChangeVal}
                    productCustomerAlterId={productCustomerAlterId}
                    vouchersAlterId={vouchersAlterId}
                    isChanged={isChanged}
                    salesOrderDate={startDate}
                    setSalesOrderDate={setStartDate}
                    latestAuditLogDate={config.latestAuditLogDate}
                    masterAlterId={masterAlterId}
                    voucherAlterId={voucherAlterId}
                    handleMasterAlterIdChange={handleMasterAlterIdChange}
                    handleVoucherAlterIdChange={handleVoucherAlterIdChange}
                  />
                ) : (
                  <CustomConfiguration
                    config={config}
                    onChangeVal={onChangeVal}
                    handleSelectFolder={handleSelectFolder}
                    handleSalesSelectFolder={handleSalesSelectFolder}
                    isSyncing={isSyncing}
                    isChanged={isChanged}
                    salesOrderDate={startDate}
                    setSalesOrderDate={setStartDate}
                    latestAuditLogDate={config.latestAuditLogDate}
                    handleGoToWebApp={handleGoToWebApp}
                    handleCheckConfiguration={handleCheckConfiguration}
                    isCustomerMapped={isCustomerMapped}
                    isProductMapped={isProductMapped}
                    isLedgerMapped={isLedgerMapped}
                    isInvoiceMapped={isInvoiceMapped}
                    isPriceListMapped={isPriceListMapped}
                    unmappedColumns={unmappedColumns}
                  />
                )}
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
