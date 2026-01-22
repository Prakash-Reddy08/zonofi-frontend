import React, { useMemo, useEffect, useState, useRef } from 'react';
import Drawer from '@mui/material/Drawer';
import { CustomHeader } from '@zonofi/seller-design-system';
import { SHARED_SVGS } from '@zonofi/shared';
import { InvoiceStatusChip } from '../invoice-status-chip/invoice-status-chip';
import { useLazyGetTurnoverInvoiceActivityLogsQuery } from '@zonofi/seller-rtk-store';
import { useAppSelector, getWorkspaceId } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import './activity-log-drawer.scss';

type ActivityLogType =
  | 'rejected'
  | 'approved'
  | 'distributor-remapped'
  | 'product-replaced'
  | 'hsn-updated'
  | 'price-updated'
  | 'qty-updated'
  | 'discount-updated'
  | 'total-amount-updated'
  | 'submitted';

interface ActivityLog {
  id: string;
  type: ActivityLogType;
  title: string;
  description: string;
  timestamp: string;
  clickableLinks?: Array<{
    text: string;
    onClick?: () => void;
  }>;
}

interface ActivityLogDrawerProps {
  open: boolean;
  onClose: () => void;
  invoiceName: string;
  invoiceStatus?: 'APPROVED' | 'REJECTED' | 'PENDING';
  submittedBy?: string | null;
  submittedDate?: string | null;
  invoiceId?: string;
}

export const ActivityLogDrawer: React.FC<ActivityLogDrawerProps> = ({
  open,
  onClose,
  invoiceName,
  invoiceStatus,
  submittedBy,
  submittedDate,
  invoiceId,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [
    fetchActivityLogs,
    { data: activityLogsData, isLoading: isLoadingLogs, error },
  ] = useLazyGetTurnoverInvoiceActivityLogsQuery();
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const lastOpenStateRef = useRef(false);

  // Reset activities when drawer closes
  useEffect(() => {
    if (!open) {
      setActivities([]);
    }
  }, [open]);

  // Fetch activity logs when drawer opens and we have required IDs
  useEffect(() => {
    // Only fetch when drawer transitions from closed to open
    const drawerJustOpened = open && !lastOpenStateRef.current;
    lastOpenStateRef.current = open;

    if (drawerJustOpened && invoiceId && workspaceId) {
      console.log('Fetching activity logs:', { invoiceId, workspaceId });
      fetchActivityLogs({
        invoiceId,
        sellerWorkspaceId: workspaceId,
      }).catch((err) => {
        console.error('Error fetching activity logs:', err);
      });
    } else if (drawerJustOpened) {
      console.log('Not fetching - missing required values:', {
        open,
        invoiceId,
        workspaceId,
      });
    }
  }, [open, invoiceId, workspaceId, fetchActivityLogs]);

  // Transform API response to ActivityLog format
  useEffect(() => {
    if (activityLogsData) {
      console.log('Activity logs data received:', activityLogsData);
      // TODO: Update this transformation once we receive the sample response
      // For now, keeping the mock data structure as fallback
      const transformedActivities =
        transformActivityLogsResponse(activityLogsData);
      setActivities(transformedActivities);
    } else if (error) {
      console.error('Error loading activity logs:', error);
      setActivities([]);
    } else if (!isLoadingLogs && !activityLogsData) {
      // Fallback to empty array if no data
      setActivities([]);
    }
  }, [activityLogsData, isLoadingLogs, error]);

  // Transform API response to ActivityLog format
  const transformActivityLogsResponse = (data: any): ActivityLog[] => {
    // TODO: Update this function once we receive the sample response structure
    // This is a placeholder that will be updated based on the actual API response
    if (!data || !Array.isArray(data)) {
      return [];
    }

    return data.map((item: any, index: number) => {
      // Placeholder transformation - will be updated with actual response structure
      return {
        id: item.id || String(index + 1),
        type: mapActivityType(item.type || item.action || 'submitted'),
        title: item.title || 'Activity',
        description: item.description || item.message || '',
        timestamp: item.timestamp
          ? formatTimestamp(item.timestamp)
          : moment().format('DD/MM/YY, hh:mm A'),
        clickableLinks: item.clickableLinks || [],
      };
    });
  };

  // Map API activity type to component ActivityLogType
  const mapActivityType = (apiType: string): ActivityLogType => {
    const typeMap: Record<string, ActivityLogType> = {
      rejected: 'rejected',
      approved: 'approved',
      'distributor-remapped': 'distributor-remapped',
      'product-replaced': 'product-replaced',
      'hsn-updated': 'hsn-updated',
      'price-updated': 'price-updated',
      'qty-updated': 'qty-updated',
      'discount-updated': 'discount-updated',
      'total-amount-updated': 'total-amount-updated',
      submitted: 'submitted',
    };

    return typeMap[apiType.toLowerCase()] || 'submitted';
  };

  // Format timestamp from API to display format
  const formatTimestamp = (timestamp: string): string => {
    try {
      return moment(timestamp).format('DD/MM/YY, hh:mm A');
    } catch {
      return timestamp;
    }
  };

  const groupedActivities = useMemo(() => {
    return activities.reduce<Record<string, ActivityLog[]>>((acc, curr) => {
      // Extract date part (e.g., "19/08/25" from "19/08/25, 2:00AM")
      const [dateLabel] = curr.timestamp.split(',');
      const key = dateLabel?.trim() || '—';
      if (!acc[key]) {
        acc[key] = [];
      }
      acc[key].push(curr);
      return acc;
    }, {});
  }, [activities]);

  const renderDescriptionWithLinks = (
    description: string,
    clickableLinks?: Array<{ text: string; onClick?: () => void }>
  ) => {
    if (!clickableLinks || clickableLinks.length === 0) {
      return <span>{description}</span>;
    }

    const parts: (string | JSX.Element)[] = [];
    let lastIndex = 0;
    let linkIndex = 0;

    // Create a map of link text to their positions
    const linkPositions: Array<{
      index: number;
      text: string;
      onClick?: () => void;
    }> = [];

    clickableLinks.forEach((link) => {
      const index = description.indexOf(link.text, lastIndex);
      if (index !== -1) {
        linkPositions.push({ index, text: link.text, onClick: link.onClick });
      }
    });

    // Sort by position
    linkPositions.sort((a, b) => a.index - b.index);

    // Build parts array
    linkPositions.forEach((linkPos) => {
      // Add text before the link
      if (linkPos.index > lastIndex) {
        parts.push(description.substring(lastIndex, linkPos.index));
      }
      // Add the clickable link
      parts.push(
        <button
          key={`link-${linkIndex++}`}
          className="activity-log-link"
          onClick={linkPos.onClick}
          type="button"
        >
          {linkPos.text}
        </button>
      );
      lastIndex = linkPos.index + linkPos.text.length;
    });

    // Add remaining text after last link
    if (lastIndex < description.length) {
      parts.push(description.substring(lastIndex));
    }

    return <>{parts}</>;
  };

  const renderActivityItem = (activity: ActivityLog, isLast: boolean) => {
    return (
      <div
        className={`activity-log-item ${isLast ? 'last-item' : ''}`}
        key={activity.id}
      >
        <div
          className={`activity-log-item-indicator activity-log-item-indicator-${activity.type}`}
        />
        <div className="activity-log-item-content">
          <div className="activity-log-item-title primary-font-semibold">
            {activity.title}
          </div>
          <div className="activity-log-item-description primary-font-regular">
            {renderDescriptionWithLinks(
              activity.description,
              activity.clickableLinks
            )}
          </div>
          <div className="activity-log-item-timestamp primary-font-regular">
            <img src={SHARED_SVGS.ClockBlackIcon} alt="" />
            <span>{activity.timestamp}</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <Drawer
      open={open}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: {
          width: '36%',
          overflowX: 'hidden',
          zIndex: 999999,
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      <div className="activity-log-drawer">
        <div className="activity-log-drawer-header">
          <div className="activity-log-drawer-header-left">
            <CustomHeader
              left={['other']}
              right={[]}
              extraJSXElements={[
                <div className="activity-log-drawer-header-text">
                  <span className="activity-log-drawer-header-text-heading primary-font-semibold">
                    Activity log
                  </span>
                  <span className="activity-log-drawer-header-text-description primary-font-regular">
                    {invoiceName}
                  </span>
                </div>,
              ]}
            />
          </div>
          <img
            src={SHARED_SVGS.CloseIconNew}
            alt=""
            className="close-drawer-icon"
            onClick={onClose}
          />
        </div>
        <div className="activity-log-drawer-body">
          <div className="activity-log-drawer-meta primary-font-regular">
            <div className="activity-log-drawer-meta-row">
              <span className="label">Status</span>
              {invoiceStatus ? (
                <InvoiceStatusChip status={invoiceStatus} />
              ) : (
                <span className="value">-</span>
              )}
            </div>
            <div className="activity-log-drawer-meta-row">
              <span className="label">Submitted by</span>
              <span className="value">{submittedBy || '-'}</span>
            </div>
            <div className="activity-log-drawer-meta-row">
              <span className="label">Submitted on</span>
              <span className="value">{submittedDate || '-'}</span>
            </div>
          </div>
          <div className="activity-log-drawer-section-title primary-font-semibold">
            Activity timeline
          </div>
          <div className="activity-log-drawer-timeline">
            {isLoadingLogs ? (
              <div className="activity-log-loading primary-font-regular">
                Loading activity logs...
              </div>
            ) : Object.keys(groupedActivities).length === 0 ? (
              <div className="activity-log-empty primary-font-regular">
                No activity logs found
              </div>
            ) : (
              Object.keys(groupedActivities).map((dateKey) => {
                const items = groupedActivities[dateKey];
                return (
                  <div className="activity-log-group" key={dateKey}>
                    <div className="activity-log-group-date primary-font-semibold">
                      {dateKey}
                    </div>
                    <div className="activity-log-group-items">
                      {items.map((activity, index) =>
                        renderActivityItem(activity, index === items.length - 1)
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </Drawer>
  );
};
