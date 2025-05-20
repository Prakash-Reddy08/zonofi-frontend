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
import { Tooltip } from '../tooltip';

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
    <div className="primary-items-list">
      {sidebarItems.map((item) => {
        const { icon, displayText, key } = item;
        const Icon = SidebarIcons[icon];
        const isSelected = key === selectedKey;
        return (
          <Tooltip key={key} title={displayText}>
            <div
              className={`primary-item ${
                isSelected ? 'is-active-primary' : ''
              }`}
              onClick={() => onItemPress(item)}
            >
              {Icon && <Icon height={24} width={24} />}
              {isSelected && (
                <div className="primary-font-regular p-item-text">
                  {displayText}
                </div>
              )}
            </div>
          </Tooltip>
        );
      })}
    </div>
  );
};
