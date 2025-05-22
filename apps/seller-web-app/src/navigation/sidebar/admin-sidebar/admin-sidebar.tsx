import React, { useMemo } from 'react';
import {
  ProfileOptions,
  ProfileOptionsProps,
} from '../sidebar-primary/profile-options';
import {
  clearAppliedFilter,
  dispatch,
  updateSearchActive,
  updateSearchKey,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { SidebarIcons } from '@zonofi/shared';
import { SuperAdminSidebarItems } from '../helpers/super-admin';
import { SupportSidebarItems } from '../helpers/support';
import { PrimarySidebarItem } from '../helpers/types';
import { isEmpty, isString } from 'lodash';
import { useLocation, useNavigate } from 'react-router-dom';

export const AdminSidebar: React.FC<ProfileOptionsProps> = (props) => {
  const navigate = useNavigate();
  const location = useLocation();
  const loggedInUserType = useGetLoggedInUserType();
  const currentPath = location.pathname;

  const sidebarItems = useMemo(() => {
    if (loggedInUserType === 'super-admin') return SuperAdminSidebarItems;
    if (loggedInUserType === 'support') return SupportSidebarItems;
    return [];
  }, [loggedInUserType]);

  const onItemPress = ({ path }: PrimarySidebarItem) => {
    if (isString(path) && !isEmpty(path)) {
      navigate(path);
    }
    dispatch(clearAppliedFilter());
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
  };

  return (
    <div className="admin-sidebar">
      <div className="admin-items-list">
        {sidebarItems.map((item) => {
          const { icon, displayText, path, key } = item;
          const Icon = SidebarIcons[icon];
          const isSelected =
            isString(path) && !isEmpty(path) && currentPath.includes(path);
          return (
            <div
              key={key}
              className={`admin-item ${isSelected ? 'is-active-admin' : ''}`}
              onClick={() => onItemPress(item)}
            >
              <Icon />
              <div className="primary-font-regular admin-item-text">
                {displayText}
              </div>
            </div>
          );
        })}
      </div>
      <ProfileOptions {...props} />
    </div>
  );
};
