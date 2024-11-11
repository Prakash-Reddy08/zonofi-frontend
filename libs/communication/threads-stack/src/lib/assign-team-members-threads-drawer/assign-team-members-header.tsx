import React, { useContext } from 'react';
import { Input, InputAdornment, Skeleton } from '@mui/material';
import { ThemeContext } from '@zonofi/shared';
import { Avatar } from '../avatar/avatar';
import _ from 'lodash';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';

export interface SelectedTeamMemberAssignCustomer {
  name: string;
  customerCount: number;
}
export const AssignTeamMembersHeader: React.FC<{
  isLoading: boolean;

  selectedTeamMember: SelectedTeamMemberAssignCustomer;
  teamMemberCount: number;
  customerSearchText: string;
  setCustomerSearchText: (val: string) => void;
}> = ({
  isLoading,
  selectedTeamMember,
  teamMemberCount,
  customerSearchText,
  setCustomerSearchText,
}) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="assign-team-member-main-header">
      <div className="assign-team-member-list-header">
        <span
          className="assign-team-member-list-header-text comms-font-size-medium"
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
                ...theme.fontConfig.semiBold,
              }}
            >
              Your Team members
              <span
                className="comms-font-size-small"
                style={{ color: '#758195', ...theme.fontConfig.regular }}
              >
                Select a team member to view customers
              </span>
            </span>
          )}
        </span>
      </div>
      <div className="assign-team-member-details-header">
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
            <div className="assign-team-member-details-title">
              {!_.isEmpty(selectedTeamMember?.name) && (
                <>
                  <Avatar title={selectedTeamMember?.name} />
                  <div className="assign-team-member-details-title-name">
                    <span
                      className="comms-font-size-medium"
                      style={{
                        ...theme.fontConfig.regular,
                      }}
                    >
                      {selectedTeamMember?.name}
                    </span>
                    <div
                      className="assign-team-member-details-title-status comms-font-size-small"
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
            <div>
              <div>
                <Input
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      e.preventDefault();
                      setCustomerSearchText('');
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
                  value={customerSearchText}
                  onChange={(e) => {
                    setCustomerSearchText(e.target.value);
                  }}
                  sx={{ ...theme.fontConfig.regular, color: '#808285' }}
                  placeholder="Search"
                  startAdornment={
                    <InputAdornment
                      position="end"
                      style={{
                        marginLeft: 10,
                        marginRight: 10,
                        cursor: 'pointer',
                      }}
                    >
                      <COMMS_SVGS.Search color="#808285" />
                    </InputAdornment>
                  }
                  endAdornment={
                    <InputAdornment
                      onClick={() => {
                        setCustomerSearchText('');
                      }}
                      position="end"
                      style={{
                        marginLeft: 10,
                        marginRight: 15,
                        cursor: 'pointer',
                      }}
                    >
                      {customerSearchText?.length !== 0 ? (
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
            </div>
          </>
        )}
      </div>
    </div>
  );
};
