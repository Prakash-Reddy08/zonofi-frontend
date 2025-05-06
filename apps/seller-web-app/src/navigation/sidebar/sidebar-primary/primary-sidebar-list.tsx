import React from 'react';
import { ProfileOptions, ProfileOptionsProps } from './profile-options';
import { PrimaryTabs } from './primary-tabs';

export const PrimarySidebarList: React.FC<ProfileOptionsProps> = (props) => {
  return (
    <div className="primary-list">
      <PrimaryTabs />
      <ProfileOptions {...props} />
    </div>
  );
};
