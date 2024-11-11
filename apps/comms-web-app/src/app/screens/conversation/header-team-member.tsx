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
  console.log(teamMembers, 'return the teamMemaber data');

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

  return (
    <div>
      <div>
        <Input
          style={{
            display: 'flex',
            justifyContent: 'center',
            flex: 1,
            margin: '10px 12px 10px 0px',
            width: 'auto',
            border: '1px solid #5281B0',
            borderRadius: 6,
            fontFamily: 'Segoe-UI',
          }}
          onChange={(e) => {
            setTeamMemberSearch(e.target.value);
          }}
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
        />
        <div>
          {teamMembers?.length > 0 ? (
            <div style={{ height: '300px', overflow: 'scroll' }}>
              {filterTeamMember?.map((item, index) => {
                return (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: 9,
                      alignContent: 'center',
                      fontFamily: 'Segoe-UI',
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
                          size={32}
                          
                          cfa={true}
                          title={item?.employeeName}
                        />
                      </span>

                      <div>
                        <span style={{ fontSize: '14px' }}>
                          {item?.employeeName}
                        </span>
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
            <span>No Data Found</span>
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
