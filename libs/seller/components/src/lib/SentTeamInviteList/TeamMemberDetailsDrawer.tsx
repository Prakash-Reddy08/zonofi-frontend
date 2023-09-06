import {
  DrawerHeader,
  DrawerTab,
  TabNavigator,
} from '@zonofi/commerce-design-system';
import { Strings, ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext } from 'react';
import Drawer from 'react-modern-drawer';
import 'react-modern-drawer/dist/index.css';
import { Modal } from 'react-native';
import { TeamMember } from '@zonofi/seller-rtk-store';
import { TeamMembersDetails } from './TeamMemberDetails';
import { Divisions } from './Divisions';
import { CFA } from './CFA';
import { RolesAndAccess } from './RolesAndAccess';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { ToastObj } from './TeamInviteList';

export interface TeamMemberDetailsDrawerProps {
  open: boolean;
  onClose: () => void;
  teamMember: TeamMember;
  fetchTeams: () => void;
  selectedTab: number;
  setSelectedTab: React.Dispatch<React.SetStateAction<number>>;
  setToastMessage: React.Dispatch<React.SetStateAction<ToastObj>>;
  setToast: (val: boolean) => void;
}

export const TeamMemberDetailsDrawer: React.FC<
  TeamMemberDetailsDrawerProps
> = ({
  open,
  onClose,
  teamMember,
  fetchTeams,
  selectedTab,
  setSelectedTab,
  setToastMessage,
  setToast,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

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
          fetchTeams={fetchTeams}
          teamMember={teamMember}
          setToastMessage={setToastMessage}
          setToast={setToast}
          closeDrawer={() => {
            fetchTeams();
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
          setToastMessage={setToastMessage}
          setToast={setToast}
          closeDrawer={() => {
            fetchTeams();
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
            fetchTeams();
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
          TabList={tabsList}
          setSelectedTab={setSelectedTab}
          selectedTab={selectedTab}
        />
      </Drawer>
    </Modal>
  );
};

export default TeamMemberDetailsDrawer;
