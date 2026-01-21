import React, { useMemo } from 'react';
import Drawer from '@mui/material/Drawer';
import { CustomHeader } from '@zonofi/seller-design-system';
import { SHARED_SVGS } from '@zonofi/shared';
import { InvoiceStatusChip } from '../invoice-status-chip/invoice-status-chip';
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
}

export const ActivityLogDrawer: React.FC<ActivityLogDrawerProps> = ({
  open,
  onClose,
  invoiceName,
  invoiceStatus,
  submittedBy,
  submittedDate,
}) => {
  const activities = useMemo<ActivityLog[]>(() => {
    return [
      {
        id: '1',
        type: 'rejected',
        title: 'Invoice Rejected',
        description:
          'Your team member @Ankit Kumar have rejected this invoice INV001 (Reason: Duplicate Invoice)',
        timestamp: '19/08/25, 2:00AM',
      },
      {
        id: '2',
        type: 'approved',
        title: 'Invoice Approved',
        description: 'You have approved this invoice INV001',
        timestamp: '19/08/25, 2:00AM',
      },
      {
        id: '3',
        type: 'distributor-remapped',
        title: 'Distributor/CFA Remapped',
        description:
          'You remapped Distributor/CFA from Structure Tone to SV Enterprises',
        timestamp: '19/08/25, 2:00AM',
        clickableLinks: [
          { text: 'Structure Tone' },
          { text: 'SV Enterprises' },
        ],
      },
      {
        id: '4',
        type: 'product-replaced',
        title: 'Product Replaced',
        description:
          'You replaced product from Fiber Cement Roofs to Aerocon Wall Panels',
        timestamp: '19/08/25, 2:00AM',
        clickableLinks: [
          { text: 'Fiber Cement Roofs' },
          { text: 'Aerocon Wall Panels' },
        ],
      },
      {
        id: '5',
        type: 'hsn-updated',
        title: 'HSN Code Updated',
        description:
          'You have updated HSN Code of Fibre cement roofs from 497432671 to 497432670',
        timestamp: '19/08/25, 2:00AM',
        clickableLinks: [{ text: 'Fibre cement roofs' }],
      },
      {
        id: '6',
        type: 'price-updated',
        title: 'Price Updated',
        description:
          'You have updated price of Fibre cement roofs from ₹20 to ₹40',
        timestamp: '19/08/25, 2:00AM',
        clickableLinks: [{ text: 'Fibre cement roofs' }],
      },
      {
        id: '7',
        type: 'qty-updated',
        title: 'Qty Updated',
        description: 'You have updated qty of Fibre cement roofs from 20 to 40',
        timestamp: '19/08/25, 2:00AM',
        clickableLinks: [{ text: 'Fibre cement roofs' }],
      },
      {
        id: '8',
        type: 'discount-updated',
        title: 'Discount Updated',
        description:
          'You have updated discount of Fibre cement roofs from ₹20 (0.1%) to ₹20 (0.2%)',
        timestamp: '19/08/25, 2:00AM',
        clickableLinks: [{ text: 'Fibre cement roofs' }],
      },
      {
        id: '9',
        type: 'total-amount-updated',
        title: 'Total Amount Updated',
        description:
          'You have updated total amount of Fibre cement roofs from ₹240 to ₹210',
        timestamp: '19/08/25, 2:00AM',
        clickableLinks: [{ text: 'Fibre cement roofs' }],
      },
      {
        id: '10',
        type: 'submitted',
        title: 'Invoice Submitted',
        description: 'ABC Suppliers has Submitted the Invoice',
        timestamp: '19/08/25, 2:00AM',
      },
    ];
  }, []);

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
            {Object.keys(groupedActivities).map((dateKey) => {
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
            })}
          </div>
        </div>
      </div>
    </Drawer>
  );
};
