import React, { useEffect, useState } from 'react';
import './customers.scss';
import { ZO_SVGS } from '../../assets/svg';
import { ZO_SYNC_PNGS } from '../../assets/png';
import {
  getSelectedErpType,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useLazyGetUploadBatchUploadQuery,
  useListErpUploadsMutation,
} from '@zonofi/sync-store';

interface Customer {
  customerid: string;
  customername: string;
  status: string;
}

export const Customers: React.FC = () => {
  const [syncFrequency, setSyncFrequency] = useState<string>('Todays Sync');
  const workspace = useAppSelector(getUserData);
  const sellerWorkspaceId = workspace.workspaceId;
  const [selectedId, setSelectedId] = useState<string>('');
  const [customerRecords, setCustomerRecords] = useState<any[]>([]);
  const [getUploadBatchDetails, ResUploadBatchDetails] =
    useLazyGetUploadBatchUploadQuery();
  const [listErpHistoryAPI, listErpHistoryAPIResponse] =
    useListErpUploadsMutation();
  const [dropdownOptions, setDropdownOptions] = useState([]);
  const workspaceId = useAppSelector(getWorkspaceId);
  const ErpSystemCode = useAppSelector(getSelectedErpType);

  // const customers: Customer[] = [
  //   {
  //     customerid: '38384983',
  //     customername: 'Aditya Pvt Ltd',
  //     status: 'Processed',
  //   },
  //   {
  //     customerid: '58392942',
  //     customername: 'Hindustan Pvt Ltd',
  //     status: 'Processing...',
  //   },
  // ];

  const OnDropdownclick = () => {
    listErpHistoryAPI({
      workspaceId,
      params: {
        pageNo: 1,
        pageSize: 40,
        ...(ErpSystemCode && { ErpSystemCode }),
      },
    })
      .unwrap()
      .then((response: any) => {
        if (response?.records?.length > 0) {
          const options = response.records.map((record: any) => ({
            id: record.id,
            createdAt: new Date(record.createdAt).toLocaleString(),
          }));
          setDropdownOptions(options);
        } else {
          setDropdownOptions([]);
        }
      })
      .catch((error) => {
        console.error('Error fetching dropdown options:', error);
        setDropdownOptions([]);
      });
  };

  const handleDropdownChange = async (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const selectedId = e.target.value;
    setSelectedId(selectedId);

    try {
      const response: any = await getUploadBatchDetails({
        params: {
          ...(ErpSystemCode && { ErpSystemCode }),
          entity: 'CUSTOMER_MASTER',
          erpSyncBatchId: selectedId,
          sellerWorkspaceId,
        },
      });

      setCustomerRecords(response.records || []);
    } catch (error) {
      console.error('Error fetching batch details:', error);
      setCustomerRecords([]);
    }
  };

  useEffect(() => {
    OnDropdownclick();
  }, [ErpSystemCode]);

  return (
    <div className="masters">
      {ErpSystemCode === 'TALLY' ? (
      <div className="masters_top_sec">
        <div className="tally_logo">
          <img src={ZO_SVGS.TallyLogo} alt="Tally Logo" />
        </div>
        <div className="tallyconnect_online">
          <ul>
            <li>
              <a href="/">
                <span className="connecticon">connect icon</span>Tally Connected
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
      ) :(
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
            <p>{customerRecords.length} customers found</p>
          </div>
          <div className="right">
            <select
              id="syncFrequency"
              value={selectedId}
              onClick={OnDropdownclick}
              onChange={handleDropdownChange}
              style={{
                backgroundImage: ZO_SVGS.ArrowDown,
              }}
            >
              {dropdownOptions.length > 0 ? (
                dropdownOptions.map((option, index) => (
                  <option key={index} value={option.id}>
                    {`ID: ${option.id} | Created At: ${new Date(
                      option.createdAt
                    ).toLocaleString()}`}
                  </option>
                ))
              ) : (
                <option value="Loading">Loading...</option>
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
                <th>Status</th>
              </tr>
            </thead>
            {customerRecords.length > 0 ? (
              <tbody>
                {customerRecords.map((customer: any, index: number) => (
                  <tr key={customer.customerid}>
                    <td style={{ paddingLeft: '20px' }}>{index + 1}</td>
                    <td>{customer.customerid}</td>
                    <td style={{ fontWeight: 600 }}>{customer.customername}</td>
                    <td>
                      <div
                        className={`status ${customer.status.toLowerCase()}`}
                      >
                        {customer.status}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            ) : (
              <tr>
                <td className="nocustomer_found" colSpan={4}>
                  <span className="icon">
                    <img src={ZO_SVGS.NoCustomersIcon} alt="No Customers" />
                  </span>
                  No customers found
                </td>
              </tr>
            )}
          </table>
        </div>
      </div>
    </div>
  );
};
