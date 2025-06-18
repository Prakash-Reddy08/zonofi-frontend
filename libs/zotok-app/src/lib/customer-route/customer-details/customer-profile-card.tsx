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
  const statusMap: Record<
    string,
    { label: string; backgroundColor: string; textColor: string }
  > = {
    active: {
      label: 'Active',
      backgroundColor: '#CCEFE0',
      textColor: '#127954',
    },
    excluded: {
      label: 'Excluded',
      backgroundColor: '#F7CFC5',
      textColor: '#a22704',
    },
  };

  const statusKey = useMemo(() => (enabled ? 'active' : 'excluded'), [enabled]);

  return (
    <View className="profile-card" flexDirection="row">
      <View className="profile-card-main" flexDirection="row">
        <Avatar
          profileUrl=""
          title="Demo user"
          size={40}
          style={{ marginRight: '12px' }}
        />
        <View>
          <Text className="profile-card-name font-semibold">{name}</Text>
          <View className="profile-card-sub-info" flexDirection="row">
            <View
              className="profile-card-status"
              style={{
                backgroundColor: statusMap[statusKey]?.backgroundColor,
              }}
            >
              <Text
                className="profile-card-status-label font-regular"
                style={{ color: statusMap[statusKey]?.textColor }}
              >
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
