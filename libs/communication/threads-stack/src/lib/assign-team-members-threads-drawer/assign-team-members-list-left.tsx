import {
  PreviewWhatsAppSyncCustomer,
  PreviewWhatsAppSyncGroup,
  TeamMember,
} from '@zonofi/seller-rtk-store';
import React, { useContext, useEffect, useState } from 'react';
import { Avatar } from '../avatar/avatar';
import { ListSkeleton, ThemeContext } from '@zonofi/shared';
import { Input, InputAdornment } from '@mui/material';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';

function toTitleCase(str = '') {
  return str.replace(/\w\S*/g, function (txt) {
    return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
  });
}

export const AssignTeamMembersListLeft: React.FC<{
  isLoading: boolean;
  teamMembers: TeamMember[];
  salesMembers: TeamMember[];
  cfas: TeamMember[];
  selectedMemberId: string;
  onGroupSelected: (val: any) => any;
}> = ({
  isLoading,
  teamMembers,
  salesMembers,
  selectedMemberId,
  onGroupSelected,
  cfas,
}) => {
  const { theme } = useContext(ThemeContext);
  const [searchText, setSearchText] = useState('');
  const [filteredTeamMembers, setFilteredTeamMembers] =
    useState<TeamMember[]>(teamMembers);
  const [filteredCfas, setFilteredCfas] = useState<TeamMember[]>(cfas);
  const [filteredSalesMembers, setFilteredSalesMembers] =
    useState<TeamMember[]>(salesMembers);

  React.useEffect(() => {
    setFilteredTeamMembers(
      teamMembers.filter((item) =>
        item.name.toLowerCase().includes(searchText.toLowerCase())
      )
    );
    setFilteredCfas(
      cfas.filter((item) =>
        item.name.toLowerCase().includes(searchText.toLowerCase())
      )
    );
    setFilteredSalesMembers(
      salesMembers.filter((item) =>
        item.name.toLowerCase().includes(searchText.toLowerCase())
      )
    );
  }, [searchText, cfas, teamMembers, salesMembers]);

  return (
    <div className="assign-team-member-list">
      <div className="assign-team-member-section">
        <div>
          <Input
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                e.preventDefault();
                setSearchText('');
              }
            }}
            style={{
              display: 'flex',
              justifyContent: 'center',
              flex: 1,
              marginLeft: 16,
              width: 'auto',
              background: '#ECF0F4',
              margin: 10,
              borderRadius: 20,
            }}
            className="comms-font-size-regular"
            disableUnderline={true}
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
            sx={{ ...theme.fontConfig.regular, color: '#808285' }}
            placeholder="Search"
            startAdornment={
              <InputAdornment
                position="end"
                style={{ marginLeft: 10, marginRight: 10, cursor: 'pointer' }}
              >
                <COMMS_SVGS.Search color="#808285" />
              </InputAdornment>
            }
            endAdornment={
              <InputAdornment
                onClick={() => {
                  setSearchText('');
                }}
                position="end"
                style={{ marginLeft: 10, marginRight: 15, cursor: 'pointer' }}
              >
                {searchText?.length !== 0 ? (
                  <COMMS_SVGS.CloseCross
                    color="#808285"
                    width={13}
                    height={13}
                  />
                ) : null}
              </InputAdornment>
            }
            // onFocus={() => setShowSearchBar(true)}
            // onBlur={() => setShowSearchBar(false)}
            inputProps={{ style: { height: '32px' } }}
          />
        </div>
        {filteredTeamMembers.length > 0 && (
          <span
            className="assign-team-member-heading comms-font-size-regular"
            style={{ ...theme.fontConfig.regular, color: '#808285' }}
          >
            Members
          </span>
        )}
        {isLoading ? (
          <div
            style={{
              padding: 15,
            }}
          >
            <ListSkeleton rows={3} />
          </div>
        ) : (
          filteredTeamMembers?.map((tM) => {
            return (
              <div
                className={`assign-team-member-list-item ${
                  tM?.id === selectedMemberId ? 'selected-group' : ''
                }`}
                style={{ padding: '8px 16px' }}
                onClick={() => onGroupSelected(tM)}
              >
                <Avatar title={tM?.name} />
                <span style={{ display: 'flex', flexDirection: 'column' }}>
                  <span
                    className="assign-team-member-list-item-name comms-font-size-regular"
                    style={{ ...theme.fontConfig.regular, color: '#091E42' }}
                  >
                    {toTitleCase(tM?.name?.toLowerCase())}
                  </span>
                  <span
                    className="assign-team-member-list-item-name comms-font-size-small"
                    style={{ ...theme.fontConfig.regular, color: 'grey' }}
                  >
                    {tM?.teamCustomers?.length || 0} Customers
                  </span>
                </span>
              </div>
            );
          })
        )}
      </div>
      <div className="assign-team-member-section">
        {filteredCfas?.length > 0 && (
          <span
            className="assign-team-member-heading comms-font-size-regular"
            style={{ ...theme.fontConfig.regular, color: '#808285' }}
          >
            CFAs
          </span>
        )}
        {isLoading ? (
          <div
            style={{
              padding: 15,
            }}
          >
            <ListSkeleton rows={3} />
          </div>
        ) : (
          filteredCfas?.map((tM) => {
            return (
              <div
                className={`assign-team-member-list-item ${
                  tM?.id === selectedMemberId ? 'selected-group' : ''
                }`}
                onClick={() => onGroupSelected(tM)}
                style={{ padding: '8px 16px' }}
              >
                <Avatar title={tM?.name} />
                <span style={{ display: 'flex', flexDirection: 'column' }}>
                  <span
                    className="assign-team-member-list-item-name comms-font-size-regular"
                    style={{ ...theme.fontConfig.regular, color: '#091E42' }}
                  >
                    {toTitleCase(tM?.name?.toLowerCase())}
                  </span>
                  <span
                    className="assign-team-member-list-item-name comms-font-size-small"
                    style={{ ...theme.fontConfig.regular, color: 'grey' }}
                  >
                    {tM?.teamCustomers?.length || 0} Customers
                  </span>
                </span>
              </div>
            );
          })
        )}
      </div>
      <div className="assign-team-member-section">
        {filteredSalesMembers.length > 0 && (
          <span
            className="assign-team-member-heading comms-font-size-regular"
            style={{ ...theme.fontConfig.semiBold, color: '#808285' }}
          >
            Sales Reps
          </span>
        )}
        {isLoading ? (
          <div
            style={{
              padding: 15,
            }}
          >
            <ListSkeleton rows={3} />
          </div>
        ) : (
          filteredSalesMembers?.map((sM) => {
            return (
              <div
                className={`assign-team-member-list-item ${
                  sM?.id === selectedMemberId ? 'selected-group' : ''
                }`}
                onClick={() => onGroupSelected(sM)}
                style={{ padding: '8px 16px' }}
              >
                <Avatar title={sM?.name} />
                <span style={{ display: 'flex', flexDirection: 'column' }}>
                  <span
                    className="assign-team-member-list-item-name comms-font-size-regular"
                    style={{ ...theme.fontConfig.regular, color: '#091E42' }}
                  >
                    {toTitleCase(sM?.name?.toLowerCase())}
                  </span>
                  <span
                    className="assign-team-member-list-item-name comms-font-size-small"
                    style={{ ...theme.fontConfig.regular, color: 'grey' }}
                  >
                    {sM?.teamCustomers?.length || 0} Customers
                  </span>
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
