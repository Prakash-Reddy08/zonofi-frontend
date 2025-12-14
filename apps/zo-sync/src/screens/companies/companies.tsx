import React, { useCallback, useEffect, useMemo, useState } from 'react';
import './companies.scss';
import { ZO_SVGS } from '../../assets/svg';
import { useCompanies } from './useCompanies';
import { WarningModal } from '@zonofi/sync-components';
import { useSyncData } from './sync-data-tally';
import { LinearProgressWithLabel } from '../helper/statusBar';
import { ToolTip } from '../helper/toolTip';
import {
  getWorkspaceId,
  useAppSelector,
  useGetAllLocationsQuery,
} from '@zonofi/sync-store';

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
    onRefresh,
    closeCompany,
  } = useCompanies();

  const {
    SyncData,
    SyncOrder,
    Syncing,
    showSyncConfirmation,
    setShowSyncConfirmation,
    // confirmCompany,
    checkCompanyGUID,
    checkCompanyName,
    orderLoading,
    handleCancelSync,
    showCompanyGuidDialog,
    companyNameFromPref,
    handleCompanyGuidDialogConfirm,
    handleCompanyGuidDialogCancel,
  } = useSyncData();

  const [uploadedBatches, setUploadedBatches] = useState(0);
  const [totalBatches, setTotalBatches] = useState(0);
  const [companyName, setCompanyName] = useState<string>('');
  const [companyNamePrev, setcompanyNamePrev] = useState<string>('');
  const [companyGuid, setCompanyGuid] = useState<string>('');
  const [companyGuidPrev, setCompanyGuidPrev] = useState<string>('');
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [showCloseConfirmation, setShowCloseConfirmation] = useState(false);
  const [companyToClose, setCompanyToClose] = useState<{
    guid: string;
    name: string;
  } | null>(null);
  const [selectedCompanies, setSelectedCompanies] = useState<
    Record<string, boolean>
  >({});
  const [companyDropdownSelection, setCompanyDropdownSelection] = useState<
    Record<string, { cfa: string; cfaCode: string }>
  >({});
  const workspaceId = useAppSelector(getWorkspaceId);
  const { data: cfaData, isFetching: isFetchingCfas } = useGetAllLocationsQuery(
    {
      workspaceId,
      isNoCache: true,
    },
    { skip: !workspaceId }
  );
  const cfaOptions = useMemo(() => cfaData?.cfas ?? [], [cfaData]);
  const fulfillmentLocationCodes = useMemo(
    () => cfaData?.cfas?.map((cfa) => cfa.fulfillmentLocationCode) ?? [],
    [cfaData]
  );

  const loadSelectedCompanies = useCallback(async () => {
    try {
      // @ts-ignore
      const preferences = await window.electron?.getPreferences();
      const stored =
        (preferences?.settings?.selectedCompanies as
          | Record<string, string>
          | Record<string, { cfa: string; cfaCode: string }>) || {};

      // Handle backward compatibility: convert old format (string) to new format (object)
      const normalizedSelection: Record<
        string,
        { cfa: string; cfaCode: string }
      > = {};
      Object.keys(stored).forEach((companyName) => {
        const value = stored[companyName];
        if (typeof value === 'string') {
          // Old format: just the CFA supplier name
          // Find the CFA to get the fulfillmentLocationCode
          const cfa = cfaOptions.find((c) => c.supplierName === value);
          normalizedSelection[companyName] = {
            cfa: value,
            cfaCode: cfa?.fulfillmentLocationCode || '',
          };
        } else {
          // New format: object with cfa and cfaCode
          normalizedSelection[companyName] = value;
        }
      });

      setCompanyDropdownSelection(normalizedSelection);
      setSelectedCompanies(
        Object.keys(normalizedSelection).reduce<Record<string, boolean>>(
          (acc, key) => {
            acc[key] = true;
            return acc;
          },
          {}
        )
      );
    } catch (error) {
      console.error('Error loading selected companies:', error);
    }
  }, [cfaOptions]);

  useEffect(() => {
    loadSelectedCompanies();
  }, [loadSelectedCompanies]);

  useEffect(() => {
    loadSelectedCompanies();
  }, [companiesList.length, loadSelectedCompanies]);

  const persistSelections = async (
    nextSelection: Record<string, { cfa: string; cfaCode: string }>
  ) => {
    try {
      // @ts-ignore
      const preferences = await window.electron?.getPreferences();
      // @ts-ignore
      await window.electron?.setPreferences({
        ...preferences,
        settings: {
          ...preferences?.settings,
          selectedCompanies: nextSelection,
        },
      });
    } catch (error) {
      console.error('Error saving selected companies:', error);
    }
  };

  useEffect(() => {
    const updateBatchCounts = async () => {
      try {
        // @ts-ignore
        const preferences = await window.electron?.getPreferences();
        if (preferences?.settings) {
          setUploadedBatches(Number(preferences.settings.uploadedBatches) || 0);
          setTotalBatches(Number(preferences.settings.totalBatches) || 0);
          setCompanyName(preferences.settings.companyName || '');
          setcompanyNamePrev(preferences.settings.companyNamePrev || '');
          setCompanyGuid(preferences.settings.companyGuid || '');
          setCompanyGuidPrev(preferences.settings.companyGuidPrev || '');
        }
      } catch (error) {
        console.error('Error fetching preferences:', error);
      }
    };
    updateBatchCounts();
    const interval = setInterval(updateBatchCounts, 500);

    return () => clearInterval(interval);
  }, []);
  console.log('companies list', companiesList);

  return (
    <div className="companies">
      {/* {showSyncConfirmation.open && ( 
        <WarningModal
          message={`You're switching from ${companyNamePrev} to ${companyName}. Would you like to continue with the sync?`}
          onConfirm={() =>
            confirmCompany(checkCompanyGUID, checkCompanyName, selectedCompany)
          }
          onCancel={handleCancelSync}
          hideWarning={false}
        />
      )} */}
      {showCompanyGuidDialog && (
        <WarningModal
          message={`Do you wish to proceed with syncing the active company ${companyNameFromPref} from Tally?`}
          onConfirm={handleCompanyGuidDialogConfirm}
          onCancel={handleCompanyGuidDialogCancel}
          hideWarning={true}
        />
      )}
      {showCloseConfirmation && companyToClose && (
        <WarningModal
          message={`Once ${companyToClose.name} is removed, it will never be shown again. Do you want to continue?`}
          onConfirm={() => {
            closeCompany(companyToClose.guid, companyToClose.name);
            setShowCloseConfirmation(false);
            setCompanyToClose(null);
          }}
          onCancel={() => {
            setShowCloseConfirmation(false);
            setCompanyToClose(null);
          }}
          hideWarning={false}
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
                    onClick={() => SyncData(true, false, null, true)}
                    disabled={Syncing || orderLoading}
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
                    onClick={() => SyncOrder(true, false, null, true)}
                    disabled={Syncing || orderLoading}
                  >
                    {orderLoading ? 'Exporting...' : 'Export Orders'}
                  </button>
                </ToolTip>
              </li>

              <span className="Refreshpipeline">|</span>
              <li className="refresh">
                <ToolTip title="Click to get available company">
                  <button onClick={onRefresh}>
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
              .map((company, index) => {
                const isActive = company.status === 'Connected';
                const isMatch = company.guid === previousGuid;
                const companyId =
                  company.guid ?? `${company.id ?? 'company'}-${index}`;
                const companyKey = company.name || companyId;
                const checkboxId = `company-checkbox-${companyId}`;

                return (
                  <li
                    key={`${company.id}-${company.name}-${company.status}-${index}`}
                    className={`company-item ${
                      isActive ? 'connected' : 'disconnected'
                    }`}
                  >
                    <div className="item_left_sec">
                      <div className="company-checkbox">
                        <input
                          id={checkboxId}
                          type="checkbox"
                          checked={!!selectedCompanies[companyKey]}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setSelectedCompanies((prev) => ({
                              ...prev,
                              [companyKey]: checked,
                            }));
                            if (!checked) {
                              setCompanyDropdownSelection((prev) => {
                                const next = { ...prev };
                                delete next[companyKey];
                                persistSelections(next);
                                return next;
                              });
                            }
                          }}
                          aria-label={`Select ${company.name ?? 'company'}`}
                        />
                      </div>
                      <div className="name">
                        <span>
                          {typeof company.name === 'string' &&
                          company?.name?.length > 0
                            ? company?.name?.charAt(0)?.toUpperCase()
                            : ''}
                        </span>
                      </div>
                      <div className="title">
                        <h2
                          className={
                            company.name === companyNamePrev
                              ? 'last-synced-company'
                              : ''
                          }
                        >
                          {typeof company?.name === 'string'
                            ? company?.name
                            : ''}
                        </h2>
                        {company.name === companyNamePrev && (
                          <div className="sync-warning">
                            <h3 className="infoCompany">
                              {Syncing && company.name === companyName
                                ? 'Syncing...'
                                : 'Last Synced.'}
                            </h3>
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
                      {selectedCompanies[companyKey] && (
                        <div className="company-dropdown">
                          <label
                            htmlFor={`${checkboxId}-dropdown`}
                            className="sr-only"
                          >
                            CFA
                          </label>
                          <select
                            id={`${checkboxId}-dropdown`}
                            value={
                              companyDropdownSelection[companyKey]?.cfa || ''
                            }
                            onChange={(e) => {
                              const selectedSupplierName = e.target.value;
                              const selectedCfa = cfaOptions.find(
                                (c) => c.supplierName === selectedSupplierName
                              );
                              if (selectedCfa) {
                                setCompanyDropdownSelection((prev) => {
                                  const next = {
                                    ...prev,
                                    [companyKey]: {
                                      cfa: selectedCfa.supplierName || '',
                                      cfaCode:
                                        selectedCfa.fulfillmentLocationCode ||
                                        '',
                                    },
                                  };
                                  persistSelections(next);
                                  return next;
                                });
                              }
                            }}
                          >
                            <option
                              value=""
                              disabled
                              style={{ fontWeight: 600 }}
                            >
                              Select a CFA
                            </option>
                            {isFetchingCfas && (
                              <option value="" disabled>
                                Loading CFAs...
                              </option>
                            )}
                            {!isFetchingCfas &&
                              cfaOptions.map((cfa) => (
                                <option
                                  key={cfa.id}
                                  value={cfa.supplierName || ''}
                                >
                                  {cfa.supplierName || 'Unnamed CFA'}
                                </option>
                              ))}
                            {!isFetchingCfas && cfaOptions.length === 0 && (
                              <option value="" disabled>
                                No CFAs available
                              </option>
                            )}
                          </select>
                        </div>
                      )}
                    </div>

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
                          company.status === 'Disconnected'
                            ? 'Company is disconnected'
                            : Syncing || orderLoading
                              ? 'Sync operation in progress, please wait...'
                              : 'Click to import Ledgers, StockItems, PriceLists, Vouchers'
                        }
                      >
                        <span
                          className="arrow down"
                          onClick={() => {
                            if (
                              company.status !== 'Disconnected' &&
                              !Syncing &&
                              !orderLoading
                            ) {
                              setSelectedCompany(company);
                              SyncData(true, false, company);
                            }
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            backgroundColor:
                              company.status === 'Disconnected' ||
                              Syncing ||
                              orderLoading
                                ? '#e0e0e0'
                                : '#f5f5f5',
                            cursor:
                              company.status === 'Disconnected' ||
                              Syncing ||
                              orderLoading
                                ? 'not-allowed'
                                : 'pointer',
                            transition: 'background-color 0.2s',
                            opacity:
                              company.status === 'Disconnected' ||
                              Syncing ||
                              orderLoading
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
                          company.status === 'Disconnected'
                            ? 'Company is disconnected'
                            : Syncing || orderLoading
                              ? 'Sync operation in progress, please wait...'
                              : 'Click to Export Sales Orders'
                        }
                      >
                        <span
                          className="arrow up"
                          onClick={() => {
                            if (
                              company.status !== 'Disconnected' &&
                              !Syncing &&
                              !orderLoading
                            ) {
                              setSelectedCompany(company);
                              SyncOrder(true, false, company);
                            }
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            backgroundColor:
                              company.status === 'Disconnected' ||
                              Syncing ||
                              orderLoading
                                ? '#e0e0e0'
                                : '#f5f5f5',
                            cursor:
                              company.status === 'Disconnected' ||
                              Syncing ||
                              orderLoading
                                ? 'not-allowed'
                                : 'pointer',
                            transition: 'background-color 0.2s',
                            opacity:
                              company.status === 'Disconnected' ||
                              Syncing ||
                              orderLoading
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
                        company.status === 'Connected'
                          ? 'connected'
                          : company.status === 'Active'
                            ? 'active'
                            : company.status === 'Inactive'
                              ? 'inactive'
                              : 'disconnected'
                      }`}
                    >
                      <span className="statusicon">.</span>
                      <span className="status-text">
                        {company.status === 'Connected'
                          ? 'Connected'
                          : company.status === 'Active'
                            ? 'Active in Tally'
                            : company.status === 'Inactive'
                              ? 'Inactive'
                              : 'Disconnected'}
                      </span>
                    </div>
                    <button
                      className="close-company-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCompanyToClose({
                          guid: company.guid,
                          name: company.name,
                        });
                        setShowCloseConfirmation(true);
                      }}
                      title="Close company"
                      aria-label="Close company"
                    >
                      ×
                    </button>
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
