import React, { useEffect, useRef, useState } from 'react';
import './trialBalance.scss';
import { ZO_SVGS } from '../../assets/svg';
import { ZO_SYNC_PNGS } from '../../assets/png';
import {
  getSelectedErpType,
  getSettingsPreference,
  getUserData,
  getWorkspaceId,
  ListErpUploadsStatus,
  useAppSelector,
  useGetErpColumnMappingMutation,
  useLazyGetUploadBatchUploadQuery,
  useListErpUploadsMutation,
} from '@zonofi/sync-store';
import moment from 'moment';
import Popup from 'reactjs-popup';
import { useNavigate } from 'react-router-dom';
import Pagination from '../helper/pagination';
import { getStatusTag } from '../status-tag/status-tag';

interface TrialBalanceRecord {
  customerCode: string;
  customerName: string;
  fromDate: string;
  toDate: string;
  openingBalance: string;
  closingBalance: string;
  status: ListErpUploadsStatus | string;
  reason: string;
}

export const TrialBalance: React.FC = () => {
  const workspace = useAppSelector(getUserData);
  const sellerWorkspaceId = workspace.workspaceId;
  const [selectedId, setSelectedId] = useState<string>('');
  const [getUploadBatchDetails, getUploadBatchDetailsResponse] =
    useLazyGetUploadBatchUploadQuery();
  const [listErpHistoryAPI] = useListErpUploadsMutation();
  const [dropdownOptions, setDropdownOptions] = useState([]);
  const workspaceId = useAppSelector(getWorkspaceId);
  const erpSystemCode = useAppSelector(getSelectedErpType);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [erpColumnMapping] = useGetErpColumnMappingMutation();
  const [isTrialBalanceMapped, setIsTrialBalanceMapped] = useState(false);
  const [trialBalanceRecords, setTrialBalanceRecords] = useState<
    TrialBalanceRecord[]
  >(() => {
    const saved = sessionStorage.getItem('trialBalance');
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = useState<boolean>(false);
  const popupRef = useRef<any>(null);
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'failed' | 'successful'
  >('all');
  const [showFilter, setShowFilter] = useState(false);
  const [tempStatusFilter, setTempStatusFilter] = useState<
    'all' | 'failed' | 'successful'
  >('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const navigate = useNavigate();
  const config = useAppSelector(getSettingsPreference);

  const applyFilter = () => {
    setStatusFilter(tempStatusFilter);
    setShowFilter(false);
    if (popupRef.current) {
      popupRef.current.close();
    }
  };

  const clearFilter = () => {
    setTempStatusFilter('all');
    setStatusFilter('all');
    if (popupRef.current) {
      popupRef.current.close();
    }
  };

  const filteredTrialBalanceRecords = trialBalanceRecords.filter((record) => {
    if (statusFilter === 'all') return true;
    if (statusFilter === 'failed')
      return record.status === ListErpUploadsStatus.FAILED;
    if (statusFilter === 'successful')
      return record.status === ListErpUploadsStatus.SUCCESSFUL;
    return true;
  });

  useEffect(() => {
    const updateOnlineStatus = () => {
      setIsOnline(navigator.onLine);
    };

    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);

    return () => {
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
    };
  }, []);

  const fetchTrialBalanceDetails = async () => {
    setLoading(true);

    try {
      const params: any = {
        pageNo: currentPage,
        pageSize: 10,
        entity: 'TRIALBALANCE_MASTER',
        erpSystemCode,
        sellerWorkspaceId,
      };

      const response = await getUploadBatchDetails({ params });

      const records: TrialBalanceRecord[] =
        response?.data?.records?.map((item: any) => ({
          customerCode: item?.customerCode || '-',
          customerName: item?.customerName || '-',
          fromDate: item?.fromDate
            ? moment(item?.fromDate).format('DD/MM/YYYY')
            : '-',
          toDate: item?.toDate
            ? moment(item?.toDate).format('DD/MM/YYYY')
            : '-',
          openingBalance:
            item?.openingBalance?.toString?.() || item?.openingBalance || '-',
          closingBalance:
            item?.closingBalance?.toString?.() || item?.closingBalance || '-',
          status: item?.upload_status || '-',
          reason: item?.mdmerror?.message || '-',
        })) || [];

      setTrialBalanceRecords(records);
      setTotalPages(Math.ceil(response?.data?.totalRecords / 10));
    } catch (error) {
      console.error('Error fetching batch details:', error);
      setTrialBalanceRecords([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrialBalanceDetails();
  }, [currentPage]);

  useEffect(() => {
    const fetchDetails = () => {
      setLoading(true);

      const params: any = {
        pageNo: currentPage,
        pageSize: 10,
        entity: 'TRIALBALANCE_MASTER',
        erpSystemCode,
        sellerWorkspaceId,
      };

      getUploadBatchDetails({ params })
        .then((response: any) => {
          const records: TrialBalanceRecord[] =
            response?.data?.records?.map((item: any) => ({
              customerCode: item?.customerCode || '-',
              customerName: item?.customerName || '-',
              fromDate: item?.fromDate
                ? moment(item?.fromDate).format('DD/MM/YYYY')
                : '-',
              toDate: item?.toDate
                ? moment(item?.toDate).format('DD/MM/YYYY')
                : '-',
              openingBalance:
                item?.openingBalance?.toString?.() ||
                item?.openingBalance ||
                '-',
              closingBalance:
                item?.closingBalance?.toString?.() ||
                item?.closingBalance ||
                '-',
              status: item?.upload_status || '-',
              reason: item?.mdmerror?.message || '-',
            })) || [];
          setTrialBalanceRecords(records);
        })
        .catch((error) => {
          console.error('Error fetching batch details:', error);
          setTrialBalanceRecords([]);
        })
        .finally(() => {
          setLoading(false);
        });
    };

    fetchDetails();
  }, []);

  const listTrialBalanceCall = () => {
    listErpHistoryAPI({
      workspaceId,
      params: {
        pageNo: currentPage,
        pageSize: 100,
        ...(erpSystemCode && { erpSystemCode }),
      },
    })
      .unwrap()
      .then((response: any) => {
        const options =
          response?.records?.map((record: any) => ({
            id: record?.id,
            fileName: record?.fileName,
          })) || [];
        setDropdownOptions(options);
      })
      .catch((error) => {
        console.error('Error fetching dropdown options:', error);
        setDropdownOptions([]);
      })
      .finally(() => {});
  };

  const onDropdownClick = () => {
    listTrialBalanceCall();
  };

  const handleDropdownChange = async (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const selectedId = e.target.value;
    setSelectedId(selectedId);

    setLoading(true);
    try {
      const response: any = await getUploadBatchDetails({
        params: {
          pageNo: currentPage,
          pageSize: 10,
          ...(erpSystemCode && { erpSystemCode }),
          entity: 'TRIALBALANCE_MASTER',
          erpSyncBatchId: selectedId,
          sellerWorkspaceId,
        },
      });
      const records: TrialBalanceRecord[] =
        response?.data?.records?.map((item: any) => ({
          customerCode: item?.customerCode || '-',
          customerName: item?.customerName || '-',
          fromDate: item?.fromDate
            ? moment(item?.fromDate).format('DD/MM/YYYY')
            : '-',
          toDate: item?.toDate
            ? moment(item?.toDate).format('DD/MM/YYYY')
            : '-',
          openingBalance:
            item?.openingBalance?.toString?.() || item?.openingBalance || '-',
          closingBalance:
            item?.closingBalance?.toString?.() || item?.closingBalance || '-',
          status: item?.upload_status || '-',
          reason: item?.mdmerror?.message || '-',
        })) || [];
      setTrialBalanceRecords(records);
      setTotalPages(Math.ceil(response?.data?.totalRecords / 10));
    } catch (error) {
      console.error('Error fetching batch details:', error);
      setTrialBalanceRecords([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    listTrialBalanceCall();
  }, []);

  useEffect(() => {
    if (erpSystemCode !== 'CUSTOM') {
      setIsTrialBalanceMapped(true);
    } else {
      const handleCheckCustomerMapping = async () => {
        try {
          const response = await erpColumnMapping({
            params: {
              master: 'TRIALBALANCE_MASTER',
              workspaceId,
            },
          }).unwrap();

          setIsTrialBalanceMapped(response?.isMapped === true);
        } catch (error) {
          console.error('Error fetching TRIALBALANCE_MASTER mapping:', error);
        }
      };

      handleCheckCustomerMapping();
    }
  }, [workspaceId, erpSystemCode]);

  const handleNavigation = () => {
    navigate('/home?screen=settings');
  };

  return !isTrialBalanceMapped ? (
    <div className="top_notMapped">
      <h2>Trial Balance</h2>
      <div className="trialBalanceNotMapped">
        <div className="icon_notMapped">
          <img src={ZO_SYNC_PNGS.trialBalance} />
        </div>
        <div className="notMapped_text">
          <h2>Trial Balance Setup Pending</h2>
          <h3>
            It seems you haven’t provided column mapping for Trial Balance.
          </h3>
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
        <div className="invoices_top_sec">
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
        <div className="invoices_top_sec">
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

      <div className="ledger_list_sec">
        <div className="heading">
          <div className="left">
            <p>
              {filteredTrialBalanceRecords.length} Trial Balance Records Found
            </p>
          </div>
          <div className="ledger-head-right-section">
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
                onChange={handleDropdownChange}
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

        <div className="ledger_list">
          <table>
            <thead>
              <tr>
                <th style={{ paddingLeft: '20px' }}>S.No</th>
                <th>Customer Code</th>
                <th>Customer Name</th>
                <th>From Date</th>
                <th>To Date</th>
                <th>Opening Balance</th>
                <th>Closing Balance</th>
                <th>Task Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={9}>
                    <div className="page-loading-container">
                      <div className="loading-spinner"></div>
                    </div>
                  </td>
                </tr>
              ) : filteredTrialBalanceRecords.length > 0 ? (
                filteredTrialBalanceRecords.map((record, index) => {
                  let sNo =
                    getUploadBatchDetailsResponse?.data?.startRecord + index;
                  return (
                    <tr key={`${record.customerCode}-${index}`}>
                      <td style={{ paddingLeft: '20px' }}>{index + 1}</td>
                      <td>{record.customerCode}</td>
                      <td style={{ fontWeight: 600 }}>{record.customerName}</td>
                      <td>{record.fromDate}</td>
                      <td>{record.toDate}</td>
                      <td>{record.openingBalance}</td>
                      <td>{record.closingBalance}</td>
                      <td>{getStatusTag(record.status as any)}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td className="noledger_found" colSpan={9}>
                    <span className="icon">
                      <img
                        width={30}
                        src={ZO_SVGS.TrialBalanceDark}
                        alt="No Records"
                      />
                    </span>
                    <p>No Trial Balance Records Found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
