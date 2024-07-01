import React, { useContext, useEffect, useMemo } from 'react';
import { HomeCard } from '../../HomeCard/HomeCard';
import { ThemeContext } from '@zonofi/shared';
import { SVGS } from '../../../Assets';
import {
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useGetLoggedInUserType,
  useZoaiReportMutation,
} from '@zonofi/seller-rtk-store';
import { Skeleton } from '@mui/material';

export const ZoaiReport: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const loggedInUserType = useGetLoggedInUserType();

  const cfaId = useAppSelector(getUserData).cfaIDs?.[0];
  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchZoAiReport, fetchZoAiReportResponse] = useZoaiReportMutation();

  const isLoading = useMemo(
    () => fetchZoAiReportResponse?.isLoading,
    [fetchZoAiReportResponse]
  );

  useEffect(() => {
    if (loggedInUserType === 'cfa') {
      fetchZoAiReport({
        dueDate: new Date()?.toISOString(),
        sellerWorkspaceId: workspaceId,
        cfaId: cfaId,
      });
    } else {
      fetchZoAiReport({
        dueDate: new Date()?.toISOString(),
        sellerWorkspaceId: workspaceId,
      });
    }
  }, []);

  return (
    <HomeCard title="ZoAI Insights">
      <div className="zoai-report-root" style={{ ...theme.fontConfig.regular }}>
        <div className="zoai-report-box">
          <img src={SVGS.ZoAiReportIcon1} />
          <div className="zoai-report-box-info">
            <span>Total Orders</span>
            <span>
              {isLoading ? (
                <Skeleton
                  animation="wave"
                  variant="text"
                  width={80}
                  style={{ fontSize: 14 }}
                />
              ) : (
                fetchZoAiReportResponse?.data?.totalOrders
              )}
            </span>
          </div>
        </div>
        <div className="zoai-report-box">
          <img src={SVGS.ZoAiReportIcon2} />
          <div className="zoai-report-box-info">
            <span>Orders Pending Approval</span>
            <span>
              {isLoading ? (
                <Skeleton
                  animation="wave"
                  variant="text"
                  width={80}
                  style={{ fontSize: 14 }}
                />
              ) : (
                fetchZoAiReportResponse?.data?.ordersPendingApproval
              )}
            </span>
          </div>
        </div>

        <div className="zoai-report-box">
          <img src={SVGS.ZoAiReportIcon3} />
          <div className="zoai-report-box-info">
            <span>Orders to be Invoiced</span>
            <span>
              {isLoading ? (
                <Skeleton
                  animation="wave"
                  variant="text"
                  width={80}
                  style={{ fontSize: 14 }}
                />
              ) : (
                fetchZoAiReportResponse?.data?.ordersToBeInvoiced
              )}
            </span>
          </div>
        </div>
        <div className="zoai-report-box">
          <img src={SVGS.ZoAiReportIcon4} />
          <div className="zoai-report-box-info">
            <span>Invoices Overdue</span>
            <span>
              {isLoading ? (
                <Skeleton
                  animation="wave"
                  variant="text"
                  width={80}
                  style={{ fontSize: 14 }}
                />
              ) : (
                fetchZoAiReportResponse?.data?.dueInvoices
              )}
            </span>
          </div>
        </div>
      </div>
    </HomeCard>
  );
};
