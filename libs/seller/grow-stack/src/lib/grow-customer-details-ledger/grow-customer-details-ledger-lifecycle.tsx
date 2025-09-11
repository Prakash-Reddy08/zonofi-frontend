// import React from 'react';

// export const GrowCustomerDettailsLedgerLifecycle = () => {
//   return (
//     <div>
//       <div></div>
//     </div>
//   );
// };

import React from 'react';
import { UserPlus, Flame, Snowflake, XCircle, CheckCircle } from 'lucide-react';

export const GrowCustomerDettailsLedgerLifecycle = () => {
  const marketingFunnelItems = [
    {
      label: 'New Lead',
      icon: UserPlus,
      isActive: true,
      color: '#2196F3',
    },
    {
      label: 'Warm',
      icon: Flame,
      isActive: false,
      color: '#FF9800',
    },
    {
      label: 'Cold',
      icon: Snowflake,
      isActive: false,
      color: '#9E9E9E',
    },
    {
      label: 'Irrelevant',
      icon: XCircle,
      isActive: false,
      color: '#F44336',
    },
  ];

  const salesFunnelItems = [
    {
      label: 'Active',
      icon: CheckCircle,
      isActive: true,
      color: '#4CAF50',
    },
  ];

  const styles = {
    container: {
      maxWidth: '480px',
      margin: '0 auto',
      padding: '24px',
      backgroundColor: '#F8F9FA',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    section: {
      marginBottom: '24px',
    },
    sectionTitle: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#424242',
      marginBottom: '12px',
      letterSpacing: '0.5px',
    },
    chipContainer: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px',
    },
    chip: {
      display: 'inline-flex',
      alignItems: 'center',
      padding: '8px 16px',
      borderRadius: '20px',
      fontSize: '13px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      border: '1px solid transparent',
    },
    chipIcon: {
      width: '16px',
      height: '16px',
      marginRight: '6px',
    },
  };

  const getChipStyle = (item) => {
    if (item.isActive) {
      return {
        ...styles.chip,
        backgroundColor: item.color,
        color: 'white',
        border: `1px solid ${item.color}`,
      };
    } else {
      return {
        ...styles.chip,
        backgroundColor: `${item.color}15`,
        color: item.color,
        border: `1px solid ${item.color}30`,
      };
    }
  };

  const FunnelChip = ({ item }) => {
    const Icon = item.icon;

    return (
      <div
        style={getChipStyle(item)}
        onMouseEnter={(e) => {
          e.target.style.opacity = '0.8';
          e.target.style.transform = 'translateY(-1px)';
        }}
        onMouseLeave={(e) => {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
        }}
      >
        <Icon style={{ ...styles.chipIcon, color: 'inherit' }} />
        {item.label}
      </div>
    );
  };

  return (
    <div style={styles.container}>
      {/* Marketing Funnel */}
      <div style={styles.section}>
        <div style={styles.sectionTitle}>Marketing Funnel</div>
        <div style={styles.chipContainer}>
          {marketingFunnelItems.map((item) => (
            <FunnelChip key={item.label} item={item} />
          ))}
        </div>
      </div>

      {/* Sales Funnel */}
      <div style={{ ...styles.section, marginBottom: '0' }}>
        <div style={styles.sectionTitle}>Sales Funnel</div>
        <div style={styles.chipContainer}>
          {salesFunnelItems.map((item) => (
            <FunnelChip key={item.label} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};
