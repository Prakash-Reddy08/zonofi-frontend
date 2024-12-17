import React from 'react';
import './customer-segments-drawer.scss';
import { AssignSegmentsAndRoutes } from './views/assign-segments-and-routes';
import { DrawerWrapper } from '@zonofi/commerce-common';
import { RemoveSegmentsAndRoutes } from './views/remove-segments-and-routes';
import Icon from 'react-native-easy-icon';
import { CustomerData } from '@zonofi/seller-rtk-store';

export interface ICustomerSegmentDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'assign' | 'remove';
  selectedCustomers: CustomerData[];
  getCustomerList?: any;
}
export const CustomerSegmentDrawer: React.FC<ICustomerSegmentDrawerProps> = ({
  isOpen,
  onClose,
  type,
  selectedCustomers,
  getCustomerList,
}) => {
  return (
    <DrawerWrapper open={isOpen} onClose={onClose} width={'40%'}>
      <div className="segment-header primary-font-semibold">
        Select Segment to {type === 'assign' ? ' Assign' : ' Remove'}
        <Icon type="antdesign" name="close" size={16} onPress={onClose} />
      </div>
      {type === 'assign' ? (
        <AssignSegmentsAndRoutes
          selectedCustomers={selectedCustomers}
          getCustomersList={getCustomerList}
        />
      ) : (
        <RemoveSegmentsAndRoutes
          selectedCustomers={selectedCustomers}
          getCustomerList={getCustomerList}
        />
      )}
    </DrawerWrapper>
  );
};
