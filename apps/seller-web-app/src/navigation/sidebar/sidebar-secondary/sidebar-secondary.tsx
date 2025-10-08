import React, { useMemo } from 'react';
import { SecondarySidebar } from '../helpers/seller-secondary';
import {
  SecondarySidebarItem,
  SellerPrimarySidebarKeys,
} from '../helpers/types';
import { SHARED_SVGS, SidebarIcons } from '@zonofi/shared';
import {
  clearAllMessageData,
  clearAppliedFilter,
  closeChatActionDrawer,
  dispatch,
  getSelectedPrincipalAccount,
  updateCurrentChannel,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
  useGetLoggedInUserType,
  getWorkspaceId,
  getUserData,
  finService,
} from '@zonofi/seller-rtk-store';
import { isString } from 'lodash';
import { useLocation, useNavigate } from 'react-router-dom';

interface SidebarSecondaryProps {
  selectedKey: string;
}

const groupBySection = (
  items: SecondarySidebarItem[]
): SecondarySidebarItem[][] => {
  const data: Record<string, SecondarySidebarItem[]> = items.reduce(
    (acc, { section = 'section', ...item }) => {
      if (!acc[section]) {
        acc[section] = [];
      }
      acc[section].push(item);
      return acc;
    },
    {}
  );
  return Object.values(data);
};

export const SidebarSecondary: React.FC<SidebarSecondaryProps> = ({
  selectedKey,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const loggedInUserType = useGetLoggedInUserType();
  const currentPath = location.pathname;
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;

  const sidebarItems = useMemo(() => {
    let items = SecondarySidebar[
      selectedKey as SellerPrimarySidebarKeys
    ].filter(({ isHidden }) => !isHidden);
    if (loggedInUserType === 'cfa' && selectedKey === 'sales') {
      items = items.filter(({ key }) => key !== 'cfa');
    }
    return groupBySection(items);
  }, [loggedInUserType, selectedKey]);

  const onItemPress = ({ path, trackFinEvent }: SecondarySidebarItem) => {
    dispatch(clearAppliedFilter());
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
    dispatch(updateCurrentChannel(''));
    dispatch(clearAllMessageData());
    dispatch(closeChatActionDrawer());

    if (trackFinEvent) {
      finService.trackEvent(trackFinEvent, {
        user_id: userData?.id,
        email: userData?.email,
        name: userData?.firstName + ' ' + userData?.lastName,
        sellerWorkspaceId: workspaceId,
      });
    }

    if (isString(path)) {
      navigate(path);
    } else {
      navigate(path(selectedPrincipalName));
    }
  };

  return (
    <div className="sidebar-secondary">
      <div className="secondary-item-list">
        {sidebarItems.map((items, index) => {
          return (
            <React.Fragment key={index}>
              {items.map((item) => {
                const { icon, displayText, path, key, activePaths = [] } = item;
                const Icon = SidebarIcons?.[icon];
                const reqPath =
                  typeof path === 'string' ? path : path(selectedPrincipalName);
                let isSelected =
                  currentPath === reqPath || activePaths.includes(currentPath);
                if (key === 'grow' && currentPath.includes('grow-dashboard')) {
                  isSelected = true;
                }
                return (
                  <div
                    key={key}
                    className={`secondary-item ${
                      isSelected ? 'is-active-secondary' : ''
                    }`}
                    onClick={() => onItemPress(item)}
                  >
                    {Icon && <Icon height={24} width={24} />}
                    <div className="primary-font-regular s-item-text">
                      {displayText}
                    </div>
                  </div>
                );
              })}
              {index !== sidebarItems.length - 1 && (
                <div className="items-divider" />
              )}
            </React.Fragment>
          );
        })}
      </div>
      <img
        src={SHARED_SVGS.ZotokLogo}
        style={{ width: 55, height: 14 }}
        alt={'logo'}
      />
    </div>
  );
};
