import React, { useEffect, useState } from 'react';
import './companies.scss';
import { ZO_SVGS } from '../../assets/svg';
import { useCompanies } from './useCompanies';
import { WarningModal } from '@zonofi/sync-components';
import { useSyncData } from './sync-data-tally';
import { LinearProgressWithLabel } from '../helper/statusBar';
import { ToolTip } from '../helper/toolTip';

export const Companies: React.FC = () => {
  const {
    loading,
    isOnline,
    fetchCompaniesData,
    Refreshing,
    companiesList,
    companyInfo,
    previousGuid,
    config,
    matchedCompanyName,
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
    handleCancelSync,
  } = useSyncData();

  const [uploadedBatches, setUploadedBatches] = useState(0);
  const [totalBatches, setTotalBatches] = useState(0);
  const [currentSyncCompany, setCurrentSyncCompany] = useState<string>('');
  const [previousSyncCompany, setPreviousSyncCompany] = useState<string>('');

  useEffect(() => {
    const updateBatchCounts = async () => {
      try {
        // @ts-ignore
        const preferences = await window.electron?.getPreferences();
        if (preferences?.settings) {
          setUploadedBatches(Number(preferences.settings.uploadedBatches) || 0);
          setTotalBatches(Number(preferences.settings.totalBatches) || 0);
          setCurrentSyncCompany(preferences.settings.currentSyncCompany || '');
          setPreviousSyncCompany(
            preferences.settings.previousSyncCompany || ''
          );
        }
      } catch (error) {
        console.error('Error fetching preferences:', error);
      }
    };
    updateBatchCounts();
    const interval = setInterval(updateBatchCounts, 1000);

    return () => clearInterval(interval);
  }, []);
  console.log('companies list', companiesList);

  return (
    <div className="companies">
      {showSyncConfirmation.open && (
        <WarningModal
          message={`You're switching from ${previousSyncCompany} to ${currentSyncCompany}. Would you like to continue with the sync?`}
          onConfirm={() => confirmCompany(checkCompanyGUID, checkCompanyName)}
          onCancel={handleCancelSync}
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
          <div className="head_right">
            <ul>
              <li className="syncnow">
                <ToolTip
                  title={
                    Syncing
                      ? 'Syncing in progress, please wait...'
                      : 'Click to import Ledgers, StockItems, PriceLists, Vouchers'
                  }
                >
                  <button
                    onClick={() => SyncData(true, false, companiesList[0])}
                    disabled={Syncing}
                  >
                    {Syncing ? 'Syncing...' : 'Import Data'}
                  </button>
                </ToolTip>
              </li>
              <li className="syncOrders">
                <ToolTip
                  title={
                    orderLoading
                      ? 'Exporting in progress, please wait...'
                      : 'Click to Export Sales Orders'
                  }
                >
                  <button
                    onClick={() => SyncOrder(true)}
                    disabled={orderLoading}
                  >
                    {orderLoading ? 'Exporting...' : 'Export Orders'}
                  </button>
                </ToolTip>
              </li>

              <span className="Refreshpipeline">|</span>
              <li className="refresh">
                <ToolTip title="Click to get available company">
                  <button onClick={fetchCompaniesData}>
                    {Refreshing ? 'Refreshing...' : 'Refresh'}
                  </button>
                </ToolTip>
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
                const isMatch = company.guid === previousGuid;

                return (
                  <li
                    key={company.id}
                    className={`company-item ${
                      isActive ? 'connected' : 'disconnected'
                    }`}
                  >
                    <div className="item_left_sec">
                      <div className="name">
                        <span>
                          {typeof company.name === 'string' &&
                          company?.name?.length > 0
                            ? company?.name?.charAt(0)?.toUpperCase()
                            : ''}
                        </span>
                      </div>
                      <div className="title">
                        <h2>
                          {typeof company?.name === 'string'
                            ? company?.name
                            : ''}
                        </h2>
                        {company.name === previousSyncCompany && (
                          <div className="sync-warning">
                            <h3 className="infoCompany">Last Synced.</h3>
                          </div>
                        )}

                        {/* <h3 className="infoCompany">
                          {companyInfo && isActive && (
                            <>
                              <img
                                src={ZO_SVGS.warningVector}
                                alt="Company Info"
                              />

                              <ToolTip title="This company is not currently connected to ZoTok. Syncing it may result in overwriting & merging the current ZoTok dataset.">
                                <div className="textOverflow">
                                  This company is not currently connected to
                                  ZoTok. Syncing it may result in overwriting &
                                  merging the current ZoTok dataset.
                                </div>
                              </ToolTip>
                            </>
                          )}

                          {companyInfo && isActive && (
                            <ToolTip
                              title={`To connect switch company to ${
                                matchedCompanyName ||
                                config?.companyNamePrev ||
                                config?.companyName
                              } in Tally`}
                            >
                              <img
                                src={ZO_SVGS.infoCompanies}
                                alt="Company Info"
                                style={{ cursor: 'pointer' }}
                              />
                            </ToolTip>
                          )}
                        </h3> */}
                      </div>
                    </div>

                    {Syncing && company.name === currentSyncCompany && (
                      <span className="sync-status">
                        {company.name} Syncing...
                      </span>
                    )}

                    {isActive && uploadedBatches < totalBatches && (
                      <div className="progress-container">
                        Importing
                        <LinearProgressWithLabel
                          value={
                            totalBatches
                              ? Math.round(
                                  (uploadedBatches / totalBatches) * 100
                                )
                              : 0
                          }
                        />
                        <div className="batch-count">
                          Batch {uploadedBatches} / {totalBatches} Completed
                        </div>
                      </div>
                    )}

                    <div className="status-arrows">
                      <ToolTip
                        title={
                          company.status === 'Disconnected' &&
                          company.id.startsWith('disconnected-')
                            ? 'Company is disconnected'
                            : 'Click to import Ledgers, StockItems, PriceLists, Vouchers'
                        }
                      >
                        <span
                          className="arrow down"
                          onClick={() =>
                            !(
                              company.status === 'Disconnected' &&
                              company.id.startsWith('disconnected-')
                            ) && SyncData(true, false, company)
                          }
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            backgroundColor:
                              company.status === 'Disconnected' &&
                              company.id.startsWith('disconnected-')
                                ? '#e0e0e0'
                                : '#f5f5f5',
                            cursor:
                              company.status === 'Disconnected' &&
                              company.id.startsWith('disconnected-')
                                ? 'not-allowed'
                                : 'pointer',
                            transition: 'background-color 0.2s',
                            opacity:
                              company.status === 'Disconnected' &&
                              company.id.startsWith('disconnected-')
                                ? '0.5'
                                : '1',
                          }}
                        >
                          <img
                            src={ZO_SVGS.rightDown}
                            alt="Up Arrow"
                            style={{ height: '14px', width: '14px' }}
                          />
                        </span>
                      </ToolTip>
                      <ToolTip
                        title={
                          company.status === 'Disconnected' &&
                          company.id.startsWith('disconnected-')
                            ? 'Company is disconnected'
                            : 'Click to Export Sales Orders'
                        }
                      >
                        <span
                          className="arrow up"
                          onClick={() =>
                            !(
                              company.status === 'Disconnected' &&
                              company.id.startsWith('disconnected-')
                            ) && SyncOrder(true, false, company)
                          }
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            backgroundColor:
                              company.status === 'Disconnected' &&
                              company.id.startsWith('disconnected-')
                                ? '#e0e0e0'
                                : '#f5f5f5',
                            cursor:
                              company.status === 'Disconnected' &&
                              company.id.startsWith('disconnected-')
                                ? 'not-allowed'
                                : 'pointer',
                            transition: 'background-color 0.2s',
                            opacity:
                              company.status === 'Disconnected' &&
                              company.id.startsWith('disconnected-')
                                ? '0.5'
                                : '1',
                          }}
                        >
                          <img
                            src={ZO_SVGS.leftUp}
                            alt="Up Arrow"
                            style={{ height: '14px', width: '14px' }}
                          />
                        </span>
                      </ToolTip>
                    </div>
                    <div
                      className={`status_sec ${
                        company.status === 'Connected' &&
                        company.name === previousSyncCompany
                          ? 'connected'
                          : company.status === 'Connected' && companyInfo
                          ? 'active'
                          : company.status === 'Disconnected' &&
                            company.id.startsWith('disconnected-')
                          ? 'disconnected'
                          : company.status === 'Disconnected'
                          ? 'inactive'
                          : 'connected'
                      }`}
                    >
                      <span className="statusicon">.</span>
                      <span className="status-text">
                        {company.status === 'Connected' &&
                        company.name === previousSyncCompany
                          ? 'Connected'
                          : company.status === 'Connected' && companyInfo
                          ? 'Active in Tally'
                          : company.status === 'Disconnected' &&
                            company.id.startsWith('disconnected-')
                          ? 'Disconnected'
                          : company.status === 'Disconnected'
                          ? 'Inactive'
                          : 'Connected'}
                      </span>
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
