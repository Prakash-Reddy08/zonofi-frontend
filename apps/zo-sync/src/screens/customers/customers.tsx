import React, { useEffect, useRef, useState } from 'react';
import './customers.scss';
import { ZO_SVGS } from '../../assets/svg';
import { ZO_SYNC_PNGS } from '../../assets/png';
import Pagination from '../pagination/pagination';
import { useNavigate } from 'react-router-dom';
import {
  getSelectedErpType,
  getUserData,
  getWorkspaceId,
  ListErpUploadsStatus,
  useAppSelector,
  useGetErpColumnMappingMutation,
  useLazyGetUploadBatchUploadQuery,
  useListErpUploadsMutation,
} from '@zonofi/sync-store';
import Popup from 'reactjs-popup';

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
  const [isCustomerMapped, setIsCustomerMapped] = useState(false);
  const [erpColumnMapping] = useGetErpColumnMappingMutation();
  const navigate = useNavigate();
  const [customerRecords, setCustomerRecords] = useState<Customer[]>(() => {
    const savedProducts = sessionStorage.getItem('customers');
    return savedProducts ? JSON.parse(savedProducts) : [];
  });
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
            COLUMN MAPPING NOT FOUND
          </span>
        );
      case ListErpUploadsStatus.COLUMN_MAPPING_FOUND:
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
            COLUMN MAPPING FOUND
          </span>
        );
      case ListErpUploadsStatus.ANALYSED:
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
            ANALYSED
          </span>
        );
      case ListErpUploadsStatus.PREPARING:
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
            PREPARING
          </span>
        );
      case ListErpUploadsStatus.PROCESSING:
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
      case ListErpUploadsStatus.READY_TO_PROCESS:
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
            READY TO PROCESS
          </span>
        );
      case ListErpUploadsStatus.TRANSFORMED:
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
            TRANSFORMED
          </span>
        );
      case ListErpUploadsStatus.COMPLETED:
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
            COMPLETED
          </span>
        );
      case ListErpUploadsStatus.CONFIRMED:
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
            CONFIRMED
          </span>
        );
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

  const fetchCustomerDetails = async () => {
    setLoading(true);

    try {
      const params: any = {
        pageNo: currentPage,
        pageSize: 10,
        entity: 'CUSTOMER_MASTER',
        erpSystemCode,
        sellerWorkspaceId,
      };

      const response = await getUploadBatchDetails({ params });

      const customers: Customer[] =
        response?.data?.records?.map((item: any) => {
          const suggestedMapping = item?.mapping_suggested?.[0] || {};
          return {
            customerId: item?.id || '-',
            name: item?.customerDetails_name || '-',
            status: item?.upload_status || '-',
            firmName: item?.customerDetails_companyName || '-',
            gstNumber: suggestedMapping?.gstin || '-',
            mobileNumber: item?.phone || '-',
            customerCode: suggestedMapping?.distributorCode || '-',
          };
        }) || [];

      setCustomerRecords(customers);
      setTotalPages(Math.ceil(response.data.totalRecords / 10));
    } catch (error) {
      console.error('Error fetching batch details:', error);
      setCustomerRecords([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomerDetails();
  }, [currentPage]);

  // useEffect(() => {
  //   const fetchCustomerDetails = () => {
  //     setLoading(true);

  //     const params: any = {
  //       pageNo: currentPage,
  //       pageSize: 10,
  //       entity: 'CUSTOMER_MASTER',
  //       erpSystemCode,
  //       sellerWorkspaceId,
  //     };

  //     getUploadBatchDetails({ params })
  //       .then((response: any) => {
  //         const customers: Customer[] =
  //           response?.data?.records?.map((item: any) => {
  //             const suggestedMapping = item?.mapping_suggested?.[0] || {};
  //             return {
  //               customerId: item?.id || '-',
  //               name: item?.customerDetails_name || '-',
  //               status: item?.upload_status || '-',
  //               firmName: item?.customerDetails_companyName || '-',
  //               gstNumber: suggestedMapping?.gstin || '-',
  //               mobileNumber: item?.phone || '-',
  //               customerCode: suggestedMapping?.distributorCode || '-',
  //             };
  //           }) || [];
  //         setCustomerRecords(customers);
  //       })
  //       .catch((error) => {
  //         console.error('Error fetching batch details:', error);
  //         setCustomerRecords([]);
  //       })
  //       .finally(() => {
  //         setLoading(false);
  //       });
  //   };

  //   fetchCustomerDetails();
  // }, []);

  const listCustomerCall = () => {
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
          pageNo: currentPage,
          pageSize: 10,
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
          firmName: item?.customerDetails_companyName || '-',
          gstNumber: item?.mapping_suggested?.gstin || '-',
          mobileNumber: item?.phone || '-',
          customerCode: item?.mapping_suggested?.distributorCode || '-',
        })) || [];
      setCustomerRecords(customers);
      setTotalPages(Math.ceil(response.data.totalRecords / 10));
    } catch (error) {
      console.error('Error fetching batch details:', error);
      setCustomerRecords([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (erpSystemCode !== 'CUSTOM') {
      setIsCustomerMapped(true);
    } else {
      const handleCheckCustomerMapping = async () => {
        try {
          const response = await erpColumnMapping({
            params: {
              master: 'CUSTOMER_MASTER',
              workspaceId,
            },
          }).unwrap();

          setIsCustomerMapped(response?.isMapped === true);
        } catch (error) {
          console.error('Error fetching CUSTOMER_MASTER mapping:', error);
        }
      };

      handleCheckCustomerMapping();
    }
  }, [workspaceId, erpSystemCode]);

  useEffect(() => {
    listCustomerCall();
  }, []);

  const handleNavigation = () => {
    navigate('/home?screen=settings');
  };

  return !isCustomerMapped ? (
    <div className="top_notMapped">
      <h2>Customers</h2>
      <div className="customerNotMapped">
        <div className="icon_notMapped">
          <img src={ZO_SVGS.customers_notMapped} />
        </div>
        <div className="notMapped_text">
          <h2>Customer Masters Setup Pending</h2>
          <h3>It seems you haven’t provided column mapping for Customers.</h3>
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
                  <span className="connecticon">connect icon</span>Tally
                  Connected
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
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
          />
        </div>
        <div className="customer_list">
          <table>
            <thead>
              <tr>
                <th style={{ paddingLeft: '20px' }}>S.No</th>
                <th>Customer Code</th>
                <th>Customer Name</th>
                <th>Firm Name</th>
                <th>GST Number</th>
                <th>Mobile Number</th>
                <th>Status</th>
              </tr>
            </thead>
            {loading && (
              <tbody>
                <tr>
                  <td colSpan={7}>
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
                    <td>{getStatusTag(customer.status)}</td>
                  </tr>
                ))}
              </tbody>
            )}
            {!loading && filteredProductRecords.length === 0 && (
              <tbody>
                <tr>
                  <td className="nocustomer_found" colSpan={7}>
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
