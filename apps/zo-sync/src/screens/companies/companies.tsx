import React from 'react';
import './companies.scss';
import { ZO_SVGS } from '../../assets/svg';
import { useCompanies } from './useCompanies';
import { WarningModal } from '@zonofi/sync-components';
import { useSyncData } from './sync-data-tally';

export const Companies: React.FC = () => {
  const {
    loading,
    isOnline,
    fetchCompaniesData,
    Refreshing,
    companiesList,
    companyInfo,
  } = useCompanies();

  const {
    SyncData,
    SyncOrder,
    Syncing,
    showSyncConfirmation,
    setShowSyncConfirmation,
    confirmCompany,
    checkCompanyGUID,
    checkCompanyName,
    orderLoading,
  } = useSyncData();

  return (
    <div className="companies">
      {showSyncConfirmation.open && (
        <WarningModal
          message={
            'This is a different company. Would you like to proceed with the sync?'
          }
          onConfirm={() => confirmCompany(checkCompanyGUID, checkCompanyName)}
          onCancel={() =>
            setShowSyncConfirmation({ open: false, type: 'order' })
          }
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
          The following companies are fetched from Tally. You can sync them to
          keep updated.
        </p>
      </div>

      {/* Companies List */}
      <div className="companies_list">
        <ul>
          {companiesList.length > 0 ? (
            companiesList
              .slice()
              .sort((a, b) => {
                if (a.status === 'Connected' && b.status !== 'Connected')
                  return -1;
                if (a.status !== 'Connected' && b.status === 'Connected')
                  return 1;
                return 0;
              })
              .map((company) => {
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
                        <span>{company.name?.charAt(0).toUpperCase()}</span>
                      </div>
                      <div className="title">
                        <h2>{company.name}</h2>

                        <h3 className="infoCompany">
                          {companyInfo && isActive && (
                            <>
                              <img src={ZO_SVGS.warning} alt="Company Info" />
                              Heads up! This is a different company from the one
                              you last synced.
                            </>
                          )}
                        </h3>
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
