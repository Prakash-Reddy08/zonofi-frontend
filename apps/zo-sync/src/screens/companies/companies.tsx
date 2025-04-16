import React from 'react';
import './companies.scss';
import { ZO_SVGS } from '../../assets/svg';
import { useCompanies } from './useCompanies';
import { WarningModal } from '@zonofi/sync-components';

export const Companies: React.FC = () => {
  const {
    loading,
    orderLoading,
    isOnline,
    SyncData,
    Syncing,
    SyncOrder,
    fetchCompaniesData,
    Refreshing,
    companiesList,
    showSyncConfirmation,
    setShowSyncConfirmation,
    confirmCompany,
    checkCompanyGUID,
    checkCompanyName,
  } = useCompanies();

  return (
    <div className="companies">
      {showSyncConfirmation.open && (
        <WarningModal
          message={'This is a different company. Would you like to proceed with the sync?'}
          onConfirm={() => confirmCompany(checkCompanyGUID,checkCompanyName)} 
          onCancel={() => setShowSyncConfirmation({ open: false, type: 'order' })}
        />
      )}

      {(loading || orderLoading) && (
        <div className="sync-overlay">
          <div className="sync-spinner"></div>
          <p className="sync-message">
            {orderLoading
              ? 'Exporting the orders...'
              : 'Fetching Tally companies...'}
          </p>
        </div>
      )}

      {/* Content */}
      <div className="companies_top_sec">
        <div className="tally_logo">
          <img src={ZO_SVGS.TallyLogo} alt="Tally Logo" />
        </div>
        <div className="tallyconnect_online">
          <ul>
            <li>
              <a>
                <span
                  className={isOnline ? 'connecticon' : 'offconnection'}
                ></span>
                <span>
                  {isOnline ? 'Tally Connected' : 'Tally Disconnected'}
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
          <div className="head_right">
            <ul>
              <li className="syncnow">
                <button
                  onClick={() => SyncData(true)}
                  disabled={Syncing}
                  title={
                    Syncing
                      ? 'Syncing in progress, please wait...'
                      : 'Click to import Ledgers,StockItems,PriceLists,Vouchers'
                  }
                >
                  {Syncing ? 'Syncing...' : 'Import Data'}
                </button>
              </li>
              <li className="syncOrders">
                <button
                  onClick={() => SyncOrder(true)}
                  disabled={orderLoading}
                  title={
                    orderLoading
                      ? 'Exporting in progress, please wait...'
                      : 'Click to Export Sales Orders'
                  }
                >
                  {orderLoading ? 'Exporting...' : 'Export Orders'}
                </button>
              </li>
              {/* <li className="syncnow">
                <button
                  onClick={SyncOrder}
                  disabled={Syncing}
                >

                  {Syncing ? 'Syncing in progress...' : 'Sync Order'}
                </button>
              </li> */}

              <span className="Refreshpipeline">|</span>
              <li className="refresh">
                <button
                  onClick={fetchCompaniesData}
                  title="Click to get available company"
                >
                  {Refreshing ? 'Refreshing...' : 'Refresh'}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="head_left">
        <p>
          The following accounts are fetched from Tally. You can sync them to
          keep updated.
        </p>
      </div>

      {/* Companies List */}
      <div className="companies_list">
        <ul>
          {companiesList.length > 0 ? (
            companiesList.map((company) => {
              const isActive = company.status === 'Connected';

              return (
                <li
                  key={company.id}
                  className={`company-item ${
                    company.status === 'Connected'
                      ? 'connected'
                      : 'disconnected'
                  }`}
                >
                  <div className="item_left_sec">
                    <div className="name">
                      <span>{company.id}</span>
                    </div>
                    <div className="title">
                      <h2>{company.name}</h2>
                    </div>
                  </div>

                  {isActive && Syncing && (
                    <span className="sync-status">
                      {company.name} Syncing...
                    </span>
                  )}

                  <div className="status_sec">
                    <span className="statusicon">.</span>
                    {company.status}
                  </div>
                </li>
              );
            })
          ) : (
            <table>
              <tr>
                <td className="nocompany_found" colSpan={5}>
                  <span className="icon">
                    <img src={ZO_SVGS.noCompaniesFound} alt="No Company" />
                  </span>
                  No Companies Found
                </td>
              </tr>
            </table>
          )}
        </ul>
      </div>
    </div>
  );
};
