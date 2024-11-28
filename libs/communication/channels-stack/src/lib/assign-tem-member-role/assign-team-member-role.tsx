import React, { useState, useContext } from 'react';
import { IssueRole } from '@zonofi/seller-rtk-store';
import { ThemeContext, CustomPopUp } from '@zonofi/shared';
import { SHARED_SVGS } from '@zonofi/shared';

import { COMMS_SVGS } from '@zonofi/communication-chats-stack';

interface AssignTeamMemberProps {
  updateChannelMemberRoleRes: any; // Replace `any` with the appropriate type
  eachItemRes: any; // Replace `any` with the appropriate type
  assignMemberToChannel: any;
  unassignMemberToChannel: any;
}

const AssignTeamMember: React.FC<AssignTeamMemberProps> = ({
  updateChannelMemberRoleRes,
  eachItemRes,
  assignMemberToChannel,
  unassignMemberToChannel,
}) => {
  const { theme } = useContext(ThemeContext);
  const [assigned, setAssigned] = useState(false);
  // Determine the condition based on your requirements

  const condition =
    updateChannelMemberRoleRes?.isLoading &&
    updateChannelMemberRoleRes?.originalArgs?.members?.[0]?.id ===
      eachItemRes?.inviteId
      ? 'loading'
      : eachItemRes?.issueRole === IssueRole.ASSIGNED
      ? 'assigned'
      : 'unassigned';

  switch (condition) {
    case 'loading':
      return (
        <span
          style={{ ...theme.fontConfig.regular }}
          className="comms-font-size-regular"
        >
          Please wait...
        </span>
      );

    case 'assigned':
      return (
        <CustomPopUp
          open={assigned}
          onOpen={() => setAssigned(true)}
          onClose={() => setAssigned(false)}
          icon={
            <div>
              <span
                className="comms-font-size-regular"
                style={{
                  ...theme.fontConfig.semiBold,
                  cursor: 'pointer',
                  color: '#32A7EB',
                  display: 'flex',
                  padding: '6px 12px',
                  border: '2px solid transparent',
                  justifyContent: 'start',
                  width: 102,
                  height: 24,
                  alignItems: 'center',
                  gap: 4,
                  ...(assigned
                    ? {
                        // Conditional styles if assign is true
                        ...theme.fontConfig.semiBold,
                        cursor: 'pointer',
                        color: 'rgb(50, 200, 100)',
                        backgroundColor: 'rgb(235, 253, 240)',
                        borderRadius: 6,
                        border: '2px solid rgb(167, 245, 195)',
                      }
                    : {}),
                }}
                // onClick={() => assignMemberToChannel(item?.inviteId)}
                onClick={() => setAssigned(true)}
              >
                <img
                  src={SHARED_SVGS.CheckBoxGreenSVG}
                  className="customer-drawer-cfa-division-section-check-box"
                  alt=""
                />
                <span
                  style={{
                    marginRight: 4,
                    marginLeft: -1,
                    color: '#2ABB7F',
                    textAlign: 'center',
                    fontWeight: 600,
                    fontSize: 12,
                    fontFamily: 'Segoe-UI',
                  }}
                >
                  Assigned
                </span>
                {assigned && (
                  <img
                    src={SHARED_SVGS?.BlueArrowDown}
                    className="customer-drawer-cfa-division-section-check-box"
                    alt=""
                  />
                )}
              </span>
            </div>
          }
          content={
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
                width: '130px',
                height: '52px',
                backgroundColor: '#f8f9fa', // Light background for card effect
                borderRadius: 8, // Rounded corners
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)', // Subtle shadow for depth
                padding: '6px 12px',
                fontFamily: ' Segoe-UI-SemiBold',
                justifyContent: 'center',
                alignContent: 'center',

                fontWeight: 600,
                fontSize: 25,
              }}
            >
              <button
                className="customer-drawer-cfa-division-section-check-box"
                style={{
                  fontSize: 14,
                  display: 'flex',
                  paddingLeft: 46,
                  padding: '0px 4px',
                }}
                onClick={() =>
                  unassignMemberToChannel(
                    eachItemRes?.inviteId,
                    eachItemRes?.employeeName
                  )
                }
              >
                <img
                  src={SHARED_SVGS?.blackEyeSvg}
                  className="customer-drawer-cfa-division-section-check-box"
                  alt=""
                />
                Watcher
              </button>
            </div>
          }
          event={'hover'}
        />
      );

    case 'unassigned':
    default:
      return (
        <CustomPopUp
          open={assigned}
          onOpen={() => setAssigned(true)}
          onClose={() => setAssigned(false)}
          icon={
            <div>
              <span
                className="comms-font-size-regular"
                style={{
                  ...theme.fontConfig.semiBold,
                  cursor: 'pointer',
                  color: '#32A7EB',
                  display: 'flex',
                  padding: '6px 12px',
                  border: '2px solid transparent',
                  justifyContent: 'start',
                  width: 102,
                  height: 24,
                  alignItems: 'center',
                  gap: 4,
                  ...(assigned
                    ? {
                        // Conditional styles if assign is true
                        ...theme.fontConfig.semiBold,
                        cursor: 'pointer',
                        backgroundColor: '#EBF6FD',
                        borderRadius: 6,
                        border: '2px solid #A7D9F5',
                      }
                    : {}),
                }}
                // onClick={() => assignMemberToChannel(item?.inviteId)}
                onClick={() => setAssigned(true)}
              >
                <img
                  src={SHARED_SVGS?.EyeSvg}
                  className="customer-drawer-cfa-division-section-check-box"
                  alt=""
                />

                <span style={{ marginRight: 4 }}>Watcher</span>
                {assigned && (
                  <img
                    src={SHARED_SVGS?.BlueArrowDown}
                    className="customer-drawer-cfa-division-section-check-box"
                    alt=""
                  />
                )}
              </span>
            </div>
          }
          content={
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
                width: '130px',
                height: 52,
                backgroundColor: '#f8f9fa', // Light background for card effect
                borderRadius: 8, // Rounded corners
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)', // Subtle shadow for depth
                padding: '6px 12px',
                fontFamily: ' Segoe-UI-SemiBold',
                justifyContent: 'center',
                alignContent: 'center',

                fontWeight: 600,
                fontSize: 25,
              }}
            >
              <button
                className="customer-drawer-cfa-division-section-check-box"
                style={{
                  fontSize: 14,
                  display: 'flex',
                  paddingLeft: 46,
                  padding: '0px 4px',
                }}
                onClick={() => {
                  assignMemberToChannel(
                    eachItemRes?.inviteId,
                    eachItemRes?.employeeName
                  );
                  setAssigned(false);
                }}
              >
                <img
                  src={SHARED_SVGS.CheckBoxBlack}
                  className="customer-drawer-cfa-division-section-check-box"
                  alt=""
                />
                Assign
              </button>
            </div>
          }
          event={'hover'}
        />
      );
  }

  return <span>span data</span>;
};

export default AssignTeamMember;
