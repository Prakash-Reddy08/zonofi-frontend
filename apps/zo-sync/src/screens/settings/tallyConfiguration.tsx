import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import moment from 'moment';
import { ZO_SVGS } from '../../assets/svg';

interface Props {
  config: any;
  voucherStartDate: Date | null;
  salesOrderDate: Date | null;
  startDate: Date | null;
  setVoucherStartDate: (date: Date) => void;
  setCustomerStartDate: (date: Date) => void;
  setVoucherCustomerStartDate: (date: Date) => void;
  setProductStartDate: (date: Date) => void;
  setVoucherProductStartDate: (date: Date) => void;
  customerStartDate: Date | null;
  voucherCustomerStartDate: Date | null;
  productStartDate: Date | null;
  voucherProductStartDate: Date | null;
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
}

const TallyConfiguration: React.FC<Props> = ({
  config,
  voucherStartDate,
  salesOrderDate,
  startDate,
  setProductStartDate,
  setVoucherStartDate,
  setCustomerStartDate,
  setVoucherProductStartDate,
  setVoucherCustomerStartDate,
  customerStartDate,
  voucherCustomerStartDate,
  productStartDate,
  voucherProductStartDate,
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
}) => {
  const [batchSizeError, setBatchSizeError] = useState('');

  const CustomDateInput = React.forwardRef(
    ({ value, onClick, displayValue, configKey }: any, ref) => (
      <div onClick={onClick} className="custom-date-input">
        <span className={`date-placeholder ${value ? 'filled' : 'empty'}`}>
          {displayValue
            ? moment(displayValue).format('YYYY-MM-DD HH:mm:ss')
            : value
            ? moment(value).format('YYYY-MM-DD')
            : configKey === 'customerStartDate'
            ? moment(config.customerStartDate).format('YYYY-MM-DD')
            : configKey === 'productStartDate'
            ? moment(config.productStartDate).format('YYYY-MM-DD')
            : configKey === 'voucherStartDate'
            ? moment(config.voucherStartDate).format('YYYY-MM-DD')
            : configKey === 'voucherCustomerStartDate'
            ? moment(config.voucherCustomerStartDate).format('YYYY-MM-DD')
            : configKey === 'voucherProductStartDate'
            ? moment(config.voucherProductStartDate).format('YYYY-MM-DD')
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

  return (
    <>
      <div className="tallySettingTopSectioon">
        <h3 className="head">Automation</h3>
        <div className="tallyDetails">
          <div className="form-group automation">
            <label htmlFor="ipAddress">IP Address:</label>
            {/* <span className="semiCol">:</span> */}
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
            {/* <span className="semiCol">:</span> */}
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

          <div className="form-group arrow" style={{ width: '360px' }}>
            <label htmlFor="syncFrequency">Sync Frequency:</label>
            <select
              id="syncFrequency"
              value={config?.frequency}
              onChange={(e) => onChangeVal('frequency', e.target.value)}
              disabled={config?.syncType === 'Manual Sync'}
            >
              <option value="1">Every 1 Hour</option>
              <option value="3">Every 3 Hours</option>
              <option value="6">Every 6 Hours</option>
              <option value="12">Every 12 Hours</option>
            </select>
          </div>
        </div>
      </div>
      <div className="tallySettingTopSectioon">
        <h3 className="head">Import</h3>
        <div className="tallyDetails">
          <div className="masterDatesection" style={{ borderBottom: 0 }}>
            <div className="form-group">
              <div
                className="checkbox-container"
                style={{ alignItems: 'center', marginLeft: 0, gap: 0 }}
              >
                <label className="checkBoxSettings">
                  <input
                    className="checkBoxInput"
                    type="checkbox"
                    checked={config.isProductMaster}
                    onChange={(e) =>
                      onChangeVal('isProductMaster', e.target.checked)
                    }
                  />
                  Product Data
                </label>
              </div>
              <div className="startDateGap">
                <label
                  htmlFor="startDate"
                  className="labelStartDate"
                  style={{
                    color: productHideAlterId ? '#aaa' : 'black',
                    cursor: productHideAlterId ? 'not-allowed' : 'default',
                  }}
                >
                  Start Date:
                </label>
                <div
                  style={{
                    opacity: productHideAlterId ? 0.4 : 1,
                    pointerEvents: productHideAlterId ? 'none' : 'auto',
                  }}
                >
                  <DatePicker
                    selected={productStartDate}
                    onChange={(date: Date | null) => {
                      if (date) {
                        setProductStartDate(date);
                        onChangeVal(
                          'productStartDate',
                          moment(date).format('YYYYMMDD')
                        );
                      }
                    }}
                    dateFormat="yyyy-MM-dd"
                    placeholderText="YYYY-MM-DD"
                    customInput={
                      <CustomDateInput
                        configKey="productStartDate"
                        disabled={productHideAlterId}
                      />
                    }
                    disabled={productHideAlterId}
                  />
                </div>
              </div>

              <div className="masterAlter">
                <label className="alterIds" htmlFor="productAlterId">
                  Alter ID:
                </label>
                <input
                  type="text"
                  id="productAlterId"
                  placeholder="Enter"
                  value={config?.productAlterId}
                  onChange={(e) =>
                    onChangeVal('productAlterId', e?.target?.value)
                  }
                />
              </div>
            </div>

            <div className="form-group">
              <div
                className="checkbox-container"
                style={{ alignItems: 'center', marginLeft: 0, gap: 0 }}
              >
                <label className="checkBoxSettings">
                  <input
                    className="checkBoxInput"
                    type="checkbox"
                    checked={config.isVoucherProductMaster}
                    onChange={(e) =>
                      onChangeVal('isVoucherProductMaster', e.target.checked)
                    }
                  />
                  Voucher Products Data
                </label>
              </div>
              <div className="startDateGap">
                <label
                  htmlFor="startDate"
                  className="labelStartDate"
                  style={{
                    color: voucherProductHideAlterId ? '#aaa' : 'black',
                    cursor: voucherProductHideAlterId
                      ? 'not-allowed'
                      : 'default',
                  }}
                >
                  Start Date:
                </label>
                <div
                  style={{
                    opacity: voucherProductHideAlterId ? 0.4 : 1,
                    pointerEvents: voucherProductHideAlterId ? 'none' : 'auto',
                  }}
                >
                  <DatePicker
                    selected={voucherProductStartDate}
                    onChange={(date: Date | null) => {
                      if (date) {
                        setVoucherProductStartDate(date);
                        onChangeVal(
                          'voucherProductStartDate',
                          moment(date).format('YYYYMMDD')
                        );
                      }
                    }}
                    dateFormat="yyyy-MM-dd"
                    placeholderText="YYYY-MM-DD"
                    customInput={
                      <CustomDateInput
                        configKey="voucherProductStartDate"
                        disabled={voucherProductHideAlterId}
                      />
                    }
                    disabled={voucherProductHideAlterId}
                  />
                </div>
              </div>

              <div className="masterAlter">
                <label className="alterIds" htmlFor="voucherProductAlterID">
                  Alter ID:
                </label>
                <input
                  type="text"
                  id="voucherProductAlterID"
                  placeholder="Enter"
                  value={config?.voucherProductAlterID}
                  onChange={(e) =>
                    onChangeVal('voucherProductAlterID', e?.target?.value)
                  }
                />
              </div>
            </div>

            <div className="form-group">
              <div
                className="checkbox-container"
                style={{ alignItems: 'center', marginLeft: 0 }}
              >
                <label className="checkBoxSettings">
                  <input
                    className="checkBoxInput"
                    type="checkbox"
                    checked={config.isCustomerMaster}
                    onChange={(e) =>
                      onChangeVal('isCustomerMaster', e.target.checked)
                    }
                  />
                  Customer Data
                </label>
              </div>
              <div className="startDateGap">
                <label
                  className="labelStartDate"
                  htmlFor="startDate"
                  style={{
                    color: customerHideAlterId ? '#aaa' : 'black',
                    cursor: customerHideAlterId ? 'not-allowed' : 'default',
                  }}
                >
                  Start Date:
                </label>
                <div
                  style={{
                    opacity: customerHideAlterId ? 0.4 : 1,
                    pointerEvents: customerHideAlterId ? 'none' : 'auto',
                  }}
                >
                  <DatePicker
                    selected={customerStartDate}
                    onChange={(date: Date | null) => {
                      if (date) {
                        setCustomerStartDate(date);
                        onChangeVal(
                          'customerStartDate',
                          moment(date).format('YYYYMMDD')
                        );
                      }
                    }}
                    dateFormat="yyyy-MM-dd"
                    placeholderText="YYYY-MM-DD"
                    customInput={
                      <CustomDateInput
                        configKey="customerStartDate"
                        disabled={customerHideAlterId}
                      />
                    }
                    disabled={customerHideAlterId}
                  />
                </div>
              </div>

              <div className="masterAlter">
                <label className="alterIds" htmlFor="customerAlterId">
                  Alter ID:
                </label>
                <input
                  type="text"
                  id="customerAlterId"
                  placeholder="Enter"
                  value={config?.customerAlterId}
                  onChange={(e) =>
                    onChangeVal('customerAlterId', e?.target?.value)
                  }
                />
              </div>
            </div>

            <div className="form-group">
              <div
                className="checkbox-container"
                style={{ alignItems: 'center', marginLeft: 0 }}
              >
                <label className="checkBoxSettings">
                  <input
                    className="checkBoxInput"
                    type="checkbox"
                    checked={config.isVoucherCustomerMaster}
                    onChange={(e) =>
                      onChangeVal('isVoucherCustomerMaster', e.target.checked)
                    }
                  />
                  Voucher Customers Data
                </label>
              </div>
              <div className="startDateGap">
                <label
                  className="labelStartDate"
                  htmlFor="startDate"
                  style={{
                    color: voucherCustomerHideAlterId ? '#aaa' : 'black',
                    cursor: voucherCustomerHideAlterId
                      ? 'not-allowed'
                      : 'default',
                  }}
                >
                  Start Date:
                </label>
                <div
                  style={{
                    opacity: voucherCustomerHideAlterId ? 0.4 : 1,
                    pointerEvents: voucherCustomerHideAlterId ? 'none' : 'auto',
                  }}
                >
                  <DatePicker
                    selected={voucherCustomerStartDate}
                    onChange={(date: Date | null) => {
                      if (date) {
                        setVoucherCustomerStartDate(date);
                        onChangeVal(
                          'voucherCustomerStartDate',
                          moment(date).format('YYYYMMDD')
                        );
                      }
                    }}
                    dateFormat="yyyy-MM-dd"
                    placeholderText="YYYY-MM-DD"
                    customInput={
                      <CustomDateInput
                        configKey="voucherCustomerStartDate"
                        disabled={voucherCustomerHideAlterId}
                      />
                    }
                    disabled={voucherCustomerHideAlterId}
                  />
                </div>
              </div>

              <div className="masterAlter">
                <label className="alterIds" htmlFor="voucherCustomerAlterId">
                  Alter ID:
                </label>
                <input
                  type="text"
                  id="voucherCustomerAlterId"
                  placeholder="Enter"
                  value={config?.voucherCustomerAlterId}
                  onChange={(e) =>
                    onChangeVal('voucherCustomerAlterId', e?.target?.value)
                  }
                />
              </div>
            </div>

            <div className="form-group">
              <div
                className="checkbox-container"
                style={{ alignItems: 'center', marginLeft: 0 }}
              >
                <label className="checkBoxSettings">
                  <input
                    className="checkBoxInput"
                    type="checkbox"
                    checked={config.isSyncVoucher}
                    onChange={(e) =>
                      onChangeVal('isSyncVoucher', e.target.checked)
                    }
                  />
                  Voucher Data
                </label>
              </div>
              <div className="startDateGap">
                <label
                  className="labelStartDate"
                  htmlFor="voucherStartDate"
                  style={{
                    color: vouchersAlterId ? '#aaa' : 'black',
                    cursor: vouchersAlterId ? 'not-allowed' : 'default',
                  }}
                >
                  Start Date:
                </label>
                <div
                  style={{
                    opacity: vouchersAlterId ? 0.4 : 1,
                    pointerEvents: vouchersAlterId ? 'none' : 'auto',
                  }}
                >
                  <DatePicker
                    selected={voucherStartDate}
                    onChange={(date: Date | null) => {
                      if (date) {
                        setVoucherStartDate(date);
                        onChangeVal(
                          'voucherStartDate',
                          moment(date).format('YYYYMMDD')
                        );
                      }
                    }}
                    dateFormat="yyyy-MM-dd"
                    placeholderText="YYYY-MM-DD"
                    customInput={
                      <CustomDateInput
                        configKey="voucherStartDate"
                        disabled={vouchersAlterId}
                      />
                    }
                    disabled={vouchersAlterId}
                  />
                </div>
              </div>

              <div className="masterAlter">
                <label className="alterIds" htmlFor="voucherAlterId">
                  Alter ID:
                </label>
                <input
                  type="text"
                  id="voucherCustomerAlterId"
                  placeholder="Enter"
                  value={config?.voucherAlterId}
                  onChange={(e) =>
                    onChangeVal('voucherAlterId', e?.target?.value)
                  }
                />
              </div>
            </div>

            {/* <div className="custom-checkbox-group">
              <label>Data:</label>
              <span className="semiCol">:</span>
              <div className="checkbox-container">
                <label>
                  <input
                    type="checkbox"
                    checked={config.isProductMaster}
                    onChange={(e) =>
                      onChangeVal('isProductMaster', e.target.checked)
                    }
                  />
                  Product Data
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={config.isCustomerMaster}
                    onChange={(e) => {
                      onChangeVal('isCustomerMaster', e.target.checked);
                    }}
                  />
                  Customer Data
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={config.isVoucherCustomerMaster}
                    onChange={(e) => {
                      onChangeVal('isVoucherCustomerMaster', e.target.checked);
                    }}
                  />
                  Voucher Customers Data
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
            </div> */}
            <div>
              {/* <div className="form-group">
                <label htmlFor="masterAlterId">Product Alter ID:</label>
                <input
                  type="text"
                  id="productAlterId"
                  placeholder="Enter"
                  value={config?.productAlterId}
                  onChange={(e) => {
                    onChangeVal('productAlterId', e?.target?.value);
                  }}
                />
              </div> */}
              {/* <div className="form-group">
                <label htmlFor="masterAlterId">Customer Alter ID:</label>
                <input
                  type="text"
                  id="customerAlterId"
                  placeholder="Enter"
                  value={config?.customerAlterId}
                  onChange={(e) => {
                    onChangeVal('customerAlterId', e?.target?.value);
                  }}
                />
              </div> */}

              {/* <div className="form-group">
                <label htmlFor="voucherAlterId">Voucher Alter ID:</label>
                <input
                  type="text"
                  id="voucherAlterId"
                  placeholder="Enter"
                  value={config?.voucherAlterId}
                  onChange={(e) => {
                    onChangeVal('voucherAlterId', e?.target?.value);
                  }}
                />
              </div> */}

              {/* <div className="form-group">
                <label htmlFor="voucherCustomerAlterId">
                  Vouchers Customers Alter ID:
                </label>
                <input
                  type="text"
                  id="voucherCustomerAlterId"
                  placeholder="Enter"
                  value={config?.voucherCustomerAlterId}
                  onChange={(e) => {
                    onChangeVal('voucherCustomerAlterId', e?.target?.value);
                  }}
                />
              </div> */}
              <div className="line" style={{ marginTop: '30px' }}></div>
              <div
                className="form-group batchSize"
                style={{ marginTop: '30px' }}
              >
                <label htmlFor="batchSize">Batch Size:</label>
                {/* <span className="semiCol">:</span> */}
                <div>
                  <div className="input-container">
                    <input
                      type="number"
                      id="batchSize"
                      placeholder="Enter batch size"
                      value={config?.batchSize || ''}
                      onChange={(e) => {
                        const numericValue = Math.min(
                          parseInt(e.target.value) || 0,
                          5000
                        );
                        setBatchSizeError(
                          numericValue > 5000
                            ? 'Batch size cannot exceed 5000.'
                            : ''
                        );
                        onChangeVal('batchSize', numericValue);
                      }}
                    />
                  </div>

                  {batchSizeError && (
                    <div
                      className="batchError"
                      style={{
                        color: 'red',
                        marginLeft: '15px',
                        fontSize: '12px',
                      }}
                    >
                      {batchSizeError}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="tallySettingTopSectioon">
        <h3 className="head">Export</h3>
        <div className="tallyDetails">
          <div className="form-group Export">
            <div className="salesOrder">
              {/* <label htmlFor="isSalesOrder">Data:</label> */}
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
            <div className="datePicker">
              <label htmlFor="salesOrderDate">Order Date:</label>
              {/* <span className="semiCol">:</span> */}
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
                        ? moment(latestAuditLogDate).format(
                            'YYYY-MM-DD HH:mm:ss.SSS'
                          )
                        : ''
                    }
                  />
                }
              />
            </div>
          </div>
          {/* <div className="form-group">
            <label htmlFor="isSalesOrder">Data:</label>
            <span className="semiCol">:</span>
            <input
              style={{ width: '14px' }}
              type="checkbox"
              id="isSalesOrder"
              checked={config?.isSalesOrder}
              onChange={(e) => onChangeVal('isSalesOrder', e.target.checked)}
            />
            <span style={{ fontSize: '14px' }}>Sales Order</span>
          </div> */}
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
