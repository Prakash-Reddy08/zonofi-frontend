import React, { useContext } from 'react';
import { Skeleton } from '@mui/material';
import { ThemeContext } from '@zonofi/shared';
import { Avatar } from '../avatar/avatar';
import _ from 'lodash';

export interface SelectedTeamMemberAssignCustomer {
  name: string;
  customerCount: number;
}
export const AssignTeamMembersHeader: React.FC<{
  isLoading: boolean;

  selectedTeamMember: SelectedTeamMemberAssignCustomer;
  teamMemberCount: number;
}> = ({ isLoading, selectedTeamMember, teamMemberCount }) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="sync-wapp-groups-main-header">
      <div className="sync-wapp-groups-list-header">
        <span
          className="sync-wapp-groups-list-header-text comms-font-size-medium"
          style={{ ...theme.fontConfig.semiBold }}
        >
          {isLoading ? (
            <Skeleton
              animation="wave"
              variant="text"
              sx={{ fontSize: 14 }}
              width={60}
            />
          ) : (
            <span
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-start',
              }}
            >
              Your Team members
              {_.isEmpty(selectedTeamMember?.name) && (
                <span
                  className="comms-font-size-regular"
                  style={{ color: 'grey' }}
                >
                  Select a team member to view customers
                </span>
              )}
            </span>
          )}
        </span>
      </div>
      <div className="sync-wapp-groups-details-header">
        {isLoading ? (
          <div>
            <Skeleton
              animation="wave"
              variant="text"
              sx={{ fontSize: 14 }}
              width={90}
            />
            <Skeleton
              animation="wave"
              variant="text"
              sx={{ fontSize: 14 }}
              width={60}
            />
          </div>
        ) : (
          <>
            <div className="sync-wapp-groups-details-title">
              {!_.isEmpty(selectedTeamMember?.name) && (
                <>
                  <Avatar title={selectedTeamMember?.name} />
                  <div className="sync-wapp-groups-details-title-name">
                    <span
                      className="comms-font-size-medium"
                      style={{
                        ...theme.fontConfig.regular,
                      }}
                    >
                      {selectedTeamMember?.name}
                    </span>
                    <div
                      className="sync-wapp-groups-details-title-status comms-font-size-small"
                      style={{
                        ...theme.fontConfig.regular,
                      }}
                    >
                      {selectedTeamMember?.customerCount ? (
                        <span>{`${selectedTeamMember?.customerCount}  Customers`}</span>
                      ) : null}
                    </div>
                  </div>{' '}
                </>
              )}
            </div>
            <div></div>
          </>
        )}
      </div>
    </div>
  );
};
