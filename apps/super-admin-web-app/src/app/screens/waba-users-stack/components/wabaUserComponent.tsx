import React, { useState } from 'react';
import { SHARED_SVGS } from '@zonofi/shared';

export const wabaUserComponent = () => {
  const [versionUpgradeDrawer, setVersionUpgradeDrawer] =
    useState<boolean>(false);
  const wabakebabMenuOptions = () => {
    return [
      {
        text: 'Edit Details',
        icon: SHARED_SVGS.EditPencilIcon,
        fontColor: '#000000',
        onClick: (id) => {
          console.log('click meee');
        },
      },
      {
        text: 'Version Upgrade',
        icon: SHARED_SVGS.superAdminUpdateIcon,
        fontColor: '#000000',
        onClick: (id) => {
          console.log('click meee');
          setVersionUpgradeDrawer(true);
        },
      },
      {
        text: 'Edit Details',
        icon: SHARED_SVGS.superAdminRewindIcon,
        fontColor: '#000000',
        onClick: (id) => {
          console.log('click meee');
        },
      },
    ];
  };
  return {
    wabakebabMenuOptions,
    versionUpgradeDrawer,
    setVersionUpgradeDrawer,
  };
};
