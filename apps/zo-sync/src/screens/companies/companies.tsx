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
  useLazyGetWorkspaceQuery,
  dispatch,
  updatePreferences,
} from '@zonofi/sync-store';
import { toast } from 'react-toastify';
import { ToastPosition } from './enums';
import { getToastPosition } from './utils';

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

  const [companyBatchCounts, setCompanyBatchCounts] = useState<
    Record<string, { uploadedBatches: number; totalBatches: number }>
  >({});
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
    Record<string, { spaceName: string; workSpaceId: string; code: string }>
  >({});
  const [pendingWorkspaceSelection, setPendingWorkspaceSelection] = useState<
    Record<string, string>
  >({});
  const [spaceName, setSpaceName] = useState<string>('Workspace');
  const workspaceId = useAppSelector(getWorkspaceId);
  const [
    fetchWorkspaces,
    { data: workspacesData, isFetching: isFetchingWorkspaces },
  ] = useLazyGetWorkspaceQuery();
  const workspaceOptions = useMemo(
    () => workspacesData ?? [],
    [workspacesData]
  );
  const [showDeletedCompaniesDrawer, setShowDeletedCompaniesDrawer] =
    useState(false);
  const [removedCompanies, setRemovedCompanies] = useState<
    Array<{ guid: string; name: string }>
  >([]);

  const loadSelectedCompanies = useCallback(async () => {
    try {
      // @ts-ignore
      const preferences = await window.electron?.getPreferences();
      const companies = Array.isArray(preferences?.settings?.companies)
        ? preferences.settings.companies
        : [];

      const normalizedSelection: Record<
        string,
        { spaceName: string; workSpaceId: string; code: string }
      > = {};
      const selectedFlags: Record<string, boolean> = {};

      companies.forEach((company) => {
        if (company?.isSelected && company?.name) {
          normalizedSelection[company.name] = {
            spaceName: company.spaceName || '',
            workSpaceId: company.workSpaceId || '',
            code: company.companyCode || '',
          };
          selectedFlags[company.name] = true;
        }
      });

      setCompanyDropdownSelection(normalizedSelection);
      setPendingWorkspaceSelection((prev) => {
        const next = { ...prev };
        Object.keys(normalizedSelection).forEach((companyName) => {
          if (!next[companyName]) {
            next[companyName] =
              normalizedSelection[companyName]?.spaceName || '';
          }
        });
        return next;
      });
      setSelectedCompanies(selectedFlags);
    } catch (error) {
      console.error('Error loading selected companies:', error);
    }
  }, [workspaceOptions]);

  const handleSaveWorkspaceMapping = async (
    companyKey: string,
    selectedSpaceName: string
  ) => {
    const selectedWorkspace = workspaceOptions.find(
      (w) => w.spaceName === selectedSpaceName
    );
    if (!selectedWorkspace) {
      return;
    }
    setCompanyDropdownSelection((prev) => {
      const next = {
        ...prev,
        [companyKey]: {
          spaceName: selectedWorkspace.spaceName || '',
          workSpaceId: selectedWorkspace.id || '',
          code: selectedWorkspace.code || '',
        },
      };
      persistSelections(next);
      return next;
    });
  };

  useEffect(() => {
    loadSelectedCompanies();
  }, [loadSelectedCompanies]);

  useEffect(() => {
    loadSelectedCompanies();
  }, [companiesList.length, loadSelectedCompanies]);

  useEffect(() => {
    const loadSpaceName = async () => {
      try {
        // @ts-ignore
        const preferences = await window.electron?.getPreferences();
        const storedSpaceName = preferences?.userData?.spaceName;
        if (storedSpaceName) {
          setSpaceName(storedSpaceName);
        }
      } catch (error) {
        console.error('Error loading spaceName:', error);
      }
    };
    loadSpaceName();
  }, []);

  useEffect(() => {
    const load = async () => {
      // @ts-ignore
      const pref = await window.electron?.getPreferences();
      const prefWorkspaceId = pref?.userData?.workspaceId;

      if (prefWorkspaceId || workspaceId) {
        fetchWorkspaces();
      }
    };

    load();
  }, [workspaceId, fetchWorkspaces]);

  useEffect(() => {
    const companySpaceNames = async () => {
      const firstSpaceName = workspaceOptions?.[0]?.spaceName;
      if (!firstSpaceName) return;
      // @ts-ignore
      const preferences = await window.electron?.getPreferences();
      if (preferences?.userData?.spaceName) return;
      const companies = Array.isArray(preferences?.settings?.companies)
        ? preferences.settings.companies
        : [];
      if (!companies.length) return;

      const hasCompanyAlterIds = (company: any): boolean => {
        const mapping = company?.alterIds?.mapping;
        return !!mapping && Object.keys(mapping).length > 0;
      };

      let changed = false;
      const updatedCompanies = companies.map((company) => {
        if (company?.spaceName) return company;
        if (!hasCompanyAlterIds(company)) return company;
        changed = true;
        return { ...company, spaceName: firstSpaceName };
      });

      if (changed) {
        // @ts-ignore
        await window.electron?.setPreferences({
          ...preferences,
          settings: {
            ...preferences?.settings,
            companies: updatedCompanies,
          },
        });
        await fetchCompaniesData();
        await loadSelectedCompanies();
      }
    };

    companySpaceNames().catch((error) =>
      console.error('Error hydrating company spaceName:', error)
    );
  }, [workspaceOptions?.[0]?.spaceName]);

  const persistSelections = async (
    nextSelection: Record<
      string,
      { spaceName: string; workSpaceId: string; code: string }
    >
  ) => {
    try {
      // @ts-ignore
      const preferences = await window.electron?.getPreferences();
      const existingCompanies = Array.isArray(preferences?.settings?.companies)
        ? preferences.settings.companies
        : [];
      const updatedCompanies = existingCompanies.map((company) => {
        const mapped = nextSelection?.[company?.name];
        if (mapped) {
          return {
            ...company,
            isSelected: true,
            isRemoved: false,
            companyCode: mapped.code,
            workSpaceId: mapped.workSpaceId,
            spaceName: mapped.spaceName,
          };
        }
        return {
          ...company,
          isSelected: false,
          companyCode: undefined,
          workSpaceId: undefined,
          spaceName: undefined,
        };
      });
      // @ts-ignore
      await window.electron?.setPreferences({
        ...preferences,
        settings: {
          ...preferences?.settings,
          companies: updatedCompanies,
        },
      });
    } catch (error) {
      console.error('Error saving selected companies:', error);
    }
  };

  const loadRemovedCompanies = useCallback(async () => {
    try {
      // @ts-ignore
      const preferences = await window.electron?.getPreferences();
      const companies = Array.isArray(preferences?.settings?.companies)
        ? preferences.settings.companies
        : [];
      const removed = companies
        .filter((company: any) => company?.isRemoved)
        .map((company: any) => ({
          guid: company.guid,
          name: company.name,
        }))
        .filter((company: any) => company?.guid && company?.name);
      setRemovedCompanies(removed);
    } catch (error) {
      console.error('Error loading removed companies:', error);
    }
  }, []);

  const handleOpenDeletedCompaniesDrawer = useCallback(async () => {
    await loadRemovedCompanies();
    setShowDeletedCompaniesDrawer(true);
  }, [loadRemovedCompanies]);

  const handleRestoreCompany = useCallback(
    async (companyGuid: string, companyName: string) => {
      try {
        // @ts-ignore
        const pref = await window.electron?.getPreferences();
        const companies = Array.isArray(pref?.settings?.companies)
          ? pref.settings.companies
          : [];
        const updatedCompanies = companies.map((company: any) =>
          company?.guid === companyGuid && company?.name === companyName
            ? { ...company, isRemoved: false }
            : company
        );

        // Update preferences
        // @ts-ignore
        await window.electron?.setPreferences({
          ...pref,
          settings: {
            ...pref?.settings,
            companies: updatedCompanies,
          },
        });

        dispatch(
          updatePreferences({
            ...pref?.settings,
            companies: updatedCompanies,
          })
        );

        // Update local state
        setRemovedCompanies((prev) =>
          prev.filter(
            (company) =>
              !(company.guid === companyGuid && company.name === companyName)
          )
        );

        // Refresh companies list
        await fetchCompaniesData();
      } catch (error) {
        console.error('Error restoring company:', error);
      }
    },
    [fetchCompaniesData]
  );

  useEffect(() => {
    const updateBatchCounts = async () => {
      try {
        // @ts-ignore
        const preferences = await window.electron?.getPreferences();
        if (preferences?.settings?.companies) {
          const companies = Array.isArray(preferences.settings.companies)
            ? preferences.settings.companies
            : [];

          // Create a map of batch counts per company
          const batchCountsMap: Record<
            string,
            { uploadedBatches: number; totalBatches: number }
          > = {};

          companies.forEach((company: any) => {
            if (company?.name && company?.guid) {
              const companyKey = `${company.name}-${company.guid}`;
              batchCountsMap[companyKey] = {
                uploadedBatches: Number(company.uploadedBatches) || 0,
                totalBatches: Number(company.totalBatches) || 0,
              };
            }
          });

          setCompanyBatchCounts(batchCountsMap);
        }
      } catch (error) {
        console.error('Error fetching preferences:', error);
      }
    };
    updateBatchCounts();
    const interval = setInterval(updateBatchCounts, 500);

    return () => clearInterval(interval);
  }, []);

  const validateCompanySelections = useCallback((): boolean => {
    const getCompanyName = (key: string) =>
      companiesList.find((c, i) => {
        const id = c.guid ?? `${c.id ?? 'company'}-${i}`;
        return (c.name || id) === key;
      })?.name || key;

    const checkedKeys = Object.entries(selectedCompanies)
      .filter(([, checked]) => checked)
      .map(([key]) => key);

    const toastOptions = {
      position: getToastPosition(ToastPosition.TOP_RIGHT),
    };

    // Check if no company is selected
    if (checkedKeys.length === 0) {
      toast.warning('Please select at least one company to sync', toastOptions);
      return false;
    }

    // Check for unchecked companies
    const unchecked = checkedKeys
      .filter((key) => !companyDropdownSelection[key]?.spaceName)
      .map(getCompanyName);

    // Check if no company is mapped at all
    if (unchecked.length === checkedKeys.length) {
      toast.warning('Please map at least one company to sync', toastOptions);
      return false;
    }

    if (unchecked.length) {
      toast.warning(
        `Please select the company for ${unchecked.join(', ')}`,
        toastOptions
      );
      return false;
    }

    // Check for duplicate workspace selections
    const workspaceMap = checkedKeys.reduce((map, key) => {
      const spaceName = companyDropdownSelection[key]?.spaceName;
      if (spaceName) {
        if (!map.has(spaceName)) map.set(spaceName, []);
        map.get(spaceName)!.push(key);
      }
      return map;
    }, new Map<string, string[]>());

    const duplicateGroups = Array.from(workspaceMap.values()).filter(
      (keys) => keys.length > 1
    );
    if (duplicateGroups.length > 0) {
      const duplicateNames = duplicateGroups
        .flat()
        .map(getCompanyName)
        .join(', ');
      const selectedCompanyName = duplicateGroups[0]
        .map((key) => companyDropdownSelection[key]?.spaceName)
        .find(Boolean);
      toast.warning(
        `The same company "${selectedCompanyName}" is selected for multiple tally companies: ${duplicateNames}`,
        toastOptions
      );
      return false;
    }

    return true;
  }, [selectedCompanies, companyDropdownSelection, companiesList]);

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
          <div className="head_right">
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
              <span className="Refreshpipeline">|</span>
              <li className="refresh">
                <ToolTip title="Click to get available company">
                  <span className="refresh-content" onClick={onRefresh}>
                    <img
                      src={ZO_SVGS.refreshIcon}
                      alt="Refresh"
                      className="refresh-icon"
                    />
                    <span className="refresh-text">
                      {Refreshing ? 'Refreshing...' : 'Refresh'}
                    </span>
                  </span>
                </ToolTip>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="head_left">
        <div className="head_left_content">
          <h3>Companies</h3>
          <p>
            The following companies are fetched from Tally. Select one or more
            companies to sync and keep them updated
          </p>
        </div>
        <div className="head_left_actions">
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
                  onClick={() => {
                    if (validateCompanySelections()) {
                      SyncData(true, false, null, true);
                    }
                  }}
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
                  onClick={() => {
                    if (validateCompanySelections()) {
                      SyncOrder(true, false, null, true);
                    }
                  }}
                  disabled={Syncing || orderLoading}
                >
                  {orderLoading ? 'Exporting...' : 'Export Orders'}
                </button>
              </ToolTip>
            </li>
          </ul>
          <span className="pipeline">|</span>
          <img
            src={ZO_SVGS.deletedSettings}
            alt="Deleted Settings"
            className="deleted-settings-icon"
            onClick={handleOpenDeletedCompaniesDrawer}
          />
        </div>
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
                        <div className="title-with-status">
                          <h2
                            className={
                              (company as any).isCurrent
                                ? 'last-synced-company'
                                : ''
                            }
                            title={
                              typeof company?.name === 'string'
                                ? company?.name
                                : ''
                            }
                          >
                            {typeof company?.name === 'string'
                              ? company?.name
                              : ''}
                          </h2>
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
                            <span className="status-text">
                              {company.status === 'Connected'
                                ? 'Connected'
                                : company.status === 'Active'
                                  ? 'Active'
                                  : company.status === 'Inactive'
                                    ? 'Inactive'
                                    : 'Disconnected'}
                            </span>
                          </div>
                        </div>
                        {(company as any).isCurrent && (
                          <div className="sync-warning">
                            <h3 className="infoCompany">
                              {Syncing ? 'Syncing...' : 'Last Synced.'}
                            </h3>
                          </div>
                        )}
                      </div>

                      {selectedCompanies[companyKey] && (
                        <div className="company-dropdown">
                          <label htmlFor={`${checkboxId}-dropdown`}>
                            Zotok Workspace:
                          </label>
                          {companyDropdownSelection[companyKey]?.spaceName ? (
                            <ToolTip
                              title={
                                companyDropdownSelection[companyKey]
                                  ?.spaceName || ''
                              }
                            >
                              <div className="company-mapped-workspace">
                                {
                                  companyDropdownSelection[companyKey]
                                    ?.spaceName
                                }
                              </div>
                            </ToolTip>
                          ) : (
                            <div className="company-dropdown-actions">
                              <select
                                id={`${checkboxId}-dropdown`}
                                value={
                                  pendingWorkspaceSelection[companyKey] || ''
                                }
                                onChange={(e) =>
                                  setPendingWorkspaceSelection((prev) => ({
                                    ...prev,
                                    [companyKey]: e.target.value,
                                  }))
                                }
                              >
                                <option
                                  value=""
                                  disabled
                                  style={{ fontWeight: 600 }}
                                >
                                  Select
                                </option>
                                {isFetchingWorkspaces && (
                                  <option value="" disabled>
                                    Loading {spaceName}s...
                                  </option>
                                )}
                                {!isFetchingWorkspaces &&
                                  workspaceOptions
                                    .filter((workspace) => {
                                      // Filter out workspaces that are already selected for other companies
                                      const workspaceSpaceName =
                                        workspace.spaceName || '';
                                      const isSelectedForOtherCompany =
                                        Object.entries(
                                          companyDropdownSelection
                                        ).some(
                                          ([key, selection]) =>
                                            key !== companyKey &&
                                            selection.spaceName ===
                                              workspaceSpaceName
                                        );
                                      return !isSelectedForOtherCompany;
                                    })
                                    .map((workspace) => (
                                      <option
                                        key={workspace.id}
                                        value={workspace.spaceName || ''}
                                      >
                                        {workspace.spaceName ||
                                          `Unnamed ${spaceName}`}
                                      </option>
                                    ))}
                                {!isFetchingWorkspaces &&
                                  workspaceOptions.filter((workspace) => {
                                    const workspaceSpaceName =
                                      workspace.spaceName || '';
                                    const isSelectedForOtherCompany =
                                      Object.entries(
                                        companyDropdownSelection
                                      ).some(
                                        ([key, selection]) =>
                                          key !== companyKey &&
                                          selection.spaceName ===
                                            workspaceSpaceName
                                      );
                                    return !isSelectedForOtherCompany;
                                  }).length === 0 && (
                                    <option value="" disabled>
                                      No {spaceName}s available
                                    </option>
                                  )}
                              </select>
                              <button
                                type="button"
                                className="save-company-mapping-btn"
                                disabled={
                                  !pendingWorkspaceSelection[companyKey]
                                }
                                onClick={() =>
                                  handleSaveWorkspaceMapping(
                                    companyKey,
                                    pendingWorkspaceSelection[companyKey]
                                  )
                                }
                              >
                                Save
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                      <span className="pipeline">|</span>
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
                        <img src={ZO_SVGS.close} alt="Close" />
                      </button>
                    </div>

                    {(() => {
                      const companyKey = `${company.name}-${company.guid}`;
                      const batchCounts = companyBatchCounts[companyKey] || {
                        uploadedBatches: 0,
                        totalBatches: 0,
                      };
                      const { uploadedBatches, totalBatches } = batchCounts;
                      const isSyncing =
                        isActive &&
                        uploadedBatches < totalBatches &&
                        totalBatches > 0;

                      return isSyncing ? (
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
                      ) : null;
                    })()}

                    {/* <div className="status-arrows">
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
                    </div> */}
                    {/* <div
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
                    </div> */}
                    {/* <button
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
                    </button> */}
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

      {showDeletedCompaniesDrawer && (
        <>
          <div
            className="deleted-companies-overlay"
            onClick={() => setShowDeletedCompaniesDrawer(false)}
          />
          <div className="deleted-companies-drawer">
            <div className="deleted-companies-header">
              <h3>Deleted Companies</h3>
              <button
                className="close-drawer-btn"
                onClick={() => setShowDeletedCompaniesDrawer(false)}
                aria-label="Close drawer"
              >
                <img src={ZO_SVGS.close} alt="Close" />
              </button>
            </div>
            <div className="deleted-companies-content">
              {removedCompanies.length > 0 ? (
                <ul className="deleted-companies-list">
                  {removedCompanies.map((company) => (
                    <li
                      key={`${company.name}-${company.guid}`}
                      className="deleted-company-item"
                    >
                      <div className="deleted-company-avatar">
                        <span>
                          {company.name?.charAt(0)?.toUpperCase() || ''}
                        </span>
                      </div>
                      <div className="deleted-company-name">{company.name}</div>
                      <button
                        className="restore-company-btn"
                        onClick={() =>
                          handleRestoreCompany(company.guid, company.name)
                        }
                      >
                        <span className="restore-icon">+</span>
                        <span>Add</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="no-deleted-companies">No deleted companies</div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
