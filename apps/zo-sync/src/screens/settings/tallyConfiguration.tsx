import React, { useEffect, useMemo, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import moment from 'moment';
import { ZO_SVGS } from '../../assets/svg';
import { ZO_SYNC_PNGS } from '../../assets/png';
import { ToolTip } from '../helper/toolTip';
import {
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useLazyGetSyncWorkspaceQuery,
  useLazyGetWorkspaceQuery,
} from '@zonofi/sync-store';
import { toast } from 'react-toastify';
import { formatSyncDateForPreferences } from '@zonofi/sync-components';
import {
  processSyncSettingsAndUpdatePreferences,
  getAllWorkspaceIdsFromCompanies,
} from '../helper/utils';

const AlterIdWarningTooltip: React.FC<{
  isVisible: boolean;
  onClose: () => void;
}> = ({ isVisible, onClose }) => {
  if (!isVisible) return null;

  return (
    <div className="alter-id-warning-tooltip" onClick={onClose}>
      <div className="tooltip-content">
        <span className="warning-icon">⚠️</span>
        <span className="warning-text">
          Warning: Changing Alter ID may affect synced data. Proceed with
          caution.
        </span>
      </div>
    </div>
  );
};

interface Props {
  config: any;
  salesOrderDate: Date | null;
  startDate: Date | null;
  setSalesOrderDate: (date: Date) => void;
  setStartDate: (date: Date) => void;
  onChangeVal: (key: string, value: any) => void;
  vouchersAlterId: boolean;
  productHideAlterId: boolean;
  voucherProductHideAlterId: boolean;
  customerHideAlterId: boolean;
  voucherCustomerHideAlterId: boolean;
  isChanged: boolean;
  latestAuditLogDate: Date | null;
  handleInvoicedFolderChange: () => void;
  getDataFromPrefAndUpdateStore?: () => Promise<void>;
}

const TallyConfiguration: React.FC<Props> = ({
  config,
  salesOrderDate,
  startDate,
  setSalesOrderDate,
  setStartDate,
  onChangeVal,
  vouchersAlterId,
  productHideAlterId,
  voucherProductHideAlterId,
  customerHideAlterId,
  voucherCustomerHideAlterId,
  isChanged,
  latestAuditLogDate,
  handleInvoicedFolderChange,
  getDataFromPrefAndUpdateStore,
}) => {
  const [batchSizeError, setBatchSizeError] = useState('');
  const [showAlterIdWarning, setShowAlterIdWarning] = useState(false);
  const [warningTimeout, setWarningTimeout] = useState<NodeJS.Timeout | null>(
    null
  );

  const lastYear = new Date();
  lastYear.setFullYear(lastYear.getFullYear() - 2);

  const showWarning = () => {
    clearTimeout(warningTimeout);
    setShowAlterIdWarning(true);
    setWarningTimeout(setTimeout(() => setShowAlterIdWarning(false), 3000));
  };

  const handleAlterIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    showWarning();
    onChangeVal(e.target.name, e.target.value);
  };

  useEffect(() => {
    return () => {
      if (warningTimeout) {
        clearTimeout(warningTimeout);
      }
    };
  }, [warningTimeout]);

  const CustomDateInput = React.forwardRef(
    ({ value, onClick, displayValue, configKey }: any, ref) => (
      <div onClick={onClick} className="custom-date-input">
        <span className={`date-placeholder ${value ? 'filled' : 'empty'}`}>
          {displayValue
            ? moment(displayValue).format('YYYY-MM-DD HH:mm:ss')
            : value
              ? moment(value).format('YYYY-MM-DD')
              : configKey === 'startDate'
                ? moment(config.startDate, 'YYYYMMDD').format('YYYY-MM-DD')
                : 'YYYY-MM-DD'}
        </span>
        <img
          src={ZO_SVGS.Calendar}
          alt="Calendar Icon"
          className="calendar-icon"
        />
      </div>
    )
  );
  const [openProduct, setOpenProduct] = useState(false);
  const [openVoucherProduct, setOpenVoucherProduct] = useState(false);
  const [openCustomer, setOpenCustomer] = useState(false);
  const [openVoucherCustomer, setOpenVoucherCustomer] = useState(false);
  const [openVoucher, setOpenVoucher] = useState(false);
  const [openSalesOrder, setOpenSalesOrder] = useState(false);
  const [getSyncWorkspace, { isLoading: isSyncing }] =
    useLazyGetSyncWorkspaceQuery();
  const [isSyncComplete, setIsSyncComplete] = useState(false);
  const [preferences, setPreferences] = useState<any>(null);
  const userData = useAppSelector(getUserData);
  const sellerWorkspaceId = userData.workspaceId;
  const workspaceId = useAppSelector(getWorkspaceId);
  const [
    fetchWorkspaces,
    { data: workspacesData, isFetching: isFetchingWorkspaces },
  ] = useLazyGetWorkspaceQuery();
  const workspaceOptions = useMemo(
    () => workspacesData ?? [],
    [workspacesData]
  );

  const currentCompany = useMemo(() => {
    const companies = Array.isArray(preferences?.settings?.companies)
      ? preferences.settings.companies
      : [];
    return (
      companies.find((company: any) => company?.isCurrent) ||
      companies.find((company: any) => company?.isSelected) ||
      companies[0]
    );
  }, [preferences?.settings?.companies]);
  const hasSavedStartDate = !!currentCompany?.startDate;
  const hasSavedSalesOrderDate = !!(
    currentCompany?.soDate || currentCompany?.soLastSynctAt
  );

  useEffect(() => {
    if (!salesOrderDate && latestAuditLogDate) {
      setSalesOrderDate(moment(latestAuditLogDate).toDate());
    }
  }, [latestAuditLogDate]);

  useEffect(() => {
    const storedWorkspaceId =
      preferences?.userData?.workspaceId || workspaceId || sellerWorkspaceId;
    if (storedWorkspaceId) {
      fetchWorkspaces();
    }
  }, [
    preferences?.userData?.workspaceId,
    workspaceId,
    sellerWorkspaceId,
    fetchWorkspaces,
  ]);

  const selectedCompaniesMap = useMemo(() => {
    const companies = Array.isArray(preferences?.settings?.companies)
      ? preferences.settings.companies
      : [];
    const acc: Record<
      string,
      { spaceName?: string; workSpaceId?: string; code?: string }
    > = {};
    companies.forEach((company: any) => {
      if (company?.isSelected && company?.name) {
        acc[company.name] = {
          spaceName: company.spaceName,
          workSpaceId: company.workSpaceId,
          code: company.companyCode,
        };
      }
    });
    return acc;
  }, [preferences?.settings?.companies]);

  const selectedCompanyNames = useMemo(
    () => Object.keys(selectedCompaniesMap || {}),
    [selectedCompaniesMap]
  );

  const handleWorkspaceSelectionChange = async (
    companyName: string,
    selectedSpaceName: string
  ) => {
    const selectedWorkspace = workspaceOptions.find(
      (workspace) => workspace.spaceName === selectedSpaceName
    );

    if (!preferences || !companyName || !selectedWorkspace) {
      return;
    }

    const existingCompanies = Array.isArray(preferences?.settings?.companies)
      ? preferences.settings.companies
      : [];
    const nextCompanies = existingCompanies.map((company: any) =>
      company?.name === companyName
        ? {
            ...company,
            isSelected: true,
            spaceName: selectedWorkspace.spaceName || '',
            workSpaceId: selectedWorkspace.id || '',
            companyCode: selectedWorkspace.code || '',
          }
        : company
    );

    const nextPreferences = {
      ...preferences,
      settings: {
        ...preferences?.settings,
        companies: nextCompanies,
      },
    };

    // @ts-ignore
    await window.electron?.setPreferences(nextPreferences);
    setPreferences(nextPreferences);
    if (getDataFromPrefAndUpdateStore) {
      await getDataFromPrefAndUpdateStore();
    }
  };

  useEffect(() => {
    const loadSyncComplete = async () => {
      try {
        // @ts-ignore
        const pref = await window.electron?.getPreferences();
        setPreferences(pref);
        const syncComplete = pref?.settings?.syncComplete || false;
        setIsSyncComplete(syncComplete);
        // handlePreferenceFile();
      } catch (error) {
        console.error('Error loading syncComplete from preferences:', error);
      }
    };
    loadSyncComplete();
  }, []);

  const handlePreferenceFile = async () => {
    try {
      // @ts-ignore
      const preferences = await window.electron?.getPreferences();

      // Get all unique workspaceIds from companies array
      const workspaceIds = getAllWorkspaceIdsFromCompanies(preferences);

      const response = await getSyncWorkspace({
        body: {
          workspaceIds,
        },
      }).unwrap();

      const responseWithAny = response as any;
      const syncSettings = responseWithAny?.syncSettings;

      if (!syncSettings) {
        console.log('empty sync settings');
        return;
      }

      const { settingsToUpdate, updatedPreferences } =
        processSyncSettingsAndUpdatePreferences(syncSettings, preferences);

      Object.keys(settingsToUpdate).forEach((key) => {
        if (config.hasOwnProperty(key)) {
          onChangeVal(key, settingsToUpdate[key]);
        }
      });

      if (settingsToUpdate.startDate) {
        const { dateObj } = formatSyncDateForPreferences(
          settingsToUpdate.startDate
        );
        setStartDate(dateObj);
      }

      if (settingsToUpdate.soDate) {
        const { dateObj } = formatSyncDateForPreferences(
          settingsToUpdate.soDate
        );
        setSalesOrderDate(dateObj);
      }

      // @ts-ignore
      await window.electron.setPreferences(updatedPreferences).catch((err) => {
        console.error('Failed to update preferences:', err);
      });

      // Update startDate in preferences with syncDate from response
      let finalPreferences = updatedPreferences;
      if (responseWithAny?.syncDate) {
        const { dateObj, formattedDate } = formatSyncDateForPreferences(
          responseWithAny.syncDate
        );
        setStartDate(dateObj);
        onChangeVal('startDate', formattedDate);

        finalPreferences = {
          ...updatedPreferences,
          settings: {
            ...updatedPreferences.settings,
            startDate: formattedDate,
          },
        };
      }

      // Update soDate in preferences with soDate from syncSettings
      // Use soDate as-is from API response (no formatting)
      if (syncSettings?.soDate) {
        const rawSalesOrderDate = syncSettings.soDate;
        // Convert to Date object for UI state if it's a timestamp
        const dateObj =
          typeof rawSalesOrderDate === 'number'
            ? new Date(rawSalesOrderDate)
            : moment(rawSalesOrderDate).toDate();
        setSalesOrderDate(dateObj);
        onChangeVal('soDate', rawSalesOrderDate);

        finalPreferences = {
          ...finalPreferences,
          settings: {
            ...finalPreferences.settings,
            soDate: rawSalesOrderDate,
          },
        };
      }

      // @ts-ignore
      await window.electron.setPreferences(finalPreferences).catch((err) => {
        console.error('Failed to update preferences:', err);
      });
      setPreferences(finalPreferences);

      if (getDataFromPrefAndUpdateStore) {
        await getDataFromPrefAndUpdateStore();
      }
    } catch (error) {
      console.error('Error fetching sync workspace data:', error);
    }
  };

  return (
    <>
      <AlterIdWarningTooltip
        isVisible={showAlterIdWarning}
        onClose={() => setShowAlterIdWarning(false)}
      />
      <div className="tallySettingTopSectioon">
        <h3 className="head">Connected Zotok Workspace to Tally</h3>
        <div className="tallyDetails tallyConnection">
          <div className="tallyConnectionRow tallyConnectionHeader">
            <div className="tallyConnectionColumn">
              <span className="tallyConnectionHeaderLabel">
                Zotok Workspace
              </span>
            </div>
            <div className="tallyConnectionColumn">
              <span className="tallyConnectionHeaderLabel">Tally Company</span>
            </div>
          </div>
          {selectedCompanyNames.length === 0 && (
            <div className="tallyConnectionEmpty">
              No connected companies selected
            </div>
          )}
          {selectedCompanyNames.map((companyName) => {
            const companyEntry =
              (
                selectedCompaniesMap as Record<
                  string,
                  { spaceName?: string; workSpaceId?: string; code?: string }
                >
              )[companyName] || {};
            return (
              <div className="tallyConnectionRow" key={companyName}>
                <div className="tallyConnectionColumn">
                  <select
                    id={`tallyWorkspaceSelect-${companyName}`}
                    className="tallyConnectionSelect"
                    value={companyEntry?.spaceName || ''}
                    onChange={(e) =>
                      handleWorkspaceSelectionChange(
                        companyName,
                        e.target.value
                      )
                    }
                  >
                    <option value="" disabled>
                      {isFetchingWorkspaces
                        ? 'Loading workspaces...'
                        : 'Select'}
                    </option>
                    {!isFetchingWorkspaces &&
                      workspaceOptions.map((workspace) => (
                        <option
                          key={workspace.id}
                          value={workspace.spaceName || ''}
                        >
                          {workspace.spaceName || 'Unnamed Workspace'}
                        </option>
                      ))}
                    {!isFetchingWorkspaces && workspaceOptions.length === 0 && (
                      <option value="" disabled>
                        No workspaces available
                      </option>
                    )}
                  </select>
                </div>
                <div className="tallyConnectionArrowImage">
                  <img
                    width={24}
                    src={ZO_SVGS.mappingArrow}
                    alt="Mapping arrow"
                  />
                </div>
                <div className="tallyConnectionColumn">
                  <div className="tallyConnectionCompanyName">
                    {companyName || 'Company Name'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="tallySettingTopSectioon">
        <h3 className="head">Sync details</h3>
        <div className="tallyDetails">
          <div className="form-group automation"></div>
          <div className="form-group automation">
            <label htmlFor="ipAddress">IP Address:</label>
            <input
              type="text"
              id="ipAddress"
              placeholder="Enter the IP address"
              value={config?.ipAddress}
              onChange={(e) => onChangeVal('ipAddress', e.target.value)}
            />
          </div>
          <div className="form-group automation">
            <label htmlFor="port">Port:</label>
            <input
              type="text"
              id="port"
              placeholder="Enter the port number (Ex : 9000)"
              value={config?.port}
              onChange={(e) => onChangeVal('port', e.target.value)}
            />
          </div>

          <div className="form-group automation">
            <label>Sync Type:</label>
            <div className="radio-group">
              <label
                style={{ width: '206px' }}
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
                style={{ width: '206px' }}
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

          <div className="form-group arrow" style={{ width: '382px' }}>
            <label htmlFor="syncFrequencyTally">Sync Frequency:</label>
            <select
              id="syncFrequencyTally"
              className="syncFrequencyTally"
              value={config?.frequency}
              onChange={(e) => onChangeVal('frequency', e.target.value)}
              disabled={config?.syncType === 'Manual Sync'}
            >
              {process.env.NX_APP_ENV === 'PROD' ? (
                <>
                  <option value="0.25">Every 15 Minutes</option>
                  <option value="0.5">Every 30 minutes</option>
                  <option value="1">Every 1 hour</option>
                  <option value="3">Every 3 hours</option>
                  <option value="6">Every 6 hours</option>
                </>
              ) : (
                <>
                  <option value="0.0833">Every 5 Minutes</option>
                  <option value="0.1667">Every 10 Minutes</option>
                  <option value="0.25">Every 15 Minutes</option>
                </>
              )}
            </select>
          </div>
        </div>
      </div>
      <div className="tallySettingTopSectioon">
        <h3 className="head">Import data from Tally</h3>
        <div className="tallyDetails">
          <div className="masterDatesection" style={{ borderBottom: 0 }}>
            <div
              className="startDateGap"
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '22px',
                maxWidth: 'none',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <label
                  style={{
                    marginBottom: '0',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                  htmlFor="startDate"
                  className="labelStartDate"
                >
                  Sync Start Date
                </label>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  marginRight: '402px',
                }}
              >
                <div
                  className={`my-date-container ${
                    hasSavedStartDate ? 'disabled-field' : ''
                  }`}
                  style={{ paddingBottom: '3px' }}
                >
                  <DatePicker
                    selected={startDate}
                    showMonthDropdown
                    showYearDropdown
                    maxDate={new Date()}
                    minDate={lastYear}
                    dropdownMode="select"
                    disabled={hasSavedStartDate}
                    onChange={(date: Date | null) => {
                      if (date && !hasSavedStartDate) {
                        setStartDate(date);
                        onChangeVal(
                          'startDate',
                          moment(date).format('YYYYMMDD')
                        );
                        setOpenProduct(false);
                      }
                    }}
                    onChangeRaw={(e) => {
                      if (hasSavedStartDate) return;
                      const inputValue = (e.target as HTMLInputElement).value;
                      const parsedDate = moment(inputValue, 'YYYY-MM-DD', true);

                      if (parsedDate.isValid()) {
                        const dateObj = parsedDate.toDate();
                        setStartDate(dateObj);
                        onChangeVal('startDate', parsedDate.format('YYYYMMDD'));
                      }
                    }}
                    dateFormat="yyyy-MM-dd"
                    placeholderText="YYYY-MM-DD"
                    open={hasSavedStartDate ? false : openProduct}
                    onInputClick={() => {
                      if (!hasSavedStartDate) {
                        setOpenProduct(!openProduct);
                      }
                    }}
                    onClickOutside={() => setOpenProduct(false)}
                  />

                  <div
                    onClick={() => {
                      if (!hasSavedStartDate) {
                        setOpenProduct(!openProduct);
                      }
                    }}
                    className={hasSavedStartDate ? 'disabled-field' : ''}
                  >
                    <img
                      src={ZO_SVGS.Calendar}
                      alt="Calendar Icon"
                      className="calendar-icon"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handlePreferenceFile()}
                  style={{
                    padding: '6px 16px',
                    backgroundColor: '#ffffff',
                    color: '#32a7e8',
                    borderStyle: 'solid',
                    borderWidth: '1px',
                    borderColor: '#32a7e8',
                    borderRadius: '4px',
                    fontSize: '14px',
                    fontWeight: '500',
                    opacity: isSyncing || hasSavedStartDate ? 0.6 : 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {isSyncing ? 'Fetching...' : 'Fetch Date'}
                </button>
              </div>
            </div>
            <p className="sync-date-info-text">
              <img
                src={ZO_SYNC_PNGS.info}
                alt="Calendar Icon"
                className="calendar-icon"
              />
              Contact the help desk to change the sync date, changing it will
              erase all imported data.
            </p>
            <div
              className="line"
              style={{ marginTop: '20px', marginBottom: '20px' }}
            ></div>
            <h3 className="import-items-heading">Import Items</h3>
            <p style={{ fontSize: '12px' }}>
              Based on your selection, the system will import voucher
              products(from one year prior to the sync start date.), all
              customer records, and vouchers(from the sync start date onward.).
            </p>
            <div
              className="line"
              style={{ marginTop: '15px', marginBottom: '12px' }}
            ></div>
            <div className="form-group">
              {/* <div className="checkbox-container">
                <label className="checkBoxSettings">
                  <input
                    className="checkBoxInput"
                    type="checkbox"
                    checked={config.isProductMaster}
                    onChange={(e) =>
                      onChangeVal('isProductMaster', e.target.checked)
                    }
                  />
                  Products
                </label>
              </div> */}

              {/* <div className="masterAlter">
                <label
                  className={`alterIds ${
                    !config.isProductMaster || config?.isSyncVoucherProductMaster
                      ? 'disabled-field'
                      : ''
                  }`}
                  htmlFor="productAlterId"
                >
                  Alter ID:
                </label>
                <input
                  type="text"
                  id="productAlterId"
                  name="productAlterId"
                  placeholder="Enter"
                  value={config?.productAlterId}
                  onChange={handleAlterIdChange}
                  disabled={
                    !config?.isProductMaster || config?.isSyncVoucherProductMaster
                  }
                  className={
                    !config?.isProductMaster || config?.isSyncVoucherProductMaster
                      ? 'disabled-field'
                      : ''
                  }
                />
              </div> */}
            </div>

            <div className="form-group">
              <div
                className="checkbox-container"
                style={{ display: 'flex', gap: '25px' }}
              >
                <div className="checkBox">
                  <label
                    // className={`checkBoxSettings ${
                    //   !config?.isProductMaster ? 'disabled-field' : ''
                    // }`}
                    className="checkBoxSettings"
                  >
                    <input
                      className="checkBoxInput"
                      type="checkbox"
                      checked={config?.isSyncVoucherProductMaster}
                      onChange={(e) =>
                        onChangeVal(
                          'isSyncVoucherProductMaster',
                          e.target.checked
                        )
                      }
                      // disabled={!config?.isProductMaster}
                    />
                    <span>Voucher Products</span>{' '}
                  </label>
                </div>
                <label className="checkBoxSettings">
                  <input
                    className="checkBoxInput"
                    type="checkbox"
                    checked={config.isSyncCustomerMaster}
                    onChange={(e) => {
                      const isChecked = e.target.checked;
                      onChangeVal('isSyncCustomerMaster', isChecked);
                    }}
                  />
                  Customers
                </label>
                <label className="checkBoxSettings">
                  <input
                    className="checkBoxInput"
                    type="checkbox"
                    checked={config.isSyncVoucher}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      onChangeVal('isSyncVoucher', checked);
                    }}
                  />
                  Vouchers
                </label>
              </div>

              {/* <div className="masterAlter">
                <label
                  className={`alterIds ${
                    !config.isSyncVoucherProductMaster ? 'disabled-field' : ''
                  }`}
                  htmlFor="voucherProductAlterID"
                >
                  Alter ID:
                </label>
                <input
                  type="text"
                  id="voucherProductAlterID"
                  name="voucherProductAlterID"
                  placeholder="Enter"
                  value={config?.voucherProductAlterID}
                  onChange={handleAlterIdChange}
                  disabled={!config.isSyncVoucherProductMaster}
                  className={
                    !config.isSyncVoucherProductMaster ? 'disabled-field' : ''
                  }
                />
              </div> */}
            </div>
            {/* <div
              className="line"
              style={{ marginTop: '20px', marginBottom: '20px' }}
            ></div> */}

            {/* <div className="form-group">
              <div className="checkbox-container">
                <label className="checkBoxSettings">
                  <input
                    className="checkBoxInput"
                    type="checkbox"
                    checked={config.isSyncCustomerMaster}
                    onChange={(e) => {
                      const isChecked = e.target.checked;
                      onChangeVal('isSyncCustomerMaster', isChecked);
                    }}
                  />
                  Customers
                </label>
              </div>

              <div className="masterAlter">
                <label
                  className={`alterIds ${
                    !config.isSyncCustomerMaster ||
                    config?.isVoucherCustomerMaster
                      ? 'disabled-field'
                      : ''
                  }`}
                  htmlFor="customerAlterId"
                >
                  Alter ID:
                </label>
                <input
                  type="text"
                  id="customerAlterId"
                  name="customerAlterId"
                  placeholder="Enter"
                  value={config?.customerAlterId}
                  onChange={handleAlterIdChange}
                  disabled={
                    !config.isSyncCustomerMaster ||
                    config?.isVoucherCustomerMaster
                  }
                  className={
                    !config.isSyncCustomerMaster ||
                    config?.isVoucherCustomerMaster
                      ? 'disabled-field'
                      : ''
                  }
                />
              </div>
            </div> */}

            <div className="form-group">
              {/* <div className="checkbox-container">
                <div className="checkBox">
                  <label
                    className={`checkBoxSettings ${
                      !config.isSyncCustomerMaster ? 'disabled-field' : ''
                    }`}
                  >
                    <input
                      className="checkBoxInput"
                      type="checkbox"
                      checked={config.isVoucherCustomerMaster}
                      onChange={(e) =>
                        onChangeVal('isVoucherCustomerMaster', e.target.checked)
                      }
                      disabled={!config.isSyncCustomerMaster}
                    />
                    <span>Voucher Customers</span>{' '}
                  </label>
                </div>
              </div> */}

              {/* <div className="masterAlter">
                <label
                  className={`alterIds ${
                    !config.isVoucherCustomerMaster ? 'disabled-field' : ''
                  }`}
                  htmlFor="voucherCustomerAlterId"
                >
                  Alter ID:
                </label>
                <input
                  type="text"
                  id="voucherCustomerAlterId"
                  name="voucherCustomerAlterId"
                  placeholder="Enter"
                  value={config?.voucherCustomerAlterId}
                  onChange={handleAlterIdChange}
                  disabled={!config.isVoucherCustomerMaster}
                  className={
                    !config.isVoucherCustomerMaster ? 'disabled-field' : ''
                  }
                />
              </div> */}
            </div>
            {/* <div
              className="line"
              style={{ marginTop: '30px', marginBottom: '25px' }}
            ></div> */}
            <div>
              <div className="form-group" style={{ marginBottom: '3px' }}>
                {/* <div className="masterAlter">
                  <label
                    className={`alterIds ${
                      !config.isSyncVoucher ? 'disabled-field' : ''
                    }`}
                    htmlFor="voucherAlterId"
                  >
                    Alter ID:
                  </label>
                  <input
                    type="text"
                    id="voucherAlterId"
                    name="voucherAlterId"
                    placeholder="Enter"
                    value={config?.voucherAlterId}
                    onChange={handleAlterIdChange}
                    disabled={!config.isSyncVoucher}
                    className={!config.isSyncVoucher ? 'disabled-field' : ''}
                  />
                </div> */}
              </div>
              {config.isSyncVoucher && (
                <div className="form-group batchSize">
                  {/* <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div>
                      <label htmlFor="batchSize">Batch Size:</label>
                      <p
                        style={{
                          fontSize: '12px',
                          margin: '0',
                          marginTop: '4px',
                        }}
                      >
                        Batch size controls how many records are imported in
                        each sync. The maximum allowed is 2,000.
                      </p>
                      <div
                        className="input-container"
                        style={{ marginTop: '8px' }}
                      >
                        <input
                          type="number"
                          id="batchSize"
                          placeholder="Enter batch size"
                          value={config?.batchSize || ''}
                          onChange={(e) => {
                            const inputValue = parseInt(e.target.value) || 0;
                            const numericValue = Math.min(inputValue, 2000);
                            setBatchSizeError(
                              inputValue > 2000
                                ? 'Batch size cannot exceed 2500.'
                                : ''
                            );
                            onChangeVal('batchSize', numericValue);
                          }}
                        />
                      </div>
                    </div>

                    {batchSizeError && (
                      <div
                        className="batchError"
                        style={{
                          color: 'red',
                          marginTop: '4px',
                          fontSize: '12px',
                        }}
                      >
                        {batchSizeError}
                      </div>
                    )}
                  </div> */}
                </div>
              )}
            </div>
          </div>
          {config.isSyncVoucher && (
            <div
              className={
                config.isInvoicedDocuments ? 'batch-size-container' : ''
              }
              style={{ marginTop: '-40px' }}
            >
              <div className="invoiceBlock">
                <div
                  className="checkbox-container"
                  style={{ alignItems: 'center', marginLeft: 0 }}
                >
                  <label className="checkBoxSettings">
                    <input
                      className="checkBoxInput"
                      type="checkbox"
                      checked={config.isInvoicedDocuments}
                      onChange={(e) =>
                        onChangeVal('isInvoicedDocuments', e.target.checked)
                      }
                    />
                    Sales voucher document
                  </label>
                </div>

                {config.isInvoicedDocuments && (
                  <div
                    className="form-group folderPath tally"
                    style={{ marginTop: '0', marginBottom: '0' }}
                  >
                    <label htmlFor="invoicedFolderPath">Folder Path:</label>
                    <div className="inputButtonBlock">
                      <input
                        type="text"
                        id="invoicedFolderPath"
                        placeholder="Ex: D:/Documents/UserName/Desktop/Invoices"
                        value={config?.invoicedFolderPath}
                        onChange={(e) =>
                          onChangeVal('invoicedFolderPath', e.target.value)
                        }
                      />
                      <button
                        onClick={handleInvoicedFolderChange}
                        className="select-folder-btn blue"
                        type="button"
                      >
                        <span>
                          {config?.invoicedFolderPath
                            ? 'Change Folder'
                            : 'Select Folder'}
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="tallySettingTopSectioon">
        <h3 className="head">Export data to Tally</h3>
        <div className="tallyDetails">
          <div className="form-group Export">
            <div className="salesOrder">
              <input
                style={{ width: '14px' }}
                type="checkbox"
                id="isSalesOrder"
                checked={config?.isSalesOrder}
                onChange={(e) => onChangeVal('isSalesOrder', e.target.checked)}
              />
              <span style={{ fontSize: '14px' }}>Sales Order</span>
            </div>
            <div className="datePicker">
              <label
                htmlFor="salesOrderDate"
                className="salesOrderdate"
                style={{ minWidth: 0 }}
              >
                Order Date:
              </label>
              <div
                className={`my-date-container ${
                  hasSavedSalesOrderDate ? 'disabled-field' : ''
                }`}
              >
                <DatePicker
                  showMonthDropdown
                  showYearDropdown
                  maxDate={new Date()}
                  minDate={lastYear}
                  dropdownMode="select"
                  selected={
                    latestAuditLogDate
                      ? new Date(latestAuditLogDate)
                      : salesOrderDate
                  }
                  disabled={hasSavedSalesOrderDate}
                  onChange={(date: Date | null) => {
                    if (date && !hasSavedSalesOrderDate) {
                      setSalesOrderDate(date);
                      onChangeVal('soDate', date.getTime());
                      setOpenSalesOrder(false);
                    }
                  }}
                  onChangeRaw={(e) => {
                    if (hasSavedSalesOrderDate) return;
                    const inputValue = (e.target as HTMLInputElement).value;

                    const fullDateFormat = moment(
                      inputValue,
                      'YYYY-MM-DD HH:mm:ss.SSS',
                      true
                    );
                    const partialFormats = [
                      'YYYY',
                      'YYYY-MM',
                      'YYYY-MM-DD',
                      'YYYY-MM-DD HH',
                      'YYYY-MM-DD HH:mm',
                    ];

                    if (fullDateFormat.isValid()) {
                      setSalesOrderDate(fullDateFormat.toDate());
                      onChangeVal('soDate', fullDateFormat.valueOf());
                    } else {
                      for (const format of partialFormats) {
                        const parsed = moment(inputValue, format, true);
                        if (parsed.isValid()) {
                          setSalesOrderDate(parsed.toDate());
                          onChangeVal('soDate', parsed.valueOf());
                          break;
                        }
                      }
                    }
                  }}
                  showTimeSelect
                  timeFormat="HH:mm:ss"
                  timeIntervals={1}
                  dateFormat="yyyy-MM-dd HH:mm:ss.SSS"
                  placeholderText="YYYY-MM-DD HH:mm:ss.SSS"
                  open={hasSavedSalesOrderDate ? false : openSalesOrder}
                  onInputClick={() => {
                    if (!hasSavedSalesOrderDate) {
                      setOpenSalesOrder(!openSalesOrder);
                    }
                  }}
                  onClickOutside={() => setOpenSalesOrder(false)}
                />

                <div
                  onClick={() => {
                    if (!hasSavedSalesOrderDate) {
                      setOpenSalesOrder(!openSalesOrder);
                    }
                  }}
                  className={hasSavedSalesOrderDate ? 'disabled-field' : ''}
                >
                  <img
                    src={ZO_SVGS.Calendar}
                    alt="Calendar Icon"
                    className="calendar-icon"
                  />
                </div>
              </div>
              {/* <button
                type="button"
                onClick={() => handleFetchDate()}
                style={{
                  padding: '6px 16px',
                  backgroundColor: '#ffffff',
                  color: '#32a7e8',
                  borderStyle: 'solid',
                  borderWidth: '1px',
                  borderColor: '#32a7e8',
                  borderRadius: '4px',
                  fontSize: '14px',
                  fontWeight: '500',
                  opacity: isSyncing || salesOrderDate ? 0.6 : 1,
                  whiteSpace: 'nowrap',
                }}
              >
                {isSyncing ? 'Fetching...' : 'Fetch Date'}
              </button> */}
            </div>
          </div>
        </div>
      </div>
      <div className="tallySettingTopSectioon">
        <h3 className="head">Logs</h3>
        <div className="form-group rotate arrow" style={{ width: '360px' }}>
          <label htmlFor="logRotation">Log Rotation Policy:</label>
          <select
            id="logRotation"
            value={config?.logRotation}
            onChange={(e) => onChangeVal('logRotation', e.target.value)}
          >
            <option value="7">7 days</option>
            <option value="15">15 days</option>
            <option value="30">30 days</option>
          </select>
        </div>
      </div>
      <div className="savebutton">
        <button className="save-btn" disabled={!isChanged}>
          Save Changes
        </button>
      </div>
    </>
  );
};

export default TallyConfiguration;
