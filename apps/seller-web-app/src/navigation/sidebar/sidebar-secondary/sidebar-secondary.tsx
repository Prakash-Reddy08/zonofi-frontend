import React from 'react';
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
} from '@zonofi/seller-rtk-store';
import { isString } from 'lodash';
import { useLocation, useNavigate } from 'react-router-dom';

interface SidebarSecondaryProps {
  selectedKey: string;
}

export const SidebarSecondary: React.FC<SidebarSecondaryProps> = ({
  selectedKey,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;

  const sidebarItems =
    SecondarySidebar[selectedKey as SellerPrimarySidebarKeys];

  const onItemPress = ({ path }: SecondarySidebarItem) => {
    dispatch(clearAppliedFilter());
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
    dispatch(updateCurrentChannel(''));
    dispatch(clearAllMessageData());
    dispatch(closeChatActionDrawer());

    if (isString(path)) {
      navigate(path);
    } else {
      navigate(path(selectedPrincipalName));
    }
  };

  return (
    <div className="sidebar-secondary">
      <div className="secondary-item-list">
        {sidebarItems.map((item) => {
          const { icon, displayText, path } = item;
          const Icon = SidebarIcons?.[icon];
          const reqPath =
            typeof path === 'string' ? path : path(selectedPrincipalName);
          const isSelected = currentPath.includes(reqPath);
          return (
            <div
              className={`secondary-item ${
                isSelected ? 'is-active-secondary' : ''
              }`}
              onClick={() => onItemPress(item)}
            >
              {Icon && <Icon height={20} width={20} />}
              <div className="primary-font-regular s-item-text">
                {displayText}
              </div>
            </div>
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
