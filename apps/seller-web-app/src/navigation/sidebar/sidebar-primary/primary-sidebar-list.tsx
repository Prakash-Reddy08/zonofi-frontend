import React from 'react';
import { ProfileOptions, ProfileOptionsProps } from './profile-options';
import { PrimaryTabs, PrimaryTabsProps } from './primary-tabs';

export type PrimarySidebarListProps = PrimaryTabsProps & ProfileOptionsProps;

export const PrimarySidebarList: React.FC<PrimarySidebarListProps> = (
  props
) => {
  return (
    <div className="primary-list">
      <PrimaryTabs {...props} />
      <ProfileOptions {...props} />
    </div>
  );
};
