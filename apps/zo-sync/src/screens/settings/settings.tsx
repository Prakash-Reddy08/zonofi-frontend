import React from 'react';
import './settings.scss';
import 'react-toastify/dist/ReactToastify.css';
import 'react-datepicker/dist/react-datepicker.css';
import TallyConfiguration from './tallyConfiguration';
import CustomConfiguration from './CustomConfiguration';
import { useSettings } from './use-settings';

export const Settings: React.FC = () => {
  const {
    selectedErpType,
    unmappedColumns,
    loading,
    isSyncing,
    vouchersAlterId,
    productHideAlterId,
    voucherProductHideAlterId,
    customerHideAlterId,
    voucherCustomerHideAlterId,
    config,
    isChanged,
    startDate,
    voucherStartDate,
    productStartDate,
    voucherProductStartDate,
    customerStartDate,
    voucherCustomerStartDate,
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
    handleSubmit,
    onChangeVal,
    handleSelectFolder,
    handleSalesSelectFolder,
    handleInvoicedFolderChange,
    handleInvoicedFolderChangeCustom,
    handleCheckConfiguration,
    handleGoToWebApp,
    setStartDate,
    setVoucherStartDate,
    setProductStartDate,
    setCustomerStartDate,
    setVoucherProductStartDate,
    setVoucherCustomerStartDate,
  } = useSettings();

  return (
    <div className="settings">
      {loading ? (
        <div className="page-loading-container">
          <div className="loading-spinner" />
        </div>
      ) : (
        <div>
          <div>
            <div className="setting_top_sec">
              <h2>Settings</h2>
              <p>
                {selectedErpType === 'CUSTOM'
                  ? 'Choose a folder on your system to sync files, set frequency type and sync.'
                  : 'Configure sync settings, set up imports, and manage exports seamlessly.'}
              </p>
            </div>
            <form onSubmit={handleSubmit}>
              {selectedErpType === 'TALLY' ? (
                <TallyConfiguration
                  config={config}
                  voucherStartDate={voucherStartDate}
                  startDate={startDate}
                  voucherCustomerStartDate={voucherCustomerStartDate}
                  productStartDate={productStartDate}
                  voucherProductStartDate={voucherProductStartDate}
                  customerStartDate={customerStartDate}
                  setProductStartDate={setProductStartDate}
                  setCustomerStartDate={setCustomerStartDate}
                  setVoucherProductStartDate={setVoucherProductStartDate}
                  setVoucherCustomerStartDate={setVoucherCustomerStartDate}
                  setVoucherStartDate={setVoucherStartDate}
                  setStartDate={setStartDate}
                  onChangeVal={onChangeVal}
                  vouchersAlterId={vouchersAlterId}
                  isChanged={isChanged}
                  salesOrderDate={startDate}
                  setSalesOrderDate={setStartDate}
                  latestAuditLogDate={config.latestAuditLogDate}
                  productHideAlterId={productHideAlterId}
                  voucherProductHideAlterId={voucherProductHideAlterId}
                  customerHideAlterId={customerHideAlterId}
                  voucherCustomerHideAlterId={voucherCustomerHideAlterId}
                  handleInvoicedFolderChange={handleInvoicedFolderChange}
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
                  isCfaMapped={isCfaMapped}
                  isDivisionMapped={isDivisionMapped}
                  isTrialBalanceMapped={isTrialBalanceMapped}
                  isOrderInboundMapped={isOrderInboundMapped}
                  isDispatchInboundMapped={isDispatchInboundMapped}
                  unmappedColumns={unmappedColumns}
                  handleInvoicedFolderChangeCustom={
                    handleInvoicedFolderChangeCustom
                  }
                />
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
