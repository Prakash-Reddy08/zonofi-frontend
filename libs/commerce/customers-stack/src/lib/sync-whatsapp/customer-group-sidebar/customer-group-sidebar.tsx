import React, { useState } from 'react';

import { GetString } from '@zonofi/zo-components';
import './customer-group-sidebar.scss';
import { WahaGroups } from '@zonofi/seller-rtk-store';
import { Avatar, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';

interface CustomerGroupSidebarProps {
  groups?: WahaGroups[];
  phoneNumber?: string;
  name?: string;
  profilePic?: string;
  onSelectedGroup: React.Dispatch<React.SetStateAction<WahaGroups | undefined>>;
  setSearchKey: React.Dispatch<React.SetStateAction<string>>;
  searchKey: string;
  selectedGroup?: WahaGroups;
}

export const CustomerGroupSidebar: React.FC<CustomerGroupSidebarProps> = ({
  groups,
  phoneNumber,
  name,
  profilePic,
  onSelectedGroup,
  setSearchKey,
  searchKey,
  selectedGroup,
}) => {
  const newGroups = groups?.filter((g) => !g.existing) ?? [];
  const existingGroups = groups?.filter((g) => g.existing) ?? [];

  const renderGroup = (group: WahaGroups) => (
    <div
      className="sync-whatsapp-customer-group-item"
      key={group.id}
      onClick={() => {
        onSelectedGroup(group);
      }}
      style={{
        ...(group?.id === selectedGroup?.id
          ? { backgroundColor: '#EBF6FD' }
          : {}),
      }}
    >
      <Avatar
        title={group.name ?? ''}
        cfa={true}
        profileUrl={group.icon}
        size={40}
      />
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexColumn,
          ...globalStyles.mL10,
        }}
      >
        <GetString text={`${group.name}`} fontSize="14x" />
        <GetString
          text={`${group.size} Members`}
          fontSize="12px"
          fontColor="#8C8C8C"
        />
      </div>
    </div>
  );
  

  return (
    <div className="sync-whatsapp-customer-group-sidebar-container">
      <div className="sync-whatsapp-group-profile-section">
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
            ...globalStyles.mR24,
          }}
        >
          <Avatar
            title={name ?? 'NA'}
            cfa={true}
            profileUrl={profilePic}
            size={40}
          />
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexColumn,
              ...globalStyles.mL10,
            }}
          >
            <GetString
              text={name ?? 'NA'}
              fontStyle="semibold"
              fontSize="14px"
            />
            <GetString
              text={phoneNumber ?? 'NA'}
              fontColor="#8C8C8C"
              fontSize="14px"
            />
          </div>
        </div>
        <img
          src={SHARED_SVGS.ArrowDownDark}
          style={{ width: 24, height: 24 }}
        />
      </div>

      <div className="sync-whatsapp-search-card">
        <img src={SVGS.Search} />
        <input
          type="text"
          value={searchKey}
          placeholder="Search with group name"
          onChange={(e) => setSearchKey(e?.target?.value)}
          style={{ border: 'none', ...globalStyles.mL4, width: '100%' }}
          className="primary-font-regular"
        />
      </div>
      <div className="sync-whatsapp-customer-group-section">
        <GetString
          text={`${newGroups?.length} New Groups`}
          fontStyle="semibold"
          fontSize="16px"
          style={{ ...globalStyles.p16, ...globalStyles.pT0 }}
        />
        <div className="sync-whatsapp-customer-group-list">
          {newGroups?.map(renderGroup)}
        </div>

        <GetString
          text={`${existingGroups?.length} Existing Groups`}
          fontStyle="semibold"
          fontSize="16px"
          style={{
            ...globalStyles.mT20,
            ...globalStyles.p16,
            ...globalStyles.pT0,
          }}
        />
        <div className="sync-whatsapp-customer-group-list">
          {existingGroups?.map(renderGroup)}
        </div>
      </div>
    </div>
  );
};
