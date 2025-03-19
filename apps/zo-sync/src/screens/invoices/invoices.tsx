import React, { useEffect, useRef, useState } from 'react';
import './invoices.scss';
import { ZO_SVGS } from '../../assets/svg';
import { ZO_SYNC_PNGS } from '../../assets/png';
import Popup from 'reactjs-popup';
import Pagination from '../pagination/pagination';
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
import moment from 'moment';
import { useNavigate } from 'react-router-dom';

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
  const [syncFrequency, setSyncFrequency] = useState<string>('Todays Sync');
  const workspace = useAppSelector(getUserData);
  const sellerWorkspaceId = workspace.workspaceId;
  const [selectedId, setSelectedId] = useState<string>('');
  const [getUploadBatchDetails] = useLazyGetUploadBatchUploadQuery();
  const [listErpHistoryAPI] = useListErpUploadsMutation();
  const [dropdownOptions, setDropdownOptions] = useState([]);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const erpSystemCode = useAppSelector(getSelectedErpType);
    const [erpColumnMapping] = useGetErpColumnMappingMutation();
  
  const [isInvoiceMapped, setIsInvoiceMapped] = useState(false);
  const [isPriceListMapped, setIsPriceListMapped] = useState(false);
  const [isAllMapped, setIsAllMapped] = useState(false);
  const [invoiceRecords, setInvoiceRecords] = useState<Invoice[]>(() => {
    const savedInvoices = sessionStorage.getItem('invoices');
    return savedInvoices ? JSON.parse(savedInvoices) : [];
  });

  const [loading, setLoading] = useState<boolean>(false);
  const popupRef = useRef<any>(null);
   const navigate = useNavigate();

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

  const filteredInvoiceRecords = invoiceRecords.filter((ledger) => {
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

  const fetchInvoiceDetails = async () => {
    setLoading(true);

    try {
      const params: any = {
        pageNo: currentPage,
        pageSize: 10,
        entity: 'INVOICE_INBOUND',
        erpSystemCode,
        sellerWorkspaceId,
      };

      const response = await getUploadBatchDetails({ params });

      const invoices: Invoice[] =
        response?.data?.records?.map((item: any) => ({
          invoiceNumber: item?.docNumber || 'N/A',
          invoiceDate:
            moment(item?.createdAt).format('DD/MM/YYYY, hh:mm a') || '-',
          customerName: item?.customerName || '-',
          invoiceAmount: item?.invoiceAmount
            ? `₹${(item.invoiceAmount / 100).toFixed(2)}`
            : '-',
          invoiceStatus: item?.invoiceStatus || '-',
          status: item?.upload_status || '-',
        })) || [];

      setInvoiceRecords(invoices);
    } catch (error) {
      console.error('Error fetching batch details:', error);
      setInvoiceRecords([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoiceDetails();
  }, [currentPage]);

  useEffect(() => {
    const fetchInvoiceDetails = () => {
      setLoading(true);

      const params: any = {
        pageNo: currentPage,
        pageSize: 10,
        entity: 'INVOICE_INBOUND',
        erpSystemCode,
        sellerWorkspaceId,
      };

      getUploadBatchDetails({ params })
        .then((response: any) => {
          const invoices: Invoice[] =
            response?.data?.records?.map((item: any) => ({
              invoiceNumber: item?.docNumber || 'N/A',
              invoiceDate:
                moment(item?.createdAt).format('DD/MM/YYYY, hh:mm a') || '-',
              customerName: item?.customerName || '-',
              invoiceAmount: item?.invoiceAmount
                ? `₹${(item.invoiceAmount / 100).toFixed(2)}`
                : '-',
              invoiceStatus: item?.invoiceStatus || '-',
              status: item?.upload_status || '-',
            })) || [];
          setInvoiceRecords(invoices);
          setTotalPages(Math.ceil(response.data.totalRecords / 10));
        })
        .catch((error) => {
          console.error('Error fetching batch details:', error);
          setInvoiceRecords([]);
        })
        .finally(() => {
          setLoading(false);
        });
    };

    fetchInvoiceDetails();
  }, []);

  const listInvoiceCall = () => {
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
    listInvoiceCall();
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
          entity: 'INVOICE_INBOUND',
          erpSyncBatchId: selectedId,
          sellerWorkspaceId,
        },
      });
      const invoices: Invoice[] =
        response?.data?.records?.map((item: any) => ({
          invoiceNumber: item?.docNumber || '-',
          invoiceDate:
            moment(item?.createdAt).format('DD/MM/YYYY,  hh:mm a') || '-',
          customerName: item?.customerName || '-',
          invoiceAmount: item?.invoiceAmount
            ? `₹${(item.invoiceAmount / 100).toFixed(2)}`
            : '-',
          invoiceStatus: item?.invoiceStatus || '-',
          status: item?.upload_status || '-',
        })) || [];
      setInvoiceRecords(invoices);
      setTotalPages(Math.ceil(response.data.totalRecords / 10));
    } catch (error) {
      console.error('Error fetching batch details:', error);
      setInvoiceRecords([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    listInvoiceCall();
  }, []);

  useEffect(() => {
    if (erpSystemCode !== 'CUSTOM') {
      setIsInvoiceMapped(true);
    } else {
      const handleCheckCustomerMapping = async () => {
        try {
          const response = await erpColumnMapping({
            params: {
              master: 'INVOICE_INBOUND',
              workspaceId,
            },
          }).unwrap();

          setIsInvoiceMapped(response?.isMapped === true);
        } catch (error) {
          console.error('Error fetching CUSTOMER_MASTER mapping:', error);
        }
      };

      handleCheckCustomerMapping();
    }
  }, [workspaceId, erpSystemCode]);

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
              ) : filteredInvoiceRecords.length > 0 ? (
                filteredInvoiceRecords.map((invoice, index) => (
                  <tr key={invoice.invoiceNumber}>
                    <td style={{ paddingLeft: '20px' }}>{index + 1}</td>
                    <td>{invoice.invoiceNumber}</td>
                    <td>{invoice.invoiceDate}</td>
                    <td style={{ fontWeight: 600 }}>{invoice.customerName}</td>
                    <td>{invoice.invoiceAmount}</td>
                    <td>
                      {renderStatus(invoice.invoiceStatus as InviteStatus)}
                    </td>
                    <td>{getStatusTag(invoice.status)}</td>
                  </tr>
                ))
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
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
