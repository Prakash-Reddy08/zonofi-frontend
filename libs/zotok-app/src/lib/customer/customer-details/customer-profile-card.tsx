import React, { useMemo } from 'react';
import './customer-details.scss';
import { View, Text } from '../../common';
import { Avatar, Switcher } from '../../components';

interface CustomerProfileCardProps {
  name: string;
  mobile: string;
  enabled: boolean;
  onToggleStatus: () => void;
}

export const CustomerProfileCard: React.FC<CustomerProfileCardProps> = ({
  name,
  mobile,
  enabled,
  onToggleStatus,
}) => {
  const statusMap: Record<string, { label: string; className: string }> = {
    active: {
      label: 'Active',
      className: 'status-active',
    },
    excluded: {
      label: 'Excluded',
      className: 'status-excluded',
    },
  };

  const statusKey = useMemo(() => (enabled ? 'active' : 'excluded'), [enabled]);

  return (
    <View className="profile-card">
      <View className="profile-card-main">
        <Avatar
          profileUrl=""
          title="Demo user"
          size={40}
          style={{ marginRight: '12px' }}
        />
        <View>
          <Text className="profile-card-name font-semibold">{name}</Text>
          <View className="profile-card-sub-info">
            <View
              className={`profile-card-status ${statusMap[statusKey]?.className}`}
            >
              <Text className="profile-card-status-label font-regular">
                {statusMap[statusKey]?.label}
              </Text>
            </View>
            <Text>{'•'}</Text>
            <Text className="profile-card-mobile font-regular">{mobile}</Text>
          </View>
        </View>
      </View>

      <View>
        <Switcher checked={enabled} onChange={onToggleStatus} />
      </View>
    </View>
  );
};
