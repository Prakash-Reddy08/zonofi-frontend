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
import React from 'react';
import { PrimarySidebarItem } from '../helpers/types';
import { isString } from 'lodash';
import { useNavigate } from 'react-router-dom';
import { SidebarIcons } from '@zonofi/shared';

export interface PrimaryTabsProps {
  sidebarItems: PrimarySidebarItem[];
  selectedKey: string;
}

export const PrimaryTabs: React.FC<PrimaryTabsProps> = ({
  sidebarItems,
  selectedKey,
}) => {
  const navigate = useNavigate();
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;

  const onItemPress = ({ path }: PrimarySidebarItem) => {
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
    <div className="items-list">
      {sidebarItems.map((item) => (
        <SidebarItem
          key={item.key}
          item={item}
          onItemPress={onItemPress}
          isSelected={item.key === selectedKey}
        />
      ))}
    </div>
  );
};

interface SidebarItemProps {
  item: PrimarySidebarItem;
  onItemPress: (item: PrimarySidebarItem) => void;
  isSelected: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({
  item,
  onItemPress,
  isSelected,
}) => {
  const { icon, displayText } = item;
  const Icon = SidebarIcons[icon];
  return (
    <div
      className={`primary-item ${isSelected ? 'is-active' : ''}`}
      onClick={() => onItemPress(item)}
    >
      <Icon />
      {isSelected && (
        <div className="primary-font-regular item-text">{displayText}</div>
      )}
    </div>
  );
};
