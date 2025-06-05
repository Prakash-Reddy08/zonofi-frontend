import React, { useState } from 'react';
import './assign-customer-and-team-member-drawer.scss';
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
import { Members } from '@zonofi/seller-design-system';
import { Footer } from '../../assign-customers-and-team-member/components/footer';



export interface ICustomerTeamMemberDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'assign' | 'remove';
  selectedCustomers: AssignRouterCustomer[];
  tab?: number;
  refreshCustomerScreen?: () => void;

  channelId: string;
  selectedCustomerIds: string[];
  setSelectedCustomerIds: React.Dispatch<React.SetStateAction<string[]>>;
  selectedMemberIds: string[];
  setSelectedMemberIds: React.Dispatch<React.SetStateAction<string[]>>;
  refreshChannelData: boolean;
  setRefreshChannelData: React.Dispatch<React.SetStateAction<boolean>>;
  footerLabel: string;
  handleFooterBtnClick: () => void;
  isLoading: boolean;
  clearSelectedMembers: () => void;

  selectedMemberType?: 'customer' | 'teamMember';
  setSelectedMemberType?: (val: 'customer' | 'teamMember') => void;
  children?: React.ReactNode;

}
export const CustomerTeamMemberDrawer: React.FC<ICustomerTeamMemberDrawerProps> = ({
  isOpen,
  onClose,
  type,
  selectedCustomers,
  refreshCustomerScreen,

  channelId,
  selectedCustomerIds,
  setSelectedCustomerIds,
  selectedMemberIds,
  setSelectedMemberIds,
  setRefreshChannelData,
  refreshChannelData,
  footerLabel,
  handleFooterBtnClick,
  isLoading,
  clearSelectedMembers,
  selectedMemberType,
  setSelectedMemberType,
  children,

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
    <DrawerWrapperNew open={isOpen} onClose={onClose} width={'60%'}>
      <div className='assignCustomerTeamMemberDrawer'>
        <div className='head_section primary-font-semibold'>
          <div className='head'>
            <button onClick={onClose}><SVGS.LeftArrowComp /></button>
            <span className='title'>Assign/View Members in</span>
            <span className='location'>Hyderabad</span>
          </div>
          <button onClick={onClose}><SVGS.CloseNewIcon /></button>
        </div>
        <div className='assignCustomerTeamMemberDrawer-body'>
          <Members
            channelId={channelId}
            selectedCustomerIds={selectedCustomerIds}
            setSelectedCustomerIds={setSelectedCustomerIds}
            selectedMemberIds={selectedMemberIds}
            setSelectedMemberIds={setSelectedMemberIds}
            setRefreshChannelData={setRefreshChannelData}
            refreshChannelData={refreshChannelData}
            style={{ margin: '8px 16px' }}
          />
          {(selectedCustomerIds.length > 0 || selectedMemberIds.length > 0) && (
            <div className={`customer-team-tab-navigation-footer`}>
              <Footer
                label={footerLabel || ''}
                onClick={handleFooterBtnClick}
                showIcon={false}
                showText={true}
                selectedMemberIds={selectedMemberIds}
                selectedCustomerIds={selectedCustomerIds}
                disablePrimaryBtn={false}
                isLoading={isLoading}
                clearAction={clearSelectedMembers}
              />
            </div>
          )}
        </div>
      </div>
    </DrawerWrapperNew>
  );
};
