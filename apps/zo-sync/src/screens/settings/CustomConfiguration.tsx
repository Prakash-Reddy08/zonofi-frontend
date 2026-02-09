import React, { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import moment from 'moment';
import { ZO_SVGS } from '../../assets/svg';
import { NewSwitchTabs } from '@zonofi/sync-components';
import { ZO_SYNC_PNGS } from '../../assets/png';

interface Props {
  config: any;
  salesOrderDate: Date | null;
  onChangeVal: (key: string, value: any) => void;
  handleSelectFolder: () => void;
  handleGoToWebApp: (value: any) => void;
  handleSalesSelectFolder: () => void;
  handleCheckConfiguration: (value: any) => void;
  setSalesOrderDate: (date: Date) => void;
  handleInvoicedFolderChangeCustom: () => void;
  unmappedColumns: string[];
  latestAuditLogDate: Date | null;
  isSyncing: boolean;
  isChanged: boolean;
  isCustomerMapped: boolean;
  isProductMapped: boolean;
  isLedgerMapped: boolean;
  isInvoiceMapped: boolean;
  isPriceListMapped: boolean;
  isCfaMapped: boolean;
  isDivisionMapped: boolean;
  isTrialBalanceMapped: boolean;
  isOrderInboundMapped: boolean;
  isDispatchInboundMapped: boolean;
}

const CustomConfiguration: React.FC<Props> = ({
  config,
  onChangeVal,
  handleSelectFolder,
  handleGoToWebApp,
  handleSalesSelectFolder,
  handleCheckConfiguration,
  setSalesOrderDate,
  unmappedColumns,
  isCustomerMapped,
  isProductMapped,
  isLedgerMapped,
  isInvoiceMapped,
  isPriceListMapped,
  isCfaMapped,
  isDivisionMapped,
  isTrialBalanceMapped,
  isOrderInboundMapped,
  isDispatchInboundMapped,
  salesOrderDate,
  isSyncing,
  isChanged,
  latestAuditLogDate,
  handleInvoicedFolderChangeCustom,
}) => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const lastYear = new Date();
  lastYear.setFullYear(lastYear.getFullYear() - 2);
  const tabs = [
    {
      tabName: 'Configurations',
      selectedIcon: ZO_SVGS.Settings,
      unselectedIcon: ZO_SVGS.settingsOnTab,
    },
    {
      tabName: 'Column Mappings',
      selectedIcon: ZO_SVGS.Custom_column,
      unselectedIcon: ZO_SVGS.custom_column_onTab,
    },
  ];

  const hasSavedSalesOrderDate = !!(config?.soDate || config?.soLastSynctAt);

  useEffect(() => {
    if (!salesOrderDate && latestAuditLogDate) {
      setSalesOrderDate(moment(latestAuditLogDate).toDate());
    }
  }, [latestAuditLogDate]);

  const CustomDateInput = React.forwardRef(
    ({ value, onClick, displayValue }: any, ref) => (
      <div onClick={onClick} className="custom-date-input">
        <span className={`date-placeholder ${value ? 'filled' : 'empty'}`}>
          {displayValue
            ? moment(displayValue).format('YYYY-MM-DD HH:mm:ss')
            : value || 'YYYY-MM-DD HH:mm:ss'}
        </span>
        <img
          src={ZO_SVGS.Calendar}
          alt="Calendar Icon"
          className="calendar-icon"
        />
      </div>
    )
  );

  const mastersData = [
    {
      icon: ZO_SVGS.CustomerSettings,
      name: 'Customers',
      isMapped: isCustomerMapped,
    },
    {
      icon: ZO_SVGS.ProductSettings,
      name: 'Products',
      isMapped: isProductMapped,
    },
    {
      icon: ZO_SVGS.InvoiceSettings,
      name: 'Invoices',
      isMapped: isInvoiceMapped,
    },
    {
      icon: ZO_SVGS.LedgerSettings,
      name: 'Ledgers',
      isMapped: isLedgerMapped,
    },
    {
      icon: ZO_SVGS.PriceList,
      name: 'Price List',
      isMapped: isPriceListMapped,
    },
    {
      icon: ZO_SYNC_PNGS.cfaIcon,
      name: 'CFA',
      isMapped: isCfaMapped,
    },
    {
      icon: ZO_SYNC_PNGS.divisionIcon,
      name: 'Divisions',
      isMapped: isDivisionMapped,
    },
    {
      icon: ZO_SYNC_PNGS.trialBalance,
      name: 'Trial Balance',
      isMapped: isTrialBalanceMapped,
    },
    {
      icon: ZO_SYNC_PNGS.orderInbound,
      name: 'Order Inbound',
      isMapped: isOrderInboundMapped,
    },
    {
      icon: ZO_SYNC_PNGS.dispatchInbound,
      name: 'Dispatch Inbound',
      isMapped: isDispatchInboundMapped,
    },
  ];

  const [openSalesOrder, setOpenSalesOrder] = useState(false);

  return (
    <>
      <NewSwitchTabs
        setSelectedTab={(val) => setActiveTab(val)}
        selectedTab={activeTab}
        tabs={tabs}
      />

      {activeTab === 0 && (
        <div className="general-configuration custom">
          <div className="warning">
            <span className="step">
              {unmappedColumns.length > 0 ? (
                <>
                  {`${unmappedColumns.join(', ')} columns are not mapped. `}
                  <span className="click-here" onClick={() => setActiveTab(1)}>
                    Click here
                  </span>
                  {` to map them.`}
                </>
              ) : (
                'All Masters Mapped'
              )}
            </span>
          </div>
          <div className="customTopSection">
            <h3 className="head">Automation</h3>
            <div className="form-groupTop">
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
              <div className="form-group arrow" style={{ width: '394px' }}>
                <label htmlFor="syncFrequencyCustom">Sync Frequency:</label>
                <select
                  id="syncFrequencyCustom"
                  className={
                    config?.syncType !== 'Automatic Sync'
                      ? 'disabled-select syncFrequencyCustom'
                      : 'syncFrequencyCustom'
                  }
                  value={config?.frequency}
                  onChange={(e) => onChangeVal('frequency', e.target.value)}
                  disabled={config?.syncType !== 'Automatic Sync'}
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
          {/* Main Folder Path */}
          <div className="customTopSection">
            <h3 className="head">Import</h3>
            <div className="form-groupTop">
              <div className="form-group folderPath">
                <label htmlFor="path">Folder Path:</label>
                <input
                  type="text"
                  id="path"
                  placeholder="Ex: D:/Documents/UserName/Desktop/Tally"
                  value={config?.folderPath}
                  onChange={(e) => onChangeVal('folderPath', e.target.value)}
                />
                <button
                  onClick={handleSelectFolder}
                  className="select-folder-btn blue"
                  disabled={isSyncing}
                  type="button"
                >
                  <span>
                    {config?.folderPath ? 'Change Folder' : 'Select Folder'}
                  </span>
                </button>
              </div>

              {/* Import Data Checkboxes */}
              <div className="custom-checkbox-group">
                <label>Data:</label>
                <div className="checkbox-container">
                  {/* <label>
                    <input
                      type="checkbox"
                      checked={config.isAll}
                      onChange={(e) => onChangeVal('isAll', e.target.checked)}
                    />
                    All
                  </label> */}
                  <label>
                    <input
                      type="checkbox"
                      checked={config.isSyncCustomer}
                      onChange={(e) =>
                        onChangeVal('isSyncCustomer', e.target.checked)
                      }
                    />
                    Customers
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      checked={config.isSyncProducts}
                      onChange={(e) =>
                        onChangeVal('isSyncProducts', e.target.checked)
                      }
                    />
                    Products
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      checked={config.isSyncPriceList}
                      onChange={(e) =>
                        onChangeVal('isSyncPriceList', e.target.checked)
                      }
                    />
                    Price List
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      checked={config.isSyncInvoices}
                      onChange={(e) =>
                        onChangeVal('isSyncInvoices', e.target.checked)
                      }
                    />
                    Invoices
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      checked={config.isSyncLedger}
                      onChange={(e) =>
                        onChangeVal('isSyncLedger', e.target.checked)
                      }
                    />
                    Ledger
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      checked={config.isSyncCfa}
                      onChange={(e) =>
                        onChangeVal('isSyncCfa', e.target.checked)
                      }
                    />
                    CFA
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      checked={config.isSyncDivisions}
                      onChange={(e) =>
                        onChangeVal('isSyncDivisions', e.target.checked)
                      }
                    />
                    Divisions
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      checked={config.isSyncTrialBalance}
                      onChange={(e) =>
                        onChangeVal('isSyncTrialBalance', e.target.checked)
                      }
                    />
                    Trial Balance
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      checked={config.isSyncOrderInbound}
                      onChange={(e) =>
                        onChangeVal('isSyncOrderInbound', e.target.checked)
                      }
                    />
                    Order Inbound
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      checked={config.isSyncDispatchInbound}
                      onChange={(e) =>
                        onChangeVal('isSyncDispatchInbound', e.target.checked)
                      }
                    />
                    Dispatch Inbound
                  </label>
                </div>
              </div>
            </div>
            <div
              className="line"
              style={{ marginTop: '30px', marginBottom: '15px' }}
            ></div>
            <div className="invoiceBlock Custom">
              <div
                className="checkbox-container"
                style={{ alignItems: 'center', marginLeft: 0 }}
              >
                <input
                  className="checkBoxInput"
                  style={{ width: '13px', height: '13px', marginTop: '10px' }}
                  type="checkbox"
                  checked={config.isInvoicedDocumentCustom}
                  onChange={(e) =>
                    onChangeVal('isInvoicedDocumentCustom', e.target.checked)
                  }
                />
                <label className="checkBoxSettings">
                  {' '}
                  Sales voucher document
                </label>
              </div>
              <div
                className={`form-group folderPath custom ${
                  !config?.isInvoicedDocumentCustom ? 'disabled-field' : ''
                }`}
              >
                <label htmlFor="invoicedFolderPath">Folder Path:</label>
                <div className="inputButtonBlock">
                  <input
                    type="text"
                    id="invoicedFolderPath"
                    placeholder="Ex: D:/Documents/UserName/Desktop/Invoices"
                    value={config?.invoicedFolderPathCustom}
                    onChange={(e) =>
                      onChangeVal('invoicedFolderPath', e.target.value)
                    }
                    disabled={!config?.isInvoicedDocumentCustom}
                    className={
                      !config?.isInvoicedDocumentCustom ? 'disabled-field' : ''
                    }
                  />
                  <button
                    onClick={handleInvoicedFolderChangeCustom}
                    className="select-folder-btn blue"
                    type="button"
                    disabled={!config?.isInvoicedDocumentCustom}
                  >
                    <span>
                      {config?.invoicedFolderPath
                        ? 'Change Folder'
                        : 'Select Folder'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          {/* <span className="line">line</span> */}

          {/* Sales Order Folder Path */}
          <div className="customTopSection">
            <h3 className="head">Export</h3>
            <div className="form-groupTop">
              <div className="form-group folderPath">
                <label htmlFor="salesOrderFolderPath">
                  Sales Order Folder Path:
                </label>
                <input
                  type="text"
                  id="salesOrderFolderPath"
                  placeholder="Ex: D:/Documents/UserName/Desktop/Sales"
                  value={config?.salesFolderPath}
                  onChange={(e) =>
                    onChangeVal('salesFolderPath', e.target.value)
                  }
                />
                <button
                  onClick={handleSalesSelectFolder}
                  className="select-folder-btn blue"
                  disabled={isSyncing}
                  type="button"
                >
                  <span>
                    {config?.salesFolderPath
                      ? 'Change Folder'
                      : 'Select Folder'}
                  </span>
                </button>
              </div>

              {/* Sales Order Date Picker */}
              <div className="form-group">
                <label htmlFor="salesOrderDate">Sales Order Date:</label>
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
                        const selectedDate = moment(date);
                        setSalesOrderDate(date);
                        onChangeVal(
                          'soDate',
                          selectedDate.format('YYYY-MM-DD HH:mm:ss.SSS')
                        );
                        setOpenSalesOrder(false);
                      }
                    }}
                    onChangeRaw={(e) => {
                      if (hasSavedSalesOrderDate) return;
                      const inputValue = (e.target as HTMLInputElement).value;
                      const fullFormat = moment(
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
                        'YYYY-MM-DD HH:mm:ss',
                      ];

                      if (fullFormat.isValid()) {
                        setSalesOrderDate(fullFormat.toDate());
                        onChangeVal(
                          'soDate',
                          fullFormat.format('YYYY-MM-DD HH:mm:ss.SSS')
                        );
                      } else {
                        for (const format of partialFormats) {
                          const parsed = moment(inputValue, format, true);
                          if (parsed.isValid()) {
                            setSalesOrderDate(parsed.toDate());
                            onChangeVal(
                              'soDate',
                              parsed.format('YYYY-MM-DD HH:mm:ss.SSS')
                            );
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
                    onClickOutside={() => {
                      if (!hasSavedSalesOrderDate) {
                        setOpenSalesOrder(false);
                      }
                    }}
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
              </div>
              {/* Export Data Checkbox */}
              <div className="form-group custom">
                <label htmlFor="isSalesOrder">Data:</label>
                <input
                  style={{ width: '14px' }}
                  type="checkbox"
                  id="isSalesOrder"
                  checked={config?.isSalesOrder}
                  onChange={(e) =>
                    onChangeVal('isSalesOrder', e.target.checked)
                  }
                />
                <span style={{ fontSize: '14px' }}>Sales Order</span>
              </div>
            </div>
          </div>
          <div className="customTopSection">
            <h3 className="head">Logs</h3>
            <div
              className="form-group rotate custom arrow"
              style={{ width: '410px' }}
            >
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

          {/* Save Button */}
          <div className="savebutton">
            <button type="submit" className="save-btn" disabled={!isChanged}>
              Save Changes
            </button>
          </div>
        </div>
      )}

      {activeTab === 1 && (
        <div className="column-Mapping">
          <div className="column-StepsMapping">
            <span className="step">
              Step 1: Got to the Web App to map the unmapped masters.
            </span>
            <span className="step">
              Step 2: Once Configured click on "Refresh".
            </span>
          </div>

          {mastersData?.map((i) => {
            return (
              <div className="customer">
                <span className="cusIcon">
                  <img
                    src={i?.icon}
                    alt="customerSettings"
                    height={40}
                    width={40}
                  />
                </span>
                <span className="masterContent">{i?.name}</span>
                <span className={i?.isMapped ? 'mapped' : 'notMapped'}>
                  {i?.isMapped ? 'Mapped' : 'Not Mapped'}
                </span>
              </div>
            );
          })}
          <div className="lowerSection">
            <div className="btn_sec">
              <button
                type="button"
                className="goToWebApp"
                onClick={handleGoToWebApp}
              >
                Go to Web App
                <img src={ZO_SVGS.ExternalLink} alt="ExternalLink" />
              </button>
            </div>
            <div className="btn_sec">
              <button
                type="button"
                className="refresh"
                onClick={handleCheckConfiguration}
              >
                Refresh
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CustomConfiguration;
