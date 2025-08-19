import React, { useEffect, useState } from 'react';
import { ZO_SVGS } from '../../assets/svg';
import { ZO_SYNC_PNGS } from '../../assets/png';
import './salesOrder.scss';
import {
  getSelectedErpType,
  getSettingsPreference,
  useAppSelector,
} from '@zonofi/sync-store';

interface Order {
  id: number;
  fileName: string;
  createdAt: string;
  refOrderNumber: string;
  state: string;
  total: number;
  taxAmount: number;
  totalQuantity: number;
  discount: number;
  skuCount: number;
  syncType: string;
  status: string;
  error: string;
  lines?: OrderLine[];
}

interface OrderLine {
  id: number;
}

export const SalesOrder: React.FC = () => {
  const [timestamps, setTimestamps] = useState<string[]>([]);
  const [selectedTimestamp, setSelectedTimestamp] = useState<string | null>(
    null,
  );
  const config = useAppSelector(getSettingsPreference);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const erpSystemCode = useAppSelector(getSelectedErpType);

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

  useEffect(() => {
    setLoading(true);
    const fetchMetaData = async () => {
      if (!erpSystemCode) return;

      // @ts-ignore
      const metaData: string[] =
        await window.electron.getMetaData(erpSystemCode);
      setTimestamps(metaData);

      if (metaData.length > 0) {
        const latestTimestamp = [...metaData].sort(
          (a, b) =>
            parseCustomTimestamp(b).getTime() -
            parseCustomTimestamp(a).getTime(),
        )[0];
        setSelectedTimestamp(latestTimestamp);
      }
    };

    fetchMetaData();
    setLoading(false);
  }, [erpSystemCode]);

  useEffect(() => {
    const fetchSalesOrderData = async () => {
      if (!selectedTimestamp || !erpSystemCode) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        // @ts-ignore
        const data: Order[] = await window.electron.getSalesData(
          selectedTimestamp,
          erpSystemCode,
        );

        const updatedOrders = data.map((order) => ({
          ...order,
          skuCount: order.lines?.length || 0,
        }));

        setOrders(updatedOrders);
      } catch (error) {
        console.error('Error fetching sales data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSalesOrderData();
  }, [selectedTimestamp, erpSystemCode]);

  const handleDropdownChange = (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const newTimestamp = event.target.value;
    setSelectedTimestamp(newTimestamp);

    setOrders([]);
  };

  const parseCustomTimestamp = (ts: string) => {
    const [date, time] = ts.split('_');
    const timeWithColons = time.replace(/-/g, ':');
    return new Date(`${date}T${timeWithColons}`);
  };
  return (
    <div className="salesorder-container">
      <div className="masters_top_sec">
        {erpSystemCode === 'TALLY' ? (
          <>
            <div className="tally_logo">
              <img src={ZO_SVGS.TallyLogo} alt="Tally Logo" />
            </div>
            <div className="tallyconnect_online">
              <ul>
                <li>
                  <a>
                    <span
                      className={
                        config?.isTallyConnected
                          ? 'connecticon'
                          : 'offconnection'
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
          </>
        ) : (
          <>
            <div className="custom_logo">
              <img src={ZO_SYNC_PNGS.FolderLogo} alt="Custom Logo" />
              <span>Custom Setup</span>
            </div>
            <div className="tallyconnect_online">
              <ul>
                <li>
                  <a href="#">
                    <span className="onlineicon">
                      <img src={ZO_SVGS.Vector} alt="Online Icon" />
                    </span>
                    Online
                  </a>
                </li>
              </ul>
            </div>
          </>
        )}
      </div>

      <div className="invoice_list_sec">
        <div className="heading">
          <div className="left">
            <p>{orders?.length || 0} Orders Found</p>
          </div>
          <div className="right">
            <select
              id="fileSelector"
              value={selectedTimestamp}
              onChange={handleDropdownChange}
              className="file-selector"
            >
              {timestamps.length > 0 ? (
                [...timestamps]
                  .sort(
                    (a, b) =>
                      parseCustomTimestamp(b).getTime() -
                      parseCustomTimestamp(a).getTime(),
                  )
                  .map((timestamp) => (
                    <option key={timestamp} value={timestamp}>
                      {timestamp}
                    </option>
                  ))
              ) : (
                <option>No files found</option>
              )}
            </select>
          </div>
        </div>

        <div className="salesorder-invoice-list">
          {loading ? (
            <div className="salesorder-loading-container">
              <div className="salesorder-loading-spinner"></div>
            </div>
          ) : orders.length > 0 ? (
            <table>
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Order Number</th>
                  <th>Order Status</th>
                  <th>Discount (₹)</th>
                  <th>SKU Count</th>
                  <th>Reason</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order, index) => (
                  <tr key={order.id}>
                    <td>{index + 1}</td>
                    <td>{order.refOrderNumber}</td>
                    <td>{order.state}</td>
                    <td>₹{order.discount?.toFixed(2) || '0.00'}</td>
                    <td>{order.skuCount}</td>
                    <td>{order.error || '-'}</td>
                    <td>
                      <span
                        style={{
                          color:
                            order.status === 'Successful'
                              ? '#4F9E52'
                              : order.status === 'Failed'
                                ? '#c93631'
                                : 'inherit',
                          backgroundColor:
                            order.status === 'Successful'
                              ? '#e6f4ea'
                              : order.status === 'Failed'
                                ? '#fdecea'
                                : 'transparent',
                          padding: '2px 10px',
                          borderRadius: 8,
                          fontSize: 10,
                          fontWeight: 'bold',
                          display: 'inline-block',
                          textAlign: 'center',
                        }}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="salesorder-noinvoice-found">
              {selectedTimestamp
                ? 'No orders available for this file.'
                : 'No sales orders found.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SalesOrder;
