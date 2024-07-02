import {
  PreviewWhatsAppSyncCustomer,
  PreviewWhatsAppSyncGroup,
  TeamMember,
} from '@zonofi/seller-rtk-store';
import React, { useContext } from 'react';
import { Avatar } from '../avatar/avatar';
import { ListSkeleton, ThemeContext } from '@zonofi/shared';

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
            className="sync-wapp-groups-heading comms-font-size-small"
            style={{ ...theme.fontConfig.regular }}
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
                onClick={() => onGroupSelected(tM)}
              >
                <Avatar title={tM?.name} />
                <span style={{ display: 'flex', flexDirection: 'column' }}>
                  <span
                    className="sync-wapp-groups-list-item-name comms-font-size-medium"
                    style={{ ...theme.fontConfig.regular }}
                  >
                    {tM?.name}
                  </span>
                  <span
                    className="sync-wapp-groups-list-item-name comms-font-size-regular"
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
          className="sync-wapp-groups-heading comms-font-size-small"
          style={{ ...theme.fontConfig.regular }}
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
              >
                <Avatar title={tM?.name} />
                <span style={{ display: 'flex', flexDirection: 'column' }}>
                  <span
                    className="sync-wapp-groups-list-item-name comms-font-size-medium"
                    style={{ ...theme.fontConfig.regular }}
                  >
                    {tM?.name}
                  </span>
                  <span
                    className="sync-wapp-groups-list-item-name comms-font-size-regular"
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
          className="sync-wapp-groups-heading"
          style={{ ...theme.fontConfig.regular }}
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
              >
                <Avatar title={sM?.name} />
                <span style={{ display: 'flex', flexDirection: 'column' }}>
                  <span
                    className="sync-wapp-groups-list-item-name comms-font-size-medium"
                    style={{ ...theme.fontConfig.regular }}
                  >
                    {sM?.name}
                  </span>
                  <span
                    className="sync-wapp-groups-list-item-name comms-font-size-regular"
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
