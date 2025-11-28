import React from 'react';
import { ScreenWrapper } from '../layout';
import { SVGS } from '../../assets';
import { useNavigate } from 'react-router-dom';
import {
  Avatar,
  BottomModal,
  CommonButton,
  CustomerListCard,
  FIELD_OPS_ROUTES,
  NetworkStatus,
  ReplaceCustomer,
} from '@zonofi/seller-hub';
import './find-replace-customer.scss';
export const FindReplaceCustomer = () => {
  const navigate = useNavigate();
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);
  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Find Customer',
          leftIcon: {
            icon: SVGS.BackIcon,
            onPress: () => {
              navigate(FIELD_OPS_ROUTES.UPLOAD);
            },
          },
          rightIcons: [
            {
              icon: <NetworkStatus />,
              allowCustomStyle: true,
            },
            {
              icon: SVGS.SearchWhite,
              onPress: () => {
                setIsSearchOpen((prev) => !prev);
              },
            },
          ],
          search: {
            enabled: isSearchOpen,
            onSearchAction: () => {
              setIsSearchOpen((prev) => !prev);
            },
          },
        }}
        childrenClassName="find-replace-customer-container"
      >
        <div className="find-replace-customer-container-customer-list">
          <CustomerListCard
            key={'2321'}
            customer={{
              id: '324',
              customerName: 'MK Traders',
              companyName: 'MK Traders',
              phone: '7022477834',
            }}
            selectionMode
            titleKey="customerName"
            fallbackKeys={['companyName']}
          />
        </div>
        <div className="find-replace-customer-container-footer">
          <CommonButton
            text="Replace Customer"
            onPress={() => {}}
            buttonStyle="find-replace-customer-container-footer-button"
          />
        </div>
      </ScreenWrapper>
      <BottomModal
        showDivider={false}
        showHeader={false}
        children={<ReplaceCustomer />}
        isVisible={false}
      />
    </>
  );
};
