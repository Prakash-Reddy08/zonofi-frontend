import {
  PreviewWhatsAppSyncCustomer,
  PreviewWhatsAppSyncGroup,
  TeamMember,
} from '@zonofi/seller-rtk-store';
import React, { useContext } from 'react';
import { Avatar } from '../avatar/avatar';
import { ListSkeleton, ThemeContext } from '@zonofi/shared';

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

  return (
    <div className="sync-wapp-groups-list">
      <div className="sync-wapp-groups-section">
        {teamMembers.length > 0 && (
          <span
            className="sync-wapp-groups-heading comms-font-size-regular"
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
          teamMembers?.map((tM) => {
            return (
              <div
                className={`sync-wapp-groups-list-item ${
                  tM?.id === selectedMemberId ? 'selected-group' : ''
                }`}
                style={{ padding: '8px 16px' }}
                onClick={() => onGroupSelected(tM)}
              >
                <Avatar title={tM?.name} />
                <span style={{ display: 'flex', flexDirection: 'column' }}>
                  <span
                    className="sync-wapp-groups-list-item-name comms-font-size-regular"
                    style={{ ...theme.fontConfig.regular, color: '#091E42' }}
                  >
                    {toTitleCase(tM?.name?.toLowerCase())}
                  </span>
                  <span
                    className="sync-wapp-groups-list-item-name comms-font-size-small"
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
      <div className="sync-wapp-groups-section">
        <span
          className="sync-wapp-groups-heading comms-font-size-regular"
          style={{ ...theme.fontConfig.regular, color: '#808285' }}
        >
          CFAs
        </span>
        {isLoading ? (
          <div
            style={{
              padding: 15,
            }}
          >
            <ListSkeleton rows={3} />
          </div>
        ) : (
          cfas?.map((tM) => {
            return (
              <div
                className={`sync-wapp-groups-list-item ${
                  tM?.id === selectedMemberId ? 'selected-group' : ''
                }`}
                onClick={() => onGroupSelected(tM)}
                style={{ padding: '8px 16px' }}
              >
                <Avatar title={tM?.name} />
                <span style={{ display: 'flex', flexDirection: 'column' }}>
                  <span
                    className="sync-wapp-groups-list-item-name comms-font-size-regular"
                    style={{ ...theme.fontConfig.regular, color: '#091E42' }}
                  >
                    {toTitleCase(tM?.name?.toLowerCase())}
                  </span>
                  <span
                    className="sync-wapp-groups-list-item-name comms-font-size-small"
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
      <div className="sync-wapp-groups-section">
        <span
          className="sync-wapp-groups-heading comms-font-size-regular"
          style={{ ...theme.fontConfig.semiBold, color: '#808285' }}
        >
          Sales Reps
        </span>
        {isLoading ? (
          <div
            style={{
              padding: 15,
            }}
          >
            <ListSkeleton rows={3} />
          </div>
        ) : (
          salesMembers?.map((sM) => {
            return (
              <div
                className={`sync-wapp-groups-list-item ${
                  sM?.id === selectedMemberId ? 'selected-group' : ''
                }`}
                onClick={() => onGroupSelected(sM)}
                style={{ padding: '8px 16px' }}
              >
                <Avatar title={sM?.name} />
                <span style={{ display: 'flex', flexDirection: 'column' }}>
                  <span
                    className="sync-wapp-groups-list-item-name comms-font-size-regular"
                    style={{ ...theme.fontConfig.regular, color: '#091E42' }}
                  >
                    {toTitleCase(sM?.name?.toLowerCase())}
                  </span>
                  <span
                    className="sync-wapp-groups-list-item-name comms-font-size-small"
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
