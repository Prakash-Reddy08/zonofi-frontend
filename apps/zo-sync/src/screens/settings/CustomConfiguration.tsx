import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import moment from 'moment';
import { ZO_SVGS } from '../../assets/svg';

interface Props {
  config: any;
  salesOrderDate: Date | null;
  onChangeVal: (key: string, value: any) => void;
  handleSelectFolder: () => void;
  setSalesOrderDate: (date: Date) => void;
  latestAuditLogDate: Date | null;
  isSyncing: boolean;
  isChanged: boolean;
}

const CustomConfiguration: React.FC<Props> = ({
  config,
  onChangeVal,
  handleSelectFolder,
  setSalesOrderDate,
  salesOrderDate,
  isSyncing,
  isChanged,
  latestAuditLogDate,
}) => {
    const CustomDateInput = React.forwardRef(({ value, onClick }: any, ref) => (
      <div onClick={onClick} className="custom-date-input">
        <span className={`date-placeholder ${value ? 'filled' : 'empty'}`}>
          {value || 'YYYY-MM-DD'}
        </span>
        <img
          src={ZO_SVGS.Calendar}
           alt="Calendar Icon"
          className="calendar-icon"
        />
      </div>
    ));
  return (
    <>
      <div className="form-group">
        <label htmlFor="path">Folder Path</label>
        {/* <span className="semiCol">:</span> */}
        <input
          type="text"
          id="path"
          placeholder="Ex: D:/Documents/UserName/Desktop/Tally"
          value={config?.folderPath}
          onChange={(e) => onChangeVal('folderPath', e.target.value)}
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

      {/* Common Configuration Fields */}
      <div className="form-group">
        <label>Sync Type</label>
        {/* <span className="semiCol">:</span> */}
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
      <div className="form-group arrow" style={{ width: '460px' }}>
        <label htmlFor="syncFrequency">Sync Frequency</label>
        {/* <span className="semiCol">:</span> */}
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

      {!latestAuditLogDate && (
              <div className="form-group">
                <label htmlFor="salesOrderDate">Sales Order Date</label>
                {/* <span className="semiCol">:</span> */}
                <DatePicker
                  selected={salesOrderDate}
                  onChange={(date: Date | null) => {
                    if (date) {
                      setSalesOrderDate(date);
                      onChangeVal(
                        'salesOrderDate',
                        moment(date).format('YYYY-MM-DD')
                      );
                    }
                  }}
                  dateFormat="yyyy-MM-dd"
                  placeholderText="YYYY-MM-DD"
                  customInput={<CustomDateInput />}
                />
              </div>
            )}
      <div className="form-group">
        <label htmlFor="isSalesOrder">Export Data</label>
        {/* <span className="semiCol">:</span> */}
        <input
          style={{ width: '14px' }}
          type="checkbox"
          id="isSalesOrder"
          checked={config?.isSalesOrder}
          onChange={(e) => onChangeVal('isSalesOrder', e.target.checked)}
        />
        <span style={{ fontSize: '14px' }}>Sales Order</span>
      </div>
      <div className="savebutton">
        <button type="submit" className="save-btn" disabled={!isChanged}>
          Save Changes
        </button>
      </div>
    </>
  );
};

export default CustomConfiguration;
