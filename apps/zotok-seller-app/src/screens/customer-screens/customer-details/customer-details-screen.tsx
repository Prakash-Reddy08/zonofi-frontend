import React, { useState } from 'react';
import './customer-details-screen.scss';
import {
  Avatar,
  Header,
  ScreenWrapper,
  SVGS,
  View,
  Text,
  Switcher,
} from '@zonofi/zotok-app';
import { useNavigate, useParams } from 'react-router-dom';

export const CustomerDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const params = useParams();
  const { customerId } = params;

  const [enabled, setEnabled] = useState<boolean>(true);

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

  const statusKey = enabled ? 'active' : 'excluded';

  return (
    <React.Fragment>
      <ScreenWrapper>
        <Header
          title="Customer Profile"
          onLeftPress={() => navigate(-1)}
          leftIcon={SVGS.BackArrow}
        />

        <View className="customer-details-container">
          <View className="profile-card" flexDirection="row">
            <View flexDirection="row">
              <Avatar
                profileUrl=""
                title="Demo user"
                size={40}
                style={{ marginRight: '12px' }}
              />
              <View>
                <Text className="profile-card-name font-semibold">
                  Apple Electronics Ltd
                </Text>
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
                  <Text>{`•`}</Text>
                  <Text className="profile-card-mobile font-regular">
                    +91 7022477834
                  </Text>
                </View>
              </View>
            </View>

            <View>
              <Switcher
                checked={enabled}
                onChange={() => setEnabled((prev) => !prev)}
              />
            </View>
          </View>
        </View>
      </ScreenWrapper>
    </React.Fragment>
  );
};
