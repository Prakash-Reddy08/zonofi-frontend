import React, { useState } from 'react';
import { ScreenWrapper } from '../layout';
import { getExtraDetails, useAppSelector } from '@zonofi/zono-money-store';
import { useNavigate, useParams } from 'react-router-dom';
import {
  TouchableOpacity,
  Tabs,
  RenderTabs,
  CartDetailsContent,
} from '@zonofi/seller-hub';

export const CustomerCartScreen: React.FC = () => {
  const { customerId = '' } = useParams();
  const navigate = useNavigate();
  const customerDetails = useAppSelector(getExtraDetails);

  const [selectedTab, setSelectedTab] = useState<number>(0);

  const RightAddComponent = () => (
    <TouchableOpacity
      className="header-right-container"
      onPress={() => navigate(-1)}
    >
      <span className="header-right-container-text font-semibold">
        {'+ Add'}
      </span>
    </TouchableOpacity>
  );

  const tabs: Tabs[] = [{ title: 'Items' }, { title: 'Other Details' }];

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Cart',
        subtitle: customerDetails?.customerName || '',
        leftIcon: {
          onPress: () => {
            navigate(-1);
          },
        },
        rightIcons: [{ icon: <RightAddComponent />, allowCustomStyle: true }],
      }}
      tabs={
        <RenderTabs
          tabs={tabs}
          selectedTab={selectedTab}
          onTabSelected={(tabIndex) => setSelectedTab(tabIndex)}
        />
      }
      disableScroll
    >
      <CartDetailsContent selectedTab={selectedTab} customerId={customerId} />
    </ScreenWrapper>
  );
};
