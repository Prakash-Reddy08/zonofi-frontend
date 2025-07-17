import React, { useState } from 'react';
import './pricing-products-screen.scss';
import { FilterButton, PricingType, View } from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../../layout';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { ReactComponent as Arrowleft } from '@zonofi/svg-icons/arrow_left.svg';
import {
  CustomerData,
  CfaData,
  FilterRoute,
  getSelectedItemObj,
  useAppSelector,
} from '@zonofi/zono-money-store';

const getDisplayData = (
  pathname: string,
  selectedItem: CustomerData | CfaData | null
) => {
  if (!selectedItem) return { displayName: '' };

  return {
    displayName: pathname.includes(PricingType.CUSTOMER)
      ? (selectedItem as CustomerData)?.companyName
      : (selectedItem as CfaData)?.supplierName,
  };
};

export const PricingProductScreen: React.FC = () => {
  const { customerId } = useParams();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const selectedItem = useAppSelector(getSelectedItemObj);
  const { displayName } = getDisplayData(pathname, selectedItem);
  const [showFilter, setShowFilter] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Customer Pricing',
        subtitle: displayName,
        onLeftPress: () => navigate(-1),
        leftIcon: <Arrowleft color="#ffffff" />,
        showSearch,
        placeholderText: 'Search for Products',
        onSearchLeft: () => {
          setShowSearch(false);
        },
        rightIcons: [
          {
            icon: <SearchIcon color="#ffffff" />,
            onPress: () => setShowSearch(true),
          },
          {
            icon: <FilterButton route={FilterRoute.Product} />,
            onPress: () => setShowFilter(true),
          },
        ],
      }}
    >
      <View></View>
    </ScreenWrapper>
  );
};
