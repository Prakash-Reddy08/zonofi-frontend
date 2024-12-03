import React, { useState } from 'react';
import { Input, InputAdornment } from '@mui/material';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { Toast } from '@zonofi/seller-design-system';
import {
  useAppSelector,
  getCurrentChannel,
  useAddChannelMemberMutation,
  getWorkspaceId,
  getUser,
  IssueRole,
  getUserData,
  ChannelTeamMember,
} from '@zonofi/seller-rtk-store';
import { Avatar } from '@zonofi/shared';
// eslint-disable-next-line @nx/enforce-module-boundaries
import AssignTeamMember from 'libs/communication/channels-stack/src/lib/assign-tem-member-role/assign-team-member-role';

const HeaderAssignTeamMember: React.FC = () => {
  const channel = useAppSelector(getCurrentChannel);
  const { teamMembers } = channel;

  const workspaceId = useAppSelector(getWorkspaceId);
  const [updateChannelMemberRole, updateChannelMemberRoleResponse] =
    useAddChannelMemberMutation();
  const userId = useAppSelector(getUser).id;
  const inviteId = useAppSelector(getUserData)?.inviteId;
  const [toast, setToast] = useState(false);
  const [toastMsg, setToastMsg] = useState({ title: '', description: '' });
  const [teamMemberSearch, setTeamMemberSearch] = useState('');
  const [filterTeamMember, setFilterTeamMember] = useState(teamMembers);
  const filterAssigned = filterTeamMember?.filter(
    (eachFilterAssigned) => eachFilterAssigned?.issueRole === IssueRole.ASSIGNED
  );
  const fiterWatcher = filterTeamMember?.filter(
    (eachFilterWatcher) => eachFilterWatcher?.issueRole === IssueRole.WATCHER
  );
  const unassignMemberToChannel = (teamMemberInvite: string, name: string) => {
    updateChannelMemberRole({
      channelId: channel.id,
      workspaceId: workspaceId,
      userId: userId,
      customerIds: [],
      showToast: true,
      members: [
        {
          id: teamMemberInvite,
          issueRole: IssueRole.WATCHER,
        },
      ],
      inviteId,
      sellerWorkspaceId: workspaceId,
    });
    setToast(true);
    setToastMsg({
      title: 'watcher Successfully',
      description: `${name} can now respond to the messages for this Thread`,
    });
  };

  const assignMemberToChannel = (teamMemberInvite: string, name: string) => {
    updateChannelMemberRole({
      channelId: channel.id,
      workspaceId: workspaceId,
      userId: userId,
      customerIds: [],
      showToast: true,
      members: [
        {
          id: teamMemberInvite,
          issueRole: IssueRole.ASSIGNED,
        },
      ],
      inviteId,
      sellerWorkspaceId: workspaceId,
    });
    setToast(true);
    setToastMsg({
      title: 'Assigned Successfully',
      description: `${name} can now respond to the messages for this issue`,
    });
  };
  const getStringRole = (role) => {
    switch (role) {
      case 'ADMIN':
        return 'Admin';
      case 'editor':
        return 'Content Editor';
      case 'viewer':
        return 'Viewer';
      case 'guest':
        return 'Guest User';
      default:
        return '';
    }
  };

  const searchTeamMember: (x: ChannelTeamMember) => boolean = (x) =>
    (x?.employeeName
      ?.toLowerCase()
      ?.includes(teamMemberSearch?.toLowerCase()?.replace(/\s/g, '') || '') ??
      false) ||
    (x?.mobile
      ?.toLowerCase()
      ?.includes(teamMemberSearch?.toLowerCase()?.replace(/\s/g, '') || '') ??
      false);

  React.useEffect(() => {
    const filteredData = teamMembers?.filter((x) => searchTeamMember(x));
    setFilterTeamMember(filteredData as ChannelTeamMember[]);
  }, [teamMemberSearch, teamMembers]);

  React.useEffect(() => {
    if (toast) {
      setTimeout(() => setToast(false), 3000);
    }
  }, [toast]);

  const filterSearchOption = teamMemberSearch.length
    ? filterTeamMember
    : fiterWatcher;

  return (
    <div>
      <div>
        <Input
          disableUnderline
          style={{
            display: 'flex',
            justifyContent: 'center',
            flex: 1,
            margin: '10px 12px 10px 0px',
            width: 'auto',
            border: '1px solid #D9D9D9',
            borderRadius: 6,
            outline: 'none',
            fontFamily: 'Segoe-UI',
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#D9D9D9'; // Keeps the border color the same on focus
          }}
          onBlur={(e) => {
            const parentElement = e.target.parentNode as HTMLElement;
            if (parentElement) {
              parentElement.style.borderColor = '#D9D9D9'; // Restores border color on blur
            }
          }}
          onChange={(e) => {
            setTeamMemberSearch(e.target.value);
          }}
          value={teamMemberSearch}
          className="comms-font-size-regular"
          placeholder="Search"
          inputProps={{ style: { height: '32px', padding: 0 } }}
          startAdornment={
            <InputAdornment
              position="end"
              style={{
                marginLeft: 10,
                marginRight: 10,
                cursor: 'pointer',
                fontFamily: 'Segoe-UI-SemiBold',
              }}
            >
              <COMMS_SVGS.Search color="#808285" />
            </InputAdornment>
          }
          endAdornment={
            teamMemberSearch.length > 0 && (
              <InputAdornment
                position="end"
                style={{ marginRight: 10, cursor: 'pointer' }}
                onClick={() => {
                  setTeamMemberSearch('');
                }}
              >
                <COMMS_SVGS.CloseCross color="#808285" width={13} height={13} />{' '}
                {/* Add your Close icon here */}
              </InputAdornment>
            )
          }
        />
        {!teamMemberSearch.length && (
          <p
            style={{
              fontFamily: 'Segoe-UI',
              fontWeight: 400,
              color: '#595959',
              fontSize: 12,
            }}
          >
            Assigned
          </p>
        )}
        <div style={{ height: 359, overflow: 'scroll' }}>
          {!teamMemberSearch.length && (
            <div>
              {filterAssigned?.length > 0 ? (
                <div>
                  {filterAssigned?.map((eachAssigned, index) => (
                    <div
                      key={index}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: 9,
                        alignContent: 'center',
                        fontFamily: 'Segoe-UI',
                        paddingRight: 4,
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          gap: 5,
                          justifyContent: 'center',
                          alignContent: 'center',
                          alignItems: 'center',
                          color: '#000000',
                        }}
                      >
                        <span style={{ marginTop: 4, marginRight: 4 }}>
                          <Avatar
                            size={25}
                            cfa={true}
                            title={eachAssigned?.employeeName}
                          />
                        </span>

                        <div>
                          <span
                            style={{
                              fontSize: '14px',
                              fontWeight: 500,
                              color: '#000000',
                              fontFamily: 'Segoe-UI',
                            }}
                          >
                            {eachAssigned?.employeeName}
                          </span>
                          <div
                            style={{
                              fontSize: '12px',
                              fontWeight: 400,
                              color: '#000000',
                              fontFamily: 'Segoe-UI',
                            }}
                          >
                            {getStringRole(eachAssigned?.role)}
                          </div>
                        </div>
                      </div>
                      <AssignTeamMember
                        updateChannelMemberRoleRes={
                          updateChannelMemberRoleResponse
                        }
                        eachItemRes={eachAssigned}
                        unassignMemberToChannel={unassignMemberToChannel}
                        assignMemberToChannel={assignMemberToChannel}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  style={{
                    fontSize: '14px',
                    fontWeight: 400,
                    textAlign: 'center',
                    fontFamily: 'Segoe-UI',
                  }}
                >
                  No Data Found
                </div>
              )}
            </div>
          )}
          <p
            style={{
              fontFamily: 'Segoe-UI',
              fontWeight: 400,
              color: '#595959',
              fontSize: 12,
            }}
          >
            All Members
          </p>

          {filterSearchOption?.length > 0 ? (
            <div>
              {filterSearchOption?.map((item, index) => {
                return (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: 9,
                      alignContent: 'center',
                      fontFamily: 'Segoe-UI',
                      paddingRight: 4,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        gap: 5,
                        justifyContent: 'center',
                        alignContent: 'center',
                        alignItems: 'center',
                        color: '#000000',
                      }}
                    >
                      <span style={{ marginTop: 4 }}>
                        <Avatar
                          size={25}
                          cfa={true}
                          title={item?.employeeName}
                        />
                      </span>

                      <div>
                        <span
                          style={{
                            fontSize: '14px',
                            fontWeight: 500,
                            color: '#000000',
                            fontFamily: 'Segoe-UI',
                          }}
                        >
                          {item?.employeeName}
                        </span>
                        <div
                          style={{
                            fontSize: '14px',
                            fontWeight: 400,
                            color: '#000000',
                            fontFamily: 'Segoe-UI',
                          }}
                        >
                          {getStringRole(item?.role)}
                        </div>
                      </div>
                    </div>

                    <AssignTeamMember
                      updateChannelMemberRoleRes={
                        updateChannelMemberRoleResponse
                      }
                      eachItemRes={item}
                      unassignMemberToChannel={unassignMemberToChannel}
                      assignMemberToChannel={assignMemberToChannel}
                    />
                  </div>
                );
              })}
            </div>
          ) : (
            <div
              style={{
                fontSize: '14px',
                fontWeight: 400,
                textAlign: 'center',
                fontFamily: 'Segoe-UI',
              }}
            >
              No Data Found
            </div>
          )}
        </div>
      </div>
      {/* <Toast
        open={toast}
        setToast={() => setToast(false)}
        showButton={false}
        title={toastMsg?.title}
        description={toastMsg?.description}
      /> */}
    </div>
  );
};

export default HeaderAssignTeamMember;
