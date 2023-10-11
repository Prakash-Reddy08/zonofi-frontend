import { TabNavigator } from './Tabnavigator';
import { DrawerHeader } from './DrawerHeader';
import { DrawerTab } from './DrawerTab';
import { Strings, ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext } from 'react';
import Drawer from 'react-modern-drawer';
import 'react-modern-drawer/dist/index.css';
import { Modal } from 'react-native';
import { TeamMember, UserType } from '@zonofi/seller-rtk-store';
import { TeamMembersDetails } from './TeamMemberDetails';
import { Divisions } from './Divisions';
import { CFA } from './CFA';
import { RolesAndAccess } from './RolesAndAccess';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { ToastObj } from './TeamInviteList';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

export interface TeamMemberDetailsDrawerProps {
  open: boolean;
  onClose: () => void;
  teamMember: TeamMember;
  selectedTab: number;
  setSelectedTab: React.Dispatch<React.SetStateAction<number>>;
  setToastMessage: React.Dispatch<React.SetStateAction<ToastObj>>;
  setToast: (val: boolean) => void;
  actionType: string;
}

enum ActionType {
  SUSPEND_ACCESS = 'Suspend Access',
  EDIT_DETAILS = 'Edit Details',
  DELETE_USER = 'Delete User',
  NONE = '',
}

export const TeamMemberDetailsDrawer: React.FC<
  TeamMemberDetailsDrawerProps
> = ({
  open,
  onClose,
  teamMember,
  selectedTab,
  setSelectedTab,
  setToastMessage,
  setToast,
  actionType,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const userType = useGetLoggedInUserType();

  const closeDrawer = () => {
    setSelectedTab(0);
    onClose();
  };

  const tabs = [
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Details"
          width={45}
          icon={focus ? <img src={Z_SVGS.FileGreen} /> : <Z_SVGS.FileIcon />}
        />
      ),
      tabView: (
        <TeamMembersDetails
          teamMember={teamMember}
          setToastMessage={setToastMessage}
          setToast={setToast}
          actionType={actionType}
          closeDrawer={() => {
            closeDrawer();
          }}
        />
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Divisions"
          width={62}
          icon={
            focus ? (
              <img src={Z_SVGS.DivisionActive} />
            ) : (
              <Z_SVGS.DivisionsIcon />
            )
          }
        />
      ),
      tabView: (
        <Divisions
          divisions={teamMember?.divisions}
          teamMemberId={teamMember?.id}
          inviteType={teamMember?.inviteType}
          setToastMessage={setToastMessage}
          setToast={setToast}
          closeDrawer={() => {
            closeDrawer();
          }}
        />
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Roles and Access"
          marginLeft={-24}
          icon={
            focus ? (
              <img src={Z_SVGS.UserAccessActive} />
            ) : (
              <Z_SVGS.UserAccessIcon />
            )
          }
          width={123}
        />
      ),
      tabView: (
        <RolesAndAccess
          roleIds={
            teamMember?.teamMemberRole?.length > 0
              ? teamMember?.teamMemberRole?.map((x) => x?.id)
              : []
          }
        />
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="CFA"
          width={62}
          icon={
            focus ? (
              <img src={Z_SVGS.DivisionActive} />
            ) : (
              <Z_SVGS.DivisionsIcon />
            )
          }
        />
      ),
      tabView: (
        <CFA
          teamMember={teamMember}
          setToastMessage={setToastMessage}
          setToast={setToast}
          closeDrawer={() => {
            closeDrawer();
          }}
        />
      ),
    },
  ];

  const tabsList =
    teamMember?.userType === 'CFA'
      ? [tabs[0], tabs[3], tabs[2]]
      : [tabs[0], tabs[1], tabs[2]];

  const filteredList =
    userType === 'distributor' || teamMember?.userType === UserType.MEMBER
      ? [tabs[0], tabs[2]]
      : tabsList;

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={closeDrawer}
        direction="right"
        style={{
          width: '35%',
          backgroundColor: theme.drawer.background,
          borderColor: theme.drawer.border,
        }}
      >
        <DrawerHeader
          header={Strings.TEAM_MEMBER_DETAILS}
          subHeader={''}
          onClose={closeDrawer}
        />
        <TabNavigator
          TabList={filteredList}
          setSelectedTab={setSelectedTab}
          selectedTab={selectedTab}
        />
      </Drawer>
    </Modal>
  );
};

export default TeamMemberDetailsDrawer;
