import React from 'react';
import './customer-segments-drawer.scss';
import { AssignSegmentsAndRoutes } from './views/assign-segments-and-routes';
import { DrawerWrapperNew } from '@zonofi/zo-components';
import { RemoveSegmentsAndRoutes } from './views/remove-segments-and-routes';
import Icon from 'react-native-easy-icon';
import {
  AssignRouterCustomer,
  CustomerData,
  dispatch,
  getActionToastData,
  updateActionToastDataVisibility,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { MultiToast } from '@zonofi/seller-design-system';

export interface ICustomerSegmentDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'assign' | 'remove';
  selectedCustomers: AssignRouterCustomer[];
  refreshCustomerScreen?: () => void;
}
export const CustomerSegmentDrawer: React.FC<ICustomerSegmentDrawerProps> = ({
  isOpen,
  onClose,
  type,
  selectedCustomers,
  refreshCustomerScreen,
}) => {
  const actionToastData = useAppSelector(getActionToastData);
  return (
    <>
      <DrawerWrapperNew open={isOpen} onClose={onClose} width={'40%'}>
        {type === 'assign' ? (
          <AssignSegmentsAndRoutes
            selectedCustomers={selectedCustomers}
            refreshCustomerScreen={refreshCustomerScreen}
            onClose={onClose}
            type={type}
          />
        ) : (
          <RemoveSegmentsAndRoutes
            selectedCustomers={selectedCustomers}
            refreshCustomerScreen={refreshCustomerScreen}
            onClose={onClose}
            type={type}
          />
        )}
        {actionToastData.visibility && (
          <MultiToast
            toastsInfoList={[
              {
                open: actionToastData.visibility,
                onClose: () => dispatch(updateActionToastDataVisibility(false)),
                toastType: actionToastData.type,
                title: actionToastData.title,
                description: actionToastData.description,
                showButton: false,
              },
            ]}
          />
        )}
      </DrawerWrapperNew>
    </>
  );
};
