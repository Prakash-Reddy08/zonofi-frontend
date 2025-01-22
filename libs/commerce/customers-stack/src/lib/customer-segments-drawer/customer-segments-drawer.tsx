import React from 'react';
import './customer-segments-drawer.scss';
import { AssignSegmentsAndRoutes } from './views/assign-segments-and-routes';
import { DrawerWrapper } from '@zonofi/commerce-common';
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
      <DrawerWrapper open={isOpen} onClose={onClose} width={'40%'}>
        <div className="segment-header primary-font-semibold">
          {type === 'assign' ? ' Assign' : ' Remove'} Segments/Routes
          <Icon type="antdesign" name="close" size={16} onPress={onClose} />
        </div>
        {type === 'assign' ? (
          <AssignSegmentsAndRoutes
            selectedCustomers={selectedCustomers}
            refreshCustomerScreen={refreshCustomerScreen}
          />
        ) : (
          <RemoveSegmentsAndRoutes
            selectedCustomers={selectedCustomers}
            refreshCustomerScreen={refreshCustomerScreen}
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
      </DrawerWrapper>
    </>
  );
};
