import React, { useState } from 'react';
import './customer-routes-drawer.scss';
import { DrawerWrapperNew } from '@zonofi/zo-components';
import { RemoveSegmentsAndRoutes } from './remove-segments-and-routes';
import Icon from 'react-native-easy-icon';
import {
  AssignRouterCustomer,
  CustomerData,
  dispatch,
  getActionToastData,
  updateActionToastDataVisibility,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { MultiToast } from '../../multi-toast/multi-toast';

import {
  useAssignSegmentsAndRoutes,
} from '../hooks/useAssignSegmentsAndRoutes';
import { EmptyViewNew, SHARED_PNGS } from '@zonofi/shared';
import { isEmpty } from 'lodash';
import { SearchOrAddRoutes } from '../components/search-or-add-segment/search-or-add-routes';
import { RoutesGroup } from '../components/segment-group/routes-group';
import { SVGS } from '@zonofi/commerce-design-system';

export interface ICustomerRoutesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'assign' | 'remove';
  selectedCustomers: AssignRouterCustomer[];
  tab?: number;
  refreshCustomerScreen?: () => void;
}
export const CustomerRouteDrawer: React.FC<ICustomerRoutesDrawerProps> = ({
  isOpen,
  onClose,
  type,
  selectedCustomers,
  refreshCustomerScreen,
}) => {
  const actionToastData = useAppSelector(getActionToastData);
  const [isAddRouteUIOpen, setIsAddRouteUIOpen] = useState(false);

  const {
    clearAllSelected,
    routes,
    searchText,
    setSearchText,
    setAddText,
    addText,
    selectedRouteSegments,
    toggleSelectedSegments,
    addCustomersToChannels,
    isAssigningCustomers,
    createNewChannel,
    creatingNewChannel,
  } = useAssignSegmentsAndRoutes({
    selectedCustomers,
    refreshCustomerScreen,
    tab: 0,
    onClose,
  });

  return (
    <DrawerWrapperNew open={isOpen} onClose={onClose} width={'40%'}>
      <div className='customerRoutesDrawer'>
        <div className='head_section primary-font-semibold'>
          <h3>Routes <span>(50)</span></h3>
          <button onClick={onClose}><SVGS.CloseNewIcon /></button>
        </div>
        <div className='customer-routes-drawer-body'>
          <SearchOrAddRoutes
            setSearchText={setSearchText}
            setAddText={setAddText}
            addText={addText}
            onAddRoute={createNewChannel}
            isAdding={creatingNewChannel}
            searchText={searchText}
            selectedTab={0}
            setIsAddRouteUIOpen={setIsAddRouteUIOpen}
          />

          {!isAddRouteUIOpen && (
            (routes && !isEmpty(routes?.subFolders)) || !isEmpty(routes?.channels) ? (
              <RoutesGroup
                folders={routes?.subFolders}
                channels={routes?.channels}
                selectedChannelIds={selectedRouteSegments}
                toggleChecked={(id, select) =>
                  toggleSelectedSegments('routes', id, select)
                }
              />
            ) : (
              <EmptyViewNew
                imageUrl={SHARED_PNGS.NoRoutesImage}
                text={
                  'You haven’t created any routes yet. Routes help organize customers by sales channels for better tracking and planning'
                }
                heading={'No Routes Available'}
                textContainerStyles={{ width: '335px' }}
              />
            )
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
        </div>
      </div>
    </DrawerWrapperNew>
  );
};
