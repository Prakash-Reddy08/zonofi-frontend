import { DrawerWrapperNew } from '@zonofi/zo-components';
import './customer-stats-drawer.scss';
import { useEffect, useState } from 'react';
import {
  CustomerStatsResponse,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerStatsQuery,
} from '@zonofi/seller-rtk-store';
import { Avatar, SHARED_SVGS } from '@zonofi/shared';
import { Spinner } from '@zonofi/seller-design-system';

export const CustomerStatsDrawer = ({
  open = false,
  onClose = () => {},
  attemptId,
  campaignId,
  blockId,
}: {
  open?: boolean;
  onClose?: () => void;
  attemptId?: string;
  campaignId?: string;
  blockId?: string;
}) => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const [customerStats, setCustomerStats] = useState<
    CustomerStatsResponse | undefined
  >();

  const [getCustomerStatsApi, customerStatsResponse] =
    useLazyGetCustomerStatsQuery();

  useEffect(() => {
    if (attemptId && campaignId && blockId) {
      const payload = {
        params: {
          sellerWorkspaceId,
          campaignId,
          pageNo: 1,
          pageSize: 20,
        },
        attemptId,
        blockId,
      };
      getCustomerStatsApi(payload);
    }
  }, [customerStats, attemptId, blockId, campaignId]);

  useEffect(() => {
    if (customerStatsResponse?.isSuccess && customerStatsResponse?.data) {
      setCustomerStats(customerStatsResponse?.data);
    }
  }, [customerStatsResponse?.data]);

  return (
    <DrawerWrapperNew
      open={open}
      onClose={onClose}
      width="65%"
      variant="default"
    >
      <div className="customer-stats-drawer">
        <div className="customer-stats-drawer-header">
          <span className="primary-font-semibold">Step 1</span>
          <div className="customer-stats-drawer-header-close">
            <SHARED_SVGS.CrossIconComponent
              width={18}
              height={18}
              color="#000000"
              onClick={onClose}
            />
          </div>
        </div>
        <div className="customer-stats-drawer-content">
          <table className="customer-stats-table primary-font-regular">
            <thead className="customer-stats-table-header">
              <th className="customer-stats-table-header-cell">SNo</th>
              <th className="customer-stats-table-header-cell">
                Customer Name
              </th>
              <th className="customer-stats-table-header-cell">
                Sent{' '}
                <img src={SHARED_SVGS.CheckIconBlue} width={16} height={16} />
              </th>
              <th className="customer-stats-table-header-cell">
                Impressions{' '}
                <img
                  src={SHARED_SVGS.CampaignImpressionIcon}
                  width={20}
                  height={20}
                />
              </th>
              <th className="customer-stats-table-header-cell">
                Engaged{' '}
                <img
                  src={SHARED_SVGS.CampaignEngagementIcon}
                  width={20}
                  height={20}
                />
              </th>
              <th className="customer-stats-table-header-cell">Completed </th>
            </thead>
            <tbody className="customer-stats-table-body">
              {customerStatsResponse?.isLoading ? (
                <Spinner color="#D9D9D9" size="small" />
              ) : (
                customerStats &&
                customerStats?.data?.customers?.length > 0 &&
                customerStats?.data?.customers?.map((stat, idx) => (
                  <tr
                    className="customer-stats-table-row"
                    key={stat?.customerId ?? idx}
                  >
                    <td className="customer-stats-table-row-cell">{idx + 1}</td>
                    <td className="customer-stats-table-row-cell">
                      <div className="customer-stats-table-row-cell-customerInfo">
                        <Avatar title={stat?.customerName} size={32} />
                        <div className="customer-stats-table-row-cell-customerInfo-details">
                          <span className="customer-stats-table-row-cell-customerInfo-details-name">
                            {stat?.customerName}
                          </span>
                          <span className="customer-stats-table-row-cell-customerInfo-details-contact">
                            {stat?.contactName} • {stat?.phone}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="customer-stats-table-row-cell">
                      {stat?.sent ? (
                        <img
                          src={SHARED_SVGS.CheckIconBlack}
                          alt="sent"
                          width={20}
                          height={20}
                        />
                      ) : (
                        '-'
                      )}
                    </td>
                    <td className="customer-stats-table-row-cell">
                      {stat?.seen ? (
                        <img
                          src={SHARED_SVGS.CheckIconBlack}
                          alt="seen"
                          width={20}
                          height={20}
                        />
                      ) : (
                        '-'
                      )}
                    </td>
                    <td className="customer-stats-table-row-cell">
                      {stat?.engaged ? (
                        <img
                          src={SHARED_SVGS.CheckIconBlack}
                          alt="engaged"
                          width={20}
                          height={20}
                        />
                      ) : (
                        '-'
                      )}
                    </td>
                    <td className="customer-stats-table-row-cell">
                      {stat?.isCompleted ? (
                        <img
                          src={SHARED_SVGS.CheckIconBlack}
                          alt="engaged"
                          width={20}
                          height={20}
                        />
                      ) : (
                        '-'
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DrawerWrapperNew>
  );
};
