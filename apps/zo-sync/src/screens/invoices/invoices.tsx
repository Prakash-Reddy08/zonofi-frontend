import React, { useEffect, useState } from 'react';
import './invoices.scss';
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
import moment from 'moment';

interface Invoice {
  invoiceNumber: string;
  invoiceDate: string;
  customerName: string;
  invoiceAmount: string;
  status: ListErpUploadsStatus;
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
  const erpSystemCode = useAppSelector(getSelectedErpType);
  const [invoiceRecords, setInvoiceRecords] = useState<Invoice[]>(() => {
    const savedInvoices = sessionStorage.getItem('invoices');
    return savedInvoices ? JSON.parse(savedInvoices) : [];
  });

  const [loading, setLoading] = useState<boolean>(false);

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
            PROCESSING
          </span>
        );
      case ListErpUploadsStatus.COLUMN_MAPPING_FOUND:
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
      case ListErpUploadsStatus.ANALYSED:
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
            PROCESSING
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
            PROCESSING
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
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
            }}
          >
            PROCESSING
          </span>
        );
      case ListErpUploadsStatus.COMPLETED:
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
            PROCESSING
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
    const fetchInvoiceDetails = () => {
      setLoading(true);
  
      const params: any = {
        entity: 'INVOICE_INBOUND',
        erpSystemCode,
        sellerWorkspaceId,
      };
  
      getUploadBatchDetails({ params })
        .then((response: any) => {
          const invoices: Invoice[] =
            response?.data?.records?.map((item: any) => ({
              invoiceNumber: item?.docNumber || 'N/A',
              invoiceDate: moment(item?.createdAt).format('DD/MM/YYYY, hh:mm a') || '-',
              customerName: item?.customerName || '-',
              invoiceAmount: item?.invoiceAmount || '-',
              status: item?.upload_status || '-',
            })) || [];
          setInvoiceRecords(invoices);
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
      .finally(() => {
      });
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
          ...(erpSystemCode && { erpSystemCode }),
          entity: 'INVOICE_INBOUND',
          erpSyncBatchId: selectedId,
          sellerWorkspaceId,
        },
      });
      const invoices: Invoice[] =
        response?.data?.records?.map((item: any) => ({
          invoiceNumber: item?.docNumber || '-',
          invoiceDate: moment(item?.createdAt).format('DD/MM/YYYY,  hh:mm a') || '-',
          customerName: item?.customerName || '-',
          invoiceAmount: item?.invoiceAmount || '-',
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
    listInvoiceCall();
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
                  <span className="connecticon">Connect Icon</span>Tally
                  Connected
                </a>
                <span className="pipeline">|</span>
              </li>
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

      <div className="invoice_list_sec">
        <div className="heading">
          <div className="left">
            <p>{invoiceRecords.length} Invoices Found</p>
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
        <div className="invoice_list">
          <table>
            <thead>
              <tr>
                <th style={{ paddingLeft: '20px' }}>S.No</th>
                <th>Invoice Number</th>
                <th>Invoice Date</th>
                <th>Customer Name</th>
                <th>Invoice Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6}>
                    <div className="page-loading-container">
                      <div className="loading-spinner"></div>
                    </div>
                  </td>
                </tr>
              ) : invoiceRecords.length > 0 ? (
                invoiceRecords.map((invoice, index) => (
                  <tr key={invoice.invoiceNumber}>
                    <td style={{ paddingLeft: '20px' }}>{index + 1}</td>
                    <td>{invoice.invoiceNumber}</td>
                    <td>{invoice.invoiceDate}</td>
                    <td style={{ fontWeight: 600 }}>{invoice.customerName}</td>
                    <td>{invoice.invoiceAmount}</td>
                    <td>{getStatusTag(invoice.status)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="noinvoice_found" colSpan={6}>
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
