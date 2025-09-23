import React, { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import moment from 'moment';
import { ZO_SVGS } from '../../assets/svg';
import { ToolTip } from '../helper/toolTip';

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
  handleInvoicedFolderChange: () => void;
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
  handleInvoicedFolderChange,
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
  const [openProduct, setOpenProduct] = useState(false);
  const [openVoucherProduct, setOpenVoucherProduct] = useState(false);
  const [openCustomer, setOpenCustomer] = useState(false);
  const [openVoucherCustomer, setOpenVoucherCustomer] = useState(false);
  const [openVoucher, setOpenVoucher] = useState(false);
  const [openSalesOrder, setOpenSalesOrder] = useState(false);

  useEffect(() => {
    if (!salesOrderDate && latestAuditLogDate) {
      setSalesOrderDate(moment(latestAuditLogDate).toDate());
    }
  }, [latestAuditLogDate]);

  return (
    <>
      <AlterIdWarningTooltip
        isVisible={showAlterIdWarning}
        onClose={() => setShowAlterIdWarning(false)}
      />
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

          <div className="form-group arrow" style={{ width: '360px' }}>
            <label htmlFor="syncFrequency">Sync Frequency:</label>
            <select
              id="syncFrequency"
              value={config?.frequency}
              onChange={(e) => onChangeVal('frequency', e.target.value)}
              disabled={config?.syncType === 'Manual Sync'}
            >
              {process.env.NX_APP_ENV === 'PROD' ? (
                <>
                  <option value="30">Every 30 minutes</option>
                  <option value="60">Every 1 hour</option>
                  <option value="180">Every 3 hours</option>
                  <option value="360">Every 6 hours</option>
                </>
              ) : (
                <>
                  <option value="5">Every 5 Minutes</option>
                  <option value="10">Every 10 Minutes</option>
                  <option value="15">Every 15 Minutes</option>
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
                  Products
                </label>
              </div>
              <div className="startDateGap">
                <label
                  htmlFor="startDate"
                  className={`labelStartDate ${
                    !config.isProductMaster ||
                    config?.isVoucherProductMaster ||
                    (config?.productAlterId &&
                      Number(config.productAlterId) > 0)
                      ? 'disabled-field'
                      : ''
                  }`}
                >
                  Start Date:
                </label>
                <div
                  className={
                    !config.isProductMaster ||
                    config?.isVoucherProductMaster ||
                    (config?.productAlterId &&
                      Number(config.productAlterId) > 0)
                      ? 'disabled-field'
                      : ''
                  }
                >
                  <div className="my-date-container">
                    <DatePicker
                      selected={productStartDate}
                      showMonthDropdown
                      showYearDropdown
                      maxDate={new Date()}
                      minDate={lastYear}
                      dropdownMode="select"
                      onChange={(date: Date | null) => {
                        if (date) {
                          setProductStartDate(date);
                          onChangeVal(
                            'productStartDate',
                            moment(date).format('YYYYMMDD')
                          );
                          setOpenProduct(false);
                        }
                      }}
                      onChangeRaw={(e) => {
                        const inputValue = (e.target as HTMLInputElement).value;
                        const parsedDate = moment(
                          inputValue,
                          'YYYY-MM-DD',
                          true
                        );

                        if (parsedDate.isValid()) {
                          const dateObj = parsedDate.toDate();
                          setProductStartDate(dateObj);
                          onChangeVal(
                            'productStartDate',
                            parsedDate.format('YYYYMMDD')
                          );
                        }
                      }}
                      dateFormat="yyyy-MM-dd"
                      placeholderText="YYYY-MM-DD"
                      open={openProduct}
                      onInputClick={() => setOpenProduct(!openProduct)}
                      onClickOutside={() => setOpenProduct(false)}
                      disabled={
                        !config.isProductMaster ||
                        config?.isVoucherProductMaster ||
                        (config?.productAlterId &&
                          Number(config.productAlterId) > 0)
                      }
                    />

                    <div onClick={() => setOpenProduct(!openProduct)}>
                      <img
                        src={ZO_SVGS.Calendar}
                        alt="Calendar Icon"
                        className="calendar-icon"
                      />
                    </div>
                  </div>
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
                  name="productAlterId"
                  placeholder="Enter"
                  value={config?.productAlterId}
                  onChange={handleAlterIdChange}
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

            <div className="form-group">
              <div className="checkbox-container">
                <div className="checkBox">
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
                    <span>Voucher Products</span>{' '}
                  </label>
                </div>
              </div>

              <div className="startDateGap">
                <label
                  htmlFor="startDate"
                  className={`labelStartDate ${
                    !config?.isVoucherProductMaster ? 'disabled-field' : ''
                  }`}
                >
                  Start Date:
                </label>
                <div
                  className={
                    !config?.isVoucherProductMaster ? 'disabled-field' : ''
                  }
                >
                  <div className="my-date-container">
                    <DatePicker
                      selected={voucherProductStartDate}
                      showMonthDropdown
                      showYearDropdown
                      maxDate={new Date()}
                      minDate={lastYear}
                      dropdownMode="select"
                      onChange={(date: Date | null) => {
                        if (date) {
                          setVoucherProductStartDate(date);
                          onChangeVal(
                            'voucherProductStartDate',
                            moment(date).format('YYYYMMDD')
                          );
                          setOpenVoucherProduct(false);
                        }
                      }}
                      onChangeRaw={(e) => {
                        const inputValue = (e.target as HTMLInputElement).value;
                        const parsedDate = moment(
                          inputValue,
                          'YYYY-MM-DD',
                          true
                        );

                        if (parsedDate.isValid()) {
                          const dateObj = parsedDate.toDate();
                          setVoucherProductStartDate(dateObj);
                          onChangeVal(
                            'voucherProductStartDate',
                            parsedDate.format('YYYYMMDD')
                          );
                        }
                      }}
                      dateFormat="yyyy-MM-dd"
                      placeholderText="YYYY-MM-DD"
                      open={openVoucherProduct}
                      onInputClick={() =>
                        setOpenVoucherProduct(!openVoucherProduct)
                      }
                      onClickOutside={() => setOpenVoucherProduct(false)}
                      disabled={!config.isVoucherProductMaster}
                    />
                    <div
                      onClick={() => setOpenVoucherProduct(!openVoucherProduct)}
                    >
                      <img
                        src={ZO_SVGS.Calendar}
                        alt="Calendar Icon"
                        className="calendar-icon"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* <div className="masterAlter">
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
                  name="voucherProductAlterID"
                  placeholder="Enter"
                  value={config?.voucherProductAlterID}
                  onChange={handleAlterIdChange}
                  disabled={!config.isVoucherProductMaster}
                  className={
                    !config.isVoucherProductMaster ? 'disabled-field' : ''
                  }
                />
              </div> */}
            </div>
            <div
              className={`form-group excludeStock ${
                !config.isProductMaster ? 'disabled-field' : ''
              }`}
            >
              <label>Exclude Stock Groups</label>
              <ToolTip
                title={
                  'Stock items from the specified groups will not be fetched from Tally'
                }
              >
                <img
                  src={ZO_SVGS.info2}
                  alt="info"
                  className="info-icon"
                  style={{ cursor: 'pointer' }}
                />
              </ToolTip>

              <input
                type="text"
                id="excludeStockGroup"
                name="excludeStockGroup"
                placeholder="Enter comma separated values (e.g., BAR, BASE)"
                value={
                  Array.isArray(config?.excludeStockGroup)
                    ? config.excludeStockGroup.join(', ')
                    : config?.excludeStockGroup || ''
                }
                onChange={(e) => {
                  const value = e.target.value;
                  onChangeVal('excludeStockGroup', value);
                }}
                // disabled={config.isVoucherProductMaster}
                // className={
                //   !config.isVoucherProductMaster ? 'disabled-field' : ''
                // }
              />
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
                  Customers
                </label>
              </div>

              <div className="startDateGap">
                <label
                  className={`labelStartDate ${
                    !config.isCustomerMaster ||
                    config?.isVoucherCustomerMaster ||
                    (config?.customerAlterId &&
                      Number(config.customerAlterId) > 0)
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
                    config?.isVoucherCustomerMaster ||
                    (config?.customerAlterId &&
                      Number(config.customerAlterId) > 0)
                      ? 'disabled-field'
                      : ''
                  }
                >
                  <div className="my-date-container">
                    <DatePicker
                      selected={customerStartDate}
                      showMonthDropdown
                      showYearDropdown
                      maxDate={new Date()}
                      minDate={lastYear}
                      dropdownMode="select"
                      onChange={(date: Date | null) => {
                        if (date) {
                          setCustomerStartDate(date);
                          onChangeVal(
                            'customerStartDate',
                            moment(date).format('YYYYMMDD')
                          );
                          setOpenCustomer(false);
                        }
                      }}
                      onChangeRaw={(e) => {
                        const inputValue = (e.target as HTMLInputElement).value;
                        const parsedDate = moment(
                          inputValue,
                          'YYYY-MM-DD',
                          true
                        );

                        if (parsedDate.isValid()) {
                          const dateObj = parsedDate.toDate();
                          setCustomerStartDate(dateObj);
                          onChangeVal(
                            'customerStartDate',
                            parsedDate.format('YYYYMMDD')
                          );
                        }
                      }}
                      dateFormat="yyyy-MM-dd"
                      placeholderText="YYYY-MM-DD"
                      open={openCustomer}
                      onInputClick={() => setOpenCustomer(!openCustomer)}
                      onClickOutside={() => setOpenCustomer(false)}
                      disabled={
                        !config.isCustomerMaster ||
                        (config?.customerAlterId &&
                          Number(config.customerAlterId) > 0)
                      }
                    />

                    <div onClick={() => setOpenCustomer(!openCustomer)}>
                      <img
                        src={ZO_SVGS.Calendar}
                        alt="Calendar Icon"
                        className="calendar-icon"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="masterAlter">
                <label
                  className={`alterIds ${
                    !config.isCustomerMaster || config?.isVoucherCustomerMaster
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

            <div className="form-group">
              <div className="checkbox-container">
                <div className="checkBox">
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
                    <span>Voucher Customers</span>{' '}
                  </label>
                </div>
              </div>

              <div className="startDateGap">
                <label
                  className={`labelStartDate ${
                    !config.isVoucherCustomerMaster ? 'disabled-field' : ''
                  }`}
                  htmlFor="startDate"
                >
                  Start Date:
                </label>
                <div
                  className={
                    !config.isVoucherCustomerMaster ? 'disabled-field' : ''
                  }
                >
                  <div className="my-date-container">
                    <DatePicker
                      selected={voucherCustomerStartDate}
                      showMonthDropdown
                      showYearDropdown
                      maxDate={new Date()}
                      minDate={lastYear}
                      dropdownMode="select"
                      onChange={(date: Date | null) => {
                        if (date) {
                          setVoucherCustomerStartDate(date);
                          onChangeVal(
                            'voucherCustomerStartDate',
                            moment(date).format('YYYYMMDD')
                          );
                          setOpenVoucherCustomer(false);
                        }
                      }}
                      onChangeRaw={(e) => {
                        const inputValue = (e.target as HTMLInputElement).value;
                        const parsedDate = moment(
                          inputValue,
                          'YYYY-MM-DD',
                          true
                        );

                        if (parsedDate.isValid()) {
                          const dateObj = parsedDate.toDate();
                          setVoucherCustomerStartDate(dateObj);
                          onChangeVal(
                            'voucherCustomerStartDate',
                            parsedDate.format('YYYYMMDD')
                          );
                        }
                      }}
                      dateFormat="yyyy-MM-dd"
                      placeholderText="YYYY-MM-DD"
                      open={openVoucherCustomer}
                      onInputClick={() =>
                        setOpenVoucherCustomer(!openVoucherCustomer)
                      }
                      onClickOutside={() => setOpenVoucherCustomer(false)}
                      disabled={!config.isVoucherCustomerMaster}
                    />

                    <div
                      onClick={() =>
                        setOpenVoucherCustomer(!openVoucherCustomer)
                      }
                    >
                      <img
                        src={ZO_SVGS.Calendar}
                        alt="Calendar Icon"
                        className="calendar-icon"
                      />
                    </div>
                  </div>
                </div>
              </div>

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
            <div
              className="line"
              style={{ marginTop: '30px', marginBottom: '25px' }}
            ></div>
            <div className="form-group" style={{ marginBottom: '3px' }}>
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
                  Vouchers Data
                </label>
              </div>

              <div className="startDateGap">
                <label
                  className={`labelStartDate ${
                    !config?.isSyncVoucher ||
                    (config?.voucherAlterId &&
                      Number(config.voucherAlterId) > 0)
                      ? 'disabled-field'
                      : ''
                  }`}
                  htmlFor="voucherStartDate"
                >
                  Start Date:
                </label>

                <div
                  className={
                    !config.isSyncVoucher ||
                    (config?.voucherAlterId &&
                      Number(config.voucherAlterId) > 0)
                      ? 'disabled-field'
                      : ''
                  }
                >
                  <div className="my-date-container">
                    <DatePicker
                      selected={voucherStartDate}
                      showMonthDropdown
                      showYearDropdown
                      maxDate={new Date()}
                      minDate={lastYear}
                      dropdownMode="select"
                      onChange={(date: Date | null) => {
                        if (date) {
                          setVoucherStartDate(date);
                          onChangeVal(
                            'voucherStartDate',
                            moment(date).format('YYYYMMDD')
                          );
                          setOpenVoucher(false);
                        }
                      }}
                      onChangeRaw={(e) => {
                        const inputValue = (e.target as HTMLInputElement).value;
                        const parsedDate = moment(
                          inputValue,
                          'YYYY-MM-DD',
                          true
                        );

                        if (parsedDate.isValid()) {
                          const dateObj = parsedDate.toDate();
                          setVoucherStartDate(dateObj);
                          onChangeVal(
                            'voucherStartDate',
                            parsedDate.format('YYYYMMDD')
                          );
                        }
                      }}
                      dateFormat="yyyy-MM-dd"
                      placeholderText="YYYY-MM-DD"
                      open={openVoucher}
                      onInputClick={() => setOpenVoucher(!openVoucher)}
                      onClickOutside={() => setOpenVoucher(false)}
                      disabled={
                        config?.voucherAlterId &&
                        Number(config.voucherAlterId) > 0
                      }
                    />

                    <div onClick={() => setOpenVoucher(!openVoucher)}>
                      <img
                        src={ZO_SVGS.Calendar}
                        alt="Calendar Icon"
                        className="calendar-icon"
                      />
                    </div>
                  </div>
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
                  name="voucherAlterId"
                  placeholder="Enter"
                  value={config?.voucherAlterId}
                  onChange={handleAlterIdChange}
                  disabled={!config.isSyncVoucher}
                  className={!config.isSyncVoucher ? 'disabled-field' : ''}
                />
              </div>
            </div>
          </div>

          <div className="invoiceBlock">
            <div
              className="checkbox-container"
              style={{ alignItems: 'center', marginLeft: 0 }}
            >
              <label
                className={`checkBoxSettings ${
                  !config?.isSyncVoucher ? 'disabled-field' : ''
                }`}
              >
                <input
                  className="checkBoxInput"
                  type="checkbox"
                  checked={config.isInvoicedDocuments}
                  onChange={(e) =>
                    onChangeVal('isInvoicedDocuments', e.target.checked)
                  }
                  disabled={!config.isSyncVoucher}
                />
                Sales voucher document
              </label>
            </div>

            <div
              className={`form-group folderPath tally ${
                !config?.isInvoicedDocuments ? 'disabled-field' : ''
              }`}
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
                  disabled={!config?.isInvoicedDocuments}
                  className={
                    !config?.isInvoicedDocuments ? 'disabled-field' : ''
                  }
                />
                <button
                  onClick={handleInvoicedFolderChange}
                  className="select-folder-btn blue"
                  type="button"
                  disabled={!config?.isInvoicedDocuments}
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
          <div className="form-group batchSize" style={{ marginTop: '15px' }}>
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
                    const inputValue = parseInt(e.target.value) || 0;
                    const numericValue = Math.min(inputValue, 2000);
                    setBatchSizeError(
                      inputValue > 2000 ? 'Batch size cannot exceed 2500.' : ''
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
              <div className="my-date-container">
                <DatePicker
                  showMonthDropdown
                  showYearDropdown
                  maxDate={new Date()}
                  minDate={lastYear}
                  dropdownMode="select"
                  selected={salesOrderDate}
                  onChange={(date: Date | null) => {
                    if (date) {
                      const selectedDate = moment(date);
                      setSalesOrderDate(date);
                      onChangeVal(
                        'salesOrderDate',
                        selectedDate.format('YYYY-MM-DD HH:mm:ss.SSS')
                      );
                      setOpenSalesOrder(false);
                    }
                  }}
                  onChangeRaw={(e) => {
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
                      onChangeVal(
                        'salesOrderDate',
                        fullDateFormat.format('YYYY-MM-DD HH:mm:ss.SSS')
                      );
                    } else {
                      for (const format of partialFormats) {
                        const parsed = moment(inputValue, format, true);
                        if (parsed.isValid()) {
                          setSalesOrderDate(parsed.toDate());
                          onChangeVal(
                            'salesOrderDate',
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
                  open={openSalesOrder}
                  onInputClick={() => setOpenSalesOrder(!openSalesOrder)}
                  onClickOutside={() => setOpenSalesOrder(false)}
                />

                <div onClick={() => setOpenSalesOrder(!openSalesOrder)}>
                  <img
                    src={ZO_SVGS.Calendar}
                    alt="Calendar Icon"
                    className="calendar-icon"
                  />
                </div>
              </div>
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
