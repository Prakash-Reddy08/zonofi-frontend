import React from 'react';
import './customer-segments-drawer.scss';
import { AssignSegmentsAndRoutes } from './views/assign-segments-and-routes';
import { DrawerWrapperNew } from '@zonofi/zo-components';
import { RemoveSegmentsAndRoutes } from './views/remove-segments-and-routes';
import {
  AssignRouterCustomer,
  dispatch,
  getActionToastData,
  updateActionToastDataVisibility,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { MultiToast } from '../multi-toast/multi-toast';

export interface ICustomerSegmentDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'assign' | 'remove';
  selectedCustomers: AssignRouterCustomer[];
  tab?: number;
  refreshCustomerScreen?: () => void;
  inviteId?: string;
  onSave?: () => void;
  selectedSegments?: string[];
  selectedRoutes?: string[];
  selectedLifecycles?: string[];
}
export const CustomerSegmentDrawer: React.FC<ICustomerSegmentDrawerProps> = ({
  isOpen,
  onClose,
  type,
  tab = 0,
  selectedCustomers,
  refreshCustomerScreen,
  inviteId,
  onSave = () => {},
  selectedSegments,
  selectedRoutes,
  selectedLifecycles,
}) => {
  const actionToastData = useAppSelector(getActionToastData);
  return (
    <DrawerWrapperNew open={isOpen} onClose={onClose} width={'40%'}>
      {type === 'assign' ? (
        <AssignSegmentsAndRoutes
          selectedCustomers={selectedCustomers}
          refreshCustomerScreen={refreshCustomerScreen}
          onClose={onClose}
          type={type}
          tab={tab}
          inviteId={inviteId}
          onSave={onSave}
          selectedRoutes={selectedRoutes}
          selectedSegments={selectedSegments}
          selectedLifecycles={selectedLifecycles}
        />
      ) : (
        <RemoveSegmentsAndRoutes
          selectedCustomers={selectedCustomers}
          refreshCustomerScreen={refreshCustomerScreen}
          onClose={onClose}
          tab={tab}
          type={type}
          inviteId={inviteId}
          onSave={onSave}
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
  );
};
