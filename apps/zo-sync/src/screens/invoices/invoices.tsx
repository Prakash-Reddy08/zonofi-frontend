import React from 'react';
import './invoices.scss';
import { ZO_SVGS } from '../../assets/svg';
import { ZO_SYNC_PNGS } from '../../assets/png';
import Popup from 'reactjs-popup';
import Pagination from '../helper/pagination';
import { ListErpUploadsStatus } from '@zonofi/sync-store';
import { useNavigate } from 'react-router-dom';
import { getStatusTag } from '../status-tag/status-tag';
import { useInvoices } from '../../hooks/useInvoices';

interface Invoice {
  invoiceNumber: string;
  invoiceDate: string;
  customerName: string;
  invoiceAmount: string;
  invoiceStatus: string;
  status: ListErpUploadsStatus;
}

enum InviteStatus {
  ACCEPT = 'A',
  PENDING = 'P',
  NOT_INVITED = 'N',
}

export const Invoices: React.FC = () => {
  const navigate = useNavigate();
  const {
    config,
    erpSystemCode,
    isOnline,
    isInvoiceMapped,
    loading,
    selectedId,
    dropdownOptions,
    tempStatusFilter,
    filteredInvoiceRecords,
    currentPage,
    totalPages,
    popupRef,
    setTempStatusFilter,
    applyFilter,
    clearFilter,
    onDropdownClick,
    handleDropdownChange,
    setCurrentPage,
  } = useInvoices();

  const renderStatus = (invoiceStatus: InviteStatus) => {
    switch (invoiceStatus) {
      case InviteStatus.ACCEPT:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
            }}
          >
            ACCEPT
          </span>
        );
      case InviteStatus.PENDING:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#F089431A',
              borderRadius: 4,
              color: '#F08943',
              fontSize: 10,
            }}
          >
            PENDING
          </span>
        );
      case InviteStatus.NOT_INVITED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
            }}
          >
            NOT_INVITED
          </span>
        );
      default:
        return null;
    }
  };

  const handleNavigation = () => {
    navigate('/home?screen=settings');
  };

  return !isInvoiceMapped ? (
    <div className="top_notMapped">
      <h2>Invoices</h2>
      <div className="customerNotMapped">
        <div className="icon_notMapped">
          <img src={ZO_SVGS.invoices_notMapped} />
        </div>
        <div className="notMapped_text">
          <h2>Invoice Masters Setup Pending</h2>
          <h3>It seems you haven’t provided column mapping for Invoices.</h3>
          <h3>
            Go to{' '}
            <span
              onClick={handleNavigation}
              style={{
                color: '#32A7E8',
                textDecoration: 'underline',
                cursor: 'pointer',
              }}
            >
              Settings Column Mapping
            </span>{' '}
            to set it up.
          </h3>
        </div>
      </div>
    </div>
  ) : (
    <div className="masters">
      {erpSystemCode === 'TALLY' ? (
        <div className="masters_top_sec">
          <div className="tally_logo">
            <img src={ZO_SVGS.TallyLogo} alt="Tally Logo" />
          </div>
          <div className="tallyconnect_online">
            <ul>
              <li>
                <a>
                  <span
                    className={
                      config?.isTallyConnected ? 'connecticon' : 'offconnection'
                    }
                  ></span>
                  <span>
                    {config?.isTallyConnected
                      ? 'Tally Connected'
                      : 'Tally Disconnected'}
                  </span>
                </a>
                <span className="pipeline">|</span>
              </li>
              <li>
                <a>
                  <span className={isOnline ? 'onlineicon' : 'offlineicon'}>
                    <img
                      src={isOnline ? ZO_SVGS.Vector : ZO_SVGS.Disconnected}
                      alt={isOnline ? 'Online Icon' : 'Offline Icon'}
                    />
                  </span>
                  {isOnline ? 'Online' : 'Offline'}
                </a>
              </li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="masters_top_sec">
          <div className="custom_logo">
            <img src={ZO_SYNC_PNGS.FolderLogo} alt="Custom Logo" />
            <span>Custom Setup</span>
          </div>
          <div className="tallyconnect_online">
            <ul>
              <li>
                <a>
                  <span className="onlineicon">
                    <img src={ZO_SVGS.Vector} alt="Online Icon" />
                  </span>
                  Online
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}

      <div className="invoice_list_sec">
        <div className="heading">
          <div className="left">
            <p>{filteredInvoiceRecords.length} Invoices Found</p>
          </div>
          <div className="invoice-head-right-section">
            <div className="filter">
              <Popup
                ref={popupRef}
                trigger={
                  <div className="icons">
                    <img
                      width={50}
                      height={30}
                      src={ZO_SVGS.FilterNew}
                      alt="Filter Icon"
                    />
                  </div>
                }
                position="bottom right"
                closeOnDocumentClick
                on="click"
                arrow={false}
                contentStyle={{
                  borderRadius: '10px',
                  padding: '15px',
                  width: '250px',
                  boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.2)',
                }}
              >
                <div className="popupfilter">
                  <div className="popup-header">
                    <span className="filter-title">FILTERS</span>
                    <span className="clear-filters" onClick={clearFilter}>
                      Clear Filter
                    </span>
                  </div>

                  <div className="popup-content">
                    <label>
                      <input
                        type="radio"
                        value="successful"
                        checked={tempStatusFilter === 'successful'}
                        onChange={() => setTempStatusFilter('successful')}
                      />
                      Successful
                    </label>
                    <label>
                      <input
                        type="radio"
                        value="failed"
                        checked={tempStatusFilter === 'failed'}
                        onChange={() => setTempStatusFilter('failed')}
                      />
                      Failed
                    </label>
                  </div>
                  <div className="popup-footer">
                    <button className="apply-filters-btn" onClick={applyFilter}>
                      Apply Filter
                    </button>
                  </div>
                </div>
              </Popup>
            </div>
            <div className="right">
              <select
                id="syncFrequency"
                value={selectedId}
                onClick={onDropdownClick}
                onChange={(e) => handleDropdownChange(e.target.value)}
                style={{
                  backgroundImage: ZO_SVGS.ArrowDown,
                }}
              >
                {loading ? (
                  <option value="Loading">Loading...</option>
                ) : dropdownOptions.length > 0 ? (
                  dropdownOptions.map((option, index) => (
                    <option key={index} value={option.id}>
                      {`${option.fileName}`}
                    </option>
                  ))
                ) : (
                  <option value="No options">No options available</option>
                )}
              </select>
            </div>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => setCurrentPage(page)}
            />
          </div>
        </div>
        <div className="invoice_list">
          <table>
            <thead>
              <tr>
                <th style={{ paddingLeft: '20px' }}>S.No</th>
                <th>Invoice Number</th>
                <th>Invoice Date</th>
                <th>Customer Name</th>
                <th>Invoice Amount</th>
                <th>Invoice Status</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7}>
                    <div className="page-loading-container">
                      <div className="loading-spinner"></div>
                    </div>
                  </td>
                </tr>
              ) : (
                <>
                  {filteredInvoiceRecords.length > 0 ? (
                    filteredInvoiceRecords.map((invoice, index) => {
                      let sNo = index + 1;
                      return (
                        <tr key={invoice.invoiceNumber}>
                          <td style={{ paddingLeft: '20px' }}>{sNo}</td>
                          <td>{invoice.invoiceNumber}</td>
                          <td>{invoice.invoiceDate}</td>
                          <td style={{ fontWeight: 600 }}>
                            {invoice.customerName}
                          </td>
                          <td>{invoice.invoiceAmount}</td>
                          <td>
                            {renderStatus(
                              invoice.invoiceStatus as InviteStatus
                            )}
                          </td>
                          <td>{getStatusTag(invoice.status)}</td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td className="noinvoice_found" colSpan={7}>
                        <span className="icon">
                          <img
                            width={30}
                            src={ZO_SVGS.InvoiceSidebarDark}
                            alt="No Invoices"
                          />
                        </span>
                        No invoices found
                      </td>
                    </tr>
                  )}
                </>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
