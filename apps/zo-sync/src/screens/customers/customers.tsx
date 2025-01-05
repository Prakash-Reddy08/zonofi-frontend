import React, { useEffect, useState } from 'react';
import './customers.scss';
import { ZO_SVGS } from '../../assets/svg';
import { ZO_SYNC_PNGS } from '../../assets/png';
import {
  getSelectedErpType,
  getUserData,
  getWorkspaceId,
  ListErpUploadsStatus,
  useAppSelector,
  useLazyGetUploadBatchUploadQuery,
  useListErpUploadsMutation,
} from '@zonofi/sync-store';

interface Customer {
  customerId: string;
  name: string;
  status: ListErpUploadsStatus;
  firmName: string;
  gstNumber: string;
  mobileNumber: string;
  customerCode: string;
}

export const Customers: React.FC = () => {
  const [syncFrequency, setSyncFrequency] = useState<string>('Todays Sync');
  const workspace = useAppSelector(getUserData);
  const sellerWorkspaceId = workspace.workspaceId;
  const [selectedId, setSelectedId] = useState<string>('');
  const [getUploadBatchDetails] = useLazyGetUploadBatchUploadQuery();
  const [listErpHistoryAPI] = useListErpUploadsMutation();
  const [dropdownOptions, setDropdownOptions] = useState([]);
  const workspaceId = useAppSelector(getWorkspaceId);
  const erpSystemCode = useAppSelector(getSelectedErpType);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [loading, setLoading] = useState<boolean>(false);
  const [customerRecords, setCustomerRecords] = useState<Customer[]>(() => {
    const savedProducts = sessionStorage.getItem('customers');
    return savedProducts ? JSON.parse(savedProducts) : [];
  });

  const [statusFilter, setStatusFilter] = useState<
    'all' | 'failed' | 'successful'
  >('all');
  const [showFilter, setShowFilter] = useState(false);
  const [tempStatusFilter, setTempStatusFilter] = useState<
    'all' | 'failed' | 'successful'
  >('all');

  const applyFilter = () => {
    setStatusFilter(tempStatusFilter);
    setShowFilter(false);
  };

  const filteredProductRecords = customerRecords.filter((ledger) => {
    if (statusFilter === 'all') return true;
    if (statusFilter === 'failed')
      return ledger.status === ListErpUploadsStatus.FAILED;
    if (statusFilter === 'successful')
      return ledger.status === ListErpUploadsStatus.SUCCESSFUL;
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

  const getStatusTag = (status: ListErpUploadsStatus) => {
    switch (status) {
      case ListErpUploadsStatus.COLUMN_MAPPING_NOT_FOUND:
      case ListErpUploadsStatus.COLUMN_MAPPING_FOUND:
      case ListErpUploadsStatus.ANALYSED:
      case ListErpUploadsStatus.PREPARING:
      case ListErpUploadsStatus.PROCESSING:
      case ListErpUploadsStatus.READY_TO_PROCESS:
      case ListErpUploadsStatus.TRANSFORMED:
      case ListErpUploadsStatus.COMPLETED:
      case ListErpUploadsStatus.CONFIRMED:
      case ListErpUploadsStatus.SENTTOQUEUE:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
            }}
          >
            PROCESSING
          </span>
        );
      case ListErpUploadsStatus.SKIPPED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#8A2BE21A',
              borderRadius: 4,
              color: '#8A2BE2',
              fontSize: 10,
            }}
          >
            SKIPPED
          </span>
        );
      case ListErpUploadsStatus.FAILED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#c936311a',
              borderRadius: 4,
              color: '#c93631',
              fontSize: 10,
            }}
          >
            FAILED
          </span>
        );
      case ListErpUploadsStatus.SUCCESSFUL:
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
            SUCCESSFUL
          </span>
        );
      default:
        return <>-</>;
    }
  };

  useEffect(() => {
    const fetchCustomerDetails = () => {
      setLoading(true);

      const params: any = {
        pageNo: 1,
        pageSize: 100,
        entity: 'CUSTOMER_MASTER',
        erpSystemCode,
        sellerWorkspaceId,
      };

      getUploadBatchDetails({ params })
        .then((response: any) => {
          const customers: Customer[] =
            response?.data?.records?.map((item: any) => {
              const suggestedMapping = item?.mapping_suggested?.[0] || {};
              return {
                customerId: item?.id || '-',
                name: item?.customerDetails_name || '-',
                status: item?.upload_status || '-',
                firmName: suggestedMapping?.firmName || '-',
                gstNumber: suggestedMapping?.gstin || '-',
                mobileNumber: suggestedMapping?.phone || '-',
                customerCode: suggestedMapping?.distributorCode || '-',
              };
            }) || [];
          setCustomerRecords(customers);
        })
        .catch((error) => {
          console.error('Error fetching batch details:', error);
          setCustomerRecords([]);
        })
        .finally(() => {
          setLoading(false);
        });
    };

    fetchCustomerDetails();
  }, []);

  const listCustomerCall = () => {
    listErpHistoryAPI({
      workspaceId,
      params: {
        pageNo: 1,
        pageSize: 40,
        ...(erpSystemCode && { erpSystemCode }),
      },
    })
      .unwrap()
      .then((response: any) => {
        const options =
          response?.records?.map((record: any) => ({
            id: record.id,
            createdAt: record.createdAt,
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
    listCustomerCall();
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
          pageNo: 1,
          pageSize: 40,
          ...(erpSystemCode && { erpSystemCode }),
          entity: 'CUSTOMER_MASTER',
          erpSyncBatchId: selectedId,
          sellerWorkspaceId,
        },
      });
      const customers: Customer[] =
        response?.data?.records?.map((item: any) => ({
          customerId: item?.id || '-',
          name: item?.customerDetails_name || '-',
          status: item?.upload_status || '-',
          firmName: item?.mapping_suggested?.firmName || '-',
          gstNumber: item?.mapping_suggested?.gstin || '-',
          mobileNumber: item?.mapping_suggested?.phone || '-',
          customerCode: item?.mapping_suggested?.distributorCode || '-',
        })) || [];
      setCustomerRecords(customers);
    } catch (error) {
      console.error('Error fetching batch details:', error);
      setCustomerRecords([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    listCustomerCall();
  }, []);

  return (
    <div className="masters">
      {erpSystemCode === 'TALLY' ? (
        <div className="masters_top_sec">
          <div className="tally_logo">
            <img src={ZO_SVGS.TallyLogo} alt="Tally Logo" />
          </div>
          <div className="tallyconnect_online">
            <ul>
              <li>
                <a href="/">
                  <span className="connecticon">connect icon</span>Tally
                  Connected
                </a>
                <span className="pipeline">|</span>
              </li>
              <li>
                <a href="/">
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
                <a href="/">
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

      <div className="customer_list_sec">
        <div className="heading">
          <div className="left">
            <p>{filteredProductRecords.length} Customers Found</p>
          </div>
          <div style={{ position: 'relative' }}>
            {/* Icon to trigger the popup */}
            <div
              className="icons"
              onClick={() => setShowFilter((prev) => !prev)}
            >
              <img
                width={50}
                height={30}
                src={ZO_SVGS.LedgerDark}
                alt="No Ledgers"
              />
            </div>

            {showFilter && (
              <div className="filter-popup filter-popup">
                <button
                  onClick={() => {
                    setTempStatusFilter('all');
                    setStatusFilter('all');
                    setShowFilter(false);
                  }}
                  className="clear-filters-button"
                >
                  Clear Filters
                </button>
                <div className="popup-header popup-header-style">FILTERS</div>
                <div className="popup-content">
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="filterOption"
                      value="successful"
                      checked={tempStatusFilter === 'successful'}
                      onChange={() => setTempStatusFilter('successful')}
                    />
                    Successful
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="filterOption"
                      value="failed"
                      checked={tempStatusFilter === 'failed'}
                      onChange={() => setTempStatusFilter('failed')}
                    />
                    Failed
                  </label>
                </div>

                <button onClick={applyFilter} className="apply-filter">
                  Apply Filter
                </button>
              </div>
            )}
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
                    {`ID: ${option.id} | Created At: ${new Date(
                      option.createdAt
                    ).toLocaleString()}`}
                  </option>
                ))
              ) : (
                <option value="No options">No options available</option>
              )}
            </select>
          </div>
        </div>
        <div className="customer_list">
          <table>
            <thead>
              <tr>
                <th style={{ paddingLeft: '20px' }}>S.No</th>
                <th>Customer ID</th>
                <th>Customer Name</th>
                <th>Firm Name</th>
                <th>GST Number</th>
                <th>Mobile Number</th>
                <th>customer Code</th>
                <th>Status</th>
              </tr>
            </thead>
            {loading && (
              <tbody>
                <tr>
                  <td colSpan={5}>
                    <div className="page-loading-container">
                      <div className="loading-spinner"></div>
                    </div>
                  </td>
                </tr>
              </tbody>
            )}
            {!loading && filteredProductRecords.length > 0 && (
              <tbody>
                {filteredProductRecords.map((customer, index) => (
                  <tr key={customer.customerId}>
                    <td style={{ paddingLeft: '20px' }}>{index + 1}</td>
                    <td>{customer.customerId}</td>
                    <td style={{ fontWeight: 600 }}>{customer.name}</td>
                    <td>{customer.firmName}</td>
                    <td>{customer.gstNumber}</td>
                    <td>{customer.mobileNumber}</td>
                    <td>{customer.customerCode}</td>
                    <td>{getStatusTag(customer.status)}</td>
                  </tr>
                ))}
              </tbody>
            )}
            {!loading && filteredProductRecords.length === 0 && (
              <tbody>
                <tr>
                  <td className="nocustomer_found" colSpan={5}>
                    <span className="icon">
                      <img src={ZO_SVGS.NoCustomersIcon} alt="No Customers" />
                    </span>
                    No customers found
                  </td>
                </tr>
              </tbody>
            )}
          </table>
        </div>
      </div>
    </div>
  );
};
