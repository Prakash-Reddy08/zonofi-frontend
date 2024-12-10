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
  customerId: string;
  name: string;
  status: string;
}

export const Customers: React.FC = () => {
  const [syncFrequency, setSyncFrequency] = useState<string>('Todays Sync');
  const workspace = useAppSelector(getUserData);
  const sellerWorkspaceId = workspace.workspaceId;
  const [selectedId, setSelectedId] = useState<string>('');
  const [customerRecords, setCustomerRecords] = useState<Customer[]>([]);
  const [getUploadBatchDetails] = useLazyGetUploadBatchUploadQuery();
  const [listErpHistoryAPI] = useListErpUploadsMutation();
  const [dropdownOptions, setDropdownOptions] = useState([]);
  const workspaceId = useAppSelector(getWorkspaceId);
  const erpSystemCode = useAppSelector(getSelectedErpType);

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
      });
  };

  const onDropdownClick = () => {
    listCustomerCall();
  };

  const handleDropdownChange = async (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const selectedId = e.target.value;
    setSelectedId(selectedId);

    try {
      const response: any = await getUploadBatchDetails({
        params: {
          ...(erpSystemCode && { erpSystemCode }),
          entity: 'CUSTOMER_MASTER',
          erpSyncBatchId: selectedId,
          sellerWorkspaceId,
        },
      });
      const customers: Customer[] =
        response?.data?.records?.map((item: any) => ({
          customerId: item?.id || 'N/A',
          name: item?.customerDetails_name || 'N/A',
          status: item?.mapping_status || 'Unknown',
        })) || [];
      setCustomerRecords(customers);
    } catch (error) {
      console.error('Error fetching batch details:', error);
      setCustomerRecords([]);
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
                  <span className="connecticon">Connect Icon</span>Tally Connected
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

      <div className="customer_list_sec">
        <div className="heading">
          <div className="left">
            <p>{customerRecords.length} customers found</p>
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
                {customerRecords.map((customer, index) => (
                  <tr key={customer.customerId}>
                    <td style={{ paddingLeft: '20px' }}>{index + 1}</td>
                    <td>{customer.customerId}</td>
                    <td style={{ fontWeight: 600 }}>{customer.name}</td>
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
