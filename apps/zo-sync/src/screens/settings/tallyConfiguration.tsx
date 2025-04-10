import React, { useEffect, useState } from 'react';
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
  console.log('isChanged', isChanged);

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
        <h3 className="head">Sync details</h3>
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
              {/* <option value="1">Every 1 Hour</option> */}
              <option value="5">Every 5 Minutes</option>
              <option value="10">Every 10 Minutes</option>
              <option value="15">Every 15 Minutes</option>
              {/* <option value="12">Every 12 Hours</option> */}
            </select>
          </div>
        </div>
      </div>
      <div className="tallySettingTopSectioon">
        <h3 className="head">Import data from Tally</h3>
        <div className="tallyDetails">
          <div className="masterDatesection" style={{ borderBottom: 0 }}>
            <div className="form-group">
              <div className="checkbox-container">
                <label className="checkBoxSettings">
                  <input
                    className="checkBoxInput"
                    type="checkbox"
                    checked={config.isProductMaster}
                    onChange={(e) =>
                      onChangeVal('isProductMaster', e.target.checked)
                    }
                  />
                  Product
                </label>
              </div>
              <div className="startDateGap">
                <label
                  htmlFor="startDate"
                  className={`labelStartDate ${
                    !config.isProductMaster || productHideAlterId
                      ? 'disabled-field'
                      : ''
                  }`}
                >
                  Start Date:
                </label>
                <div
                  className={
                    !config.isProductMaster ||
                    productHideAlterId ||
                    config?.isVoucherProductMaster
                      ? 'disabled-field'
                      : ''
                  }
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
                        disabled={!config.isProductMaster || productHideAlterId}
                      />
                    }
                    disabled={!config.isProductMaster || productHideAlterId}
                  />
                </div>
              </div>

              <div className="masterAlter">
                <label
                  className={`alterIds ${
                    !config.isProductMaster || config?.isVoucherProductMaster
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
                  placeholder="Enter"
                  value={config?.productAlterId}
                  onChange={(e) =>
                    onChangeVal('productAlterId', e?.target?.value)
                  }
                  disabled={
                    !config?.isProductMaster || config?.isVoucherProductMaster
                  }
                  className={
                    !config?.isProductMaster || config?.isVoucherProductMaster
                      ? 'disabled-field'
                      : ''
                  }
                />
              </div>
            </div>

            <div className="form-group" style={{ marginLeft: '50px' }}>
              <div className="checkbox-container">
                <label
                  className={`checkBoxSettings ${
                    !config?.isProductMaster ? 'disabled-field' : ''
                  }`}
                >
                  <input
                    className="checkBoxInput"
                    type="checkbox"
                    checked={config?.isVoucherProductMaster}
                    onChange={(e) =>
                      onChangeVal('isVoucherProductMaster', e.target.checked)
                    }
                    disabled={!config?.isProductMaster}
                  />
                  <span>Voucher Products Data</span>{' '}
                </label>
              </div>

              <div className="startDateGap">
                <label
                  htmlFor="startDate"
                  className={`labelStartDate ${
                    !config?.isVoucherProductMaster || voucherProductHideAlterId ? 'disabled-field' : ''
                  }`}
                >
                  Start Date:
                </label>
                <div
                  className={
                    !config?.isVoucherProductMaster || voucherProductHideAlterId ? 'disabled-field' : ''
                  }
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
                      <CustomDateInput configKey="voucherProductStartDate" />
                    }
                    disabled={!config.isVoucherProductMaster}
                  />
                </div>
              </div>

              <div className="masterAlter">
                <label
                  className={`alterIds ${
                    !config.isVoucherProductMaster ? 'disabled-field' : ''
                  }`}
                  htmlFor="voucherProductAlterID"
                >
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
                  disabled={!config.isVoucherProductMaster}
                  className={
                    !config.isVoucherProductMaster ? 'disabled-field' : ''
                  }
                />
              </div>
            </div>
            <div
              className="line"
              style={{ marginTop: '30px', marginBottom: '30px' }}
            ></div>

            <div className="form-group">
              <div className="checkbox-container">
                <label className="checkBoxSettings">
                  <input
                    className="checkBoxInput"
                    type="checkbox"
                    checked={config.isCustomerMaster}
                    onChange={(e) => {
                      const isChecked = e.target.checked;
                      onChangeVal('isCustomerMaster', isChecked);
                    }}
                  />
                  Customer
                </label>
              </div>

              <div className="startDateGap">
                <label
                  className={`labelStartDate ${
                    !config.isCustomerMaster ||
                    customerHideAlterId ||
                    config?.isVoucherCustomerMaster
                      ? 'disabled-field'
                      : ''
                  }`}
                  htmlFor="startDate"
                >
                  Start Date:
                </label>
                <div
                  className={
                    !config.isCustomerMaster ||
                    customerHideAlterId ||
                    config?.isVoucherCustomerMaster
                      ? 'disabled-field'
                      : ''
                  }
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
                        disabled={
                          !config.isCustomerMaster || customerHideAlterId
                        }
                      />
                    }
                    disabled={!config.isCustomerMaster || customerHideAlterId}
                  />
                </div>
              </div>

              <div className="masterAlter">
                <label
                  className={`alterIds ${
                    !config.isCustomerMaster ? 'disabled-field' : ''
                  }`}
                  htmlFor="customerAlterId"
                >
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
                  disabled={
                    !config.isCustomerMaster || config?.isVoucherCustomerMaster
                  }
                  className={
                    !config.isCustomerMaster || config?.isVoucherCustomerMaster
                      ? 'disabled-field'
                      : ''
                  }
                />
              </div>
            </div>

            <div className="form-group" style={{ marginLeft: '50px' }}>
              <div className="checkbox-container">
                <label
                  className={`checkBoxSettings ${
                    !config.isCustomerMaster ? 'disabled-field' : ''
                  }`}
                >
                  <input
                    className="checkBoxInput"
                    type="checkbox"
                    checked={config.isVoucherCustomerMaster}
                    onChange={(e) =>
                      onChangeVal('isVoucherCustomerMaster', e.target.checked)
                    }
                    disabled={!config.isCustomerMaster}
                  />
                  <span>Voucher Customers Data</span>{' '}
                </label>
              </div>

              <div className="startDateGap">
                <label
                  className={`labelStartDate ${
                    !config.isVoucherCustomerMaster || voucherCustomerHideAlterId ? 'disabled-field' : ''
                  }`}
                  htmlFor="startDate"
                >
                  Start Date:
                </label>
                <div
                  className={
                    !config.isVoucherCustomerMaster || voucherCustomerHideAlterId ? 'disabled-field' : ''
                  }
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
                        disabled={!config.isVoucherCustomerMaster}
                      />
                    }
                  />
                </div>
              </div>

              <div className="masterAlter">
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
                  placeholder="Enter"
                  value={config?.voucherCustomerAlterId}
                  onChange={(e) =>
                    onChangeVal('voucherCustomerAlterId', e?.target?.value)
                  }
                  disabled={!config.isVoucherCustomerMaster}
                  className={
                    !config.isVoucherCustomerMaster ? 'disabled-field' : ''
                  }
                />
              </div>
            </div>
            <div
              className="line"
              style={{ marginTop: '30px', marginBottom: '30px' }}
            ></div>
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
                  className={`labelStartDate ${
                    !config.isSyncVoucher || vouchersAlterId
                      ? 'disabled-field'
                      : ''
                  }`}
                  htmlFor="voucherStartDate"
                >
                  Start Date:
                </label>
                <div
                  className={
                    !config.isSyncVoucher || vouchersAlterId
                      ? 'disabled-field'
                      : ''
                  }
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
                        disabled={!config.isSyncVoucher || vouchersAlterId}
                      />
                    }
                    disabled={!config.isSyncVoucher || vouchersAlterId}
                  />
                </div>
              </div>

              <div className="masterAlter">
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
                  placeholder="Enter"
                  value={config?.voucherAlterId}
                  onChange={(e) =>
                    onChangeVal('voucherAlterId', e?.target?.value)
                  }
                  disabled={!config.isSyncVoucher}
                  className={!config.isSyncVoucher ? 'disabled-field' : ''}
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
              <div
                className="line"
                style={{ marginTop: '30px', marginBottom: '30px' }}
              ></div>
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
        <h3 className="head">Export data to Tally</h3>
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
