import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import moment from 'moment';
import { ZO_SVGS } from '../../assets/svg';
import { NewSwitchTabs } from '@zonofi/sync-components';

interface Props {
  config: any;
  salesOrderDate: Date | null;
  onChangeVal: (key: string, value: any) => void;
  handleSelectFolder: () => void;
  handleGoToWebApp: (value: any) => void;
  handleSalesSelectFolder: () => void;
  handleCheckConfiguration: (value: any) => void;
  setSalesOrderDate: (date: Date) => void;
  unmappedColumns: string[];
  latestAuditLogDate: Date | null;
  isSyncing: boolean;
  isChanged: boolean;
  isCustomerMapped: boolean;
  isProductMapped: boolean;
  isLedgerMapped: boolean;
  isInvoiceMapped: boolean;
  isPriceListMapped: boolean;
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
  salesOrderDate,
  isSyncing,
  isChanged,
  latestAuditLogDate,
}) => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const tabs = [
    { tabName: 'Configuartions', tabIcon: ZO_SVGS.Settings },
    { tabName: 'Column Mappings', tabIcon: ZO_SVGS.Custom_column },
  ];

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

  return (
    <>
      {/* Tab Navigation
      <div className="tab-navigation">
        <div
          className={`tab-item ${
            activeTab === 'General Configuration' ? 'active' : ''
          }`}
          onClick={() => setActiveTab('General Configuration')}
        >
          <img
            src={ZO_SVGS.Settings}
            alt="Settings Icon"
            className="settings-icon"
          />
          Configuration
        </div>
        <div
          className={`tab-item ${
            activeTab === 'Column Mapping' ? 'active' : ''
          }`}
          onClick={() => setActiveTab('Column Mapping')}
        >
          Column Mapping
        </div>
      </div> */}

      <NewSwitchTabs
        setSelectedTab={(val) => setActiveTab(val)}
        selectedTab={activeTab}
        tabs={tabs}
      />

      <span className="line">line</span>

      {activeTab === 0 && (
        <div className="general-configuration">
          <div className="warning">
            <span className="step">
              {unmappedColumns.length > 0 &&
                `${unmappedColumns.join(', ')} columns are not mapped. `}
              <span
                className="click-here"
                onClick={() => setActiveTab(1)}
              >
                Click here
              </span>
              {` to map them.`}
            </span>
          </div>
          <div className="customTopSection">
            <h3 className="head">Automation</h3>
            <div className="form-groupTop">
              <div className="form-group">
                <label>Sync Type</label>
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
                      disabled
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
              <div className="form-group arrow" style={{ width: '420px' }}>
                <label htmlFor="syncFrequency">Sync Frequency</label>
                <select
                  id="syncFrequency"
                  value={config?.frequency}
                  onChange={(e) => onChangeVal('frequency', e.target.value)}
                  disabled={config?.syncType === 'Manual Sync'}
                >
                  <option value="1">Every 1 Minute</option>
                  <option value="5">Every 5 Minutes</option>
                  <option value="30">Every 30 Minutes</option>
                  <option value="45">Every 45 Minutes</option>
                  <option value="60">Every 60 Minutes</option>
                </select>
              </div>
            </div>
          </div>
          {/* Main Folder Path */}
          <div className="customTopSection">
            <h3 className="head">Import</h3>
            <div className="form-groupTop">
              <div className="form-group">
                <label htmlFor="path">Folder Path</label>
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
                <label>Data</label>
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
                </div>
              </div>
            </div>
          </div>
          {/* <span className="line">line</span> */}

          {/* Sales Order Folder Path */}
          <div className="customTopSection">
            <h3 className="head">Export</h3>
            <div className="form-groupTop">
              <div className="form-group">
                <label htmlFor="salesPath">Sales Order Folder Path</label>
                <input
                  type="text"
                  id="salesPath"
                  placeholder="Ex: D:/Documents/UserName/Desktop/Sales"
                  value={config?.salesOrderFolderPath}
                  onChange={(e) =>
                    onChangeVal('salesOrderFolderPath', e.target.value)
                  }
                />
                <button
                  onClick={handleSalesSelectFolder}
                  className="select-folder-btn blue"
                  disabled={isSyncing}
                  type="button"
                >
                  <span>
                    {config?.salesOrderFolderPath
                      ? 'Change Folder'
                      : 'Select Folder'}
                  </span>
                </button>
              </div>

              {/* Sales Order Date Picker */}
              <div className="form-group">
                <label htmlFor="salesOrderDate">Sales Order Date</label>
                <DatePicker
                  selected={salesOrderDate}
                  onChange={(date: Date | null) => {
                    if (date) {
                      const selectedDate = moment(date);
                      setSalesOrderDate(date);
                      onChangeVal(
                        'salesOrderDate',
                        selectedDate.format('YYYY-MM-DD HH:mm:ss.SSS')
                      );
                    }
                  }}
                  showTimeSelect
                  timeFormat="HH:mm:ss"
                  timeIntervals={1}
                  dateFormat="yyyy-MM-dd HH:mm:ss.SSS"
                  placeholderText="YYYY-MM-DD HH:mm:ss.SSS"
                  customInput={
                    <CustomDateInput
                      displayValue={
                        salesOrderDate
                          ? moment(salesOrderDate).format(
                              'YYYY-MM-DD HH:mm:ss.SSS'
                            )
                          : latestAuditLogDate
                      }
                    />
                  }
                />
              </div>
              {/* Export Data Checkbox */}
              <div className="form-group">
                <label htmlFor="isSalesOrder">Data</label>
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
          <div className="customer">
            <span className="cusIcon">
              <img
                src={ZO_SVGS.CustomerSettings}
                alt="customerSettings"
                height={40}
                width={40}
              />
            </span>
            <span className="masterContent">Customers</span>
            <span className={isCustomerMapped ? 'mapped' : 'notMapped'}>
              {isCustomerMapped ? 'Mapped' : 'Not Mapped'}
            </span>
          </div>
          <div className="customer">
            <span className="cusIcon">
              <img
                src={ZO_SVGS.ProductSettings}
                alt="customerSettings"
                height={40}
                width={40}
              />
            </span>
            <span className="masterContent">Products</span>
            <span className={isProductMapped ? 'mapped' : 'notMapped'}>
              {isProductMapped ? 'Mapped' : 'Not Mapped'}
            </span>
          </div>
          <div className="customer">
            <span className="cusIcon">
              <img
                src={ZO_SVGS.InvoiceSettings}
                alt="customerSettings"
                height={40}
                width={40}
              />
            </span>
            <span className="masterContent">Invoices</span>
            <span className={isInvoiceMapped ? 'mapped' : 'notMapped'}>
              {isInvoiceMapped ? 'Mapped' : 'Not Mapped'}
            </span>
          </div>
          <div className="customer">
            <span className="cusIcon">
              <img
                src={ZO_SVGS.LedgerSettings}
                alt="customerSettings"
                height={40}
                width={40}
              />
            </span>
            <span className="masterContent">Ledgers</span>
            <span className={isLedgerMapped ? 'mapped' : 'notMapped'}>
              {isLedgerMapped ? 'Mapped' : 'Not Mapped'}
            </span>
          </div>
          <div className="customer">
            <span className="cusIcon">
              <img
                src={ZO_SVGS.PriceList}
                alt="customerSettings"
                height={40}
                width={40}
              />
            </span>
            <span className="masterContent">PriceList</span>
            <span className={isPriceListMapped ? 'mapped' : 'notMapped'}>
              {isPriceListMapped ? 'Mapped' : 'Not Mapped'}
            </span>
          </div>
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
