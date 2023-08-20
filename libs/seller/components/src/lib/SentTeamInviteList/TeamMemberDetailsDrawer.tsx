import {
  DrawerHeader,
  DrawerTab,
  SVGS,
  TabNavigator,
} from '@zonofi/commerce-design-system';
import {
  colors,
  ErrorVariants,
  fontConfig,
  Strings,
  ThemeContext,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import Drawer from 'react-modern-drawer';
import 'react-modern-drawer/dist/index.css';
import { Modal, StyleSheet } from 'react-native';
import { TeamMember } from '@zonofi/seller-rtk-store';
import { TeamMembersDetails } from './TeamMemberDetails';
import { Divisions } from './Divisions';
import { RolesAndAccess } from './RolesAndAccess';

const divisions = [
  {
    id: '1',
    name: 'Medicine',
  },
  {
    id: '2',
    name: 'Skin Care',
  },
  {
    id: '3',
    name: 'Treatments',
  },
  {
    id: '4',
    name: 'Fitness',
  },
  {
    id: '5',
    name: 'Surgical',
  },
  {
    id: '6',
    name: 'Covid',
  },
  {
    id: '7',
    name: 'Mom & Baby',
  },
  {
    id: '8',
    name: 'Ayurvedic',
  },
  {
    id: '9',
    name: 'Diabetes',
  },
  {
    id: '10',
    name: 'Eye Care',
  },
  {
    id: '11',
    name: 'Dental',
  },
];
export interface TeamMemberDetailsDrawerProps {
  open: boolean;
  onClose: () => void;
  teamMember: TeamMember;
}

export const TeamMemberDetailsDrawer: React.FC<
  TeamMemberDetailsDrawerProps
> = ({ open, onClose, teamMember }) => {
  const [selectedTab, setSelectedTab] = useState(0);

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const closeDrawer = () => {
    setSelectedTab(0);
    onClose();
  };
  console.log('id47', teamMember?.teamMemberRole[0])
  const tabs = [
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Details"
          width={45}
          icon={focus ? <img src={SVGS.FileGreen} /> : <SVGS.FileIcon />}
        />
      ),
      tabView: <TeamMembersDetails teamMember={teamMember} />,
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Divisions"
          width={62}
          icon={
            focus ? <img src={SVGS.DivisionActive} /> : <SVGS.DivisionsIcon />
          }
        />
      ),
      tabView: <Divisions divisions={divisions} />,
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Roles and Access"
          marginLeft={-24}
          icon={
            focus ? (
              <img src={SVGS.UserAccessActive} />
            ) : (
              <SVGS.UserAccessIcon />
            )
          }
          width={123}
        />
      ),
      tabView: (
        <RolesAndAccess roleId={teamMember?.teamMemberRole[0]?.id ?? ''} />
      ),
    },
  ];

  useEffect(() => {
    //   if (createOrUpdateResponse?.isSuccess) {
    //     dispatch(
    //       showToast({
    //         canDisplay: true,
    //         message: !_.isEmpty(TeamMemberId)
    //           ? 'TeamMember updated successfully'
    //           : 'TeamMember created successfully',
    //         responseStatus: 'SUCCESS',
    //         type: ErrorVariants.SUCCESS,
    //       })
    //     );
    //     closeDrawer();
    //     setDetails(emptyState);
    //   } else if (createOrUpdateResponse.isError) {
    //     dispatch(
    //       showToast({
    //         canDisplay: true,
    //         //@ts-ignore
    //         message: !_.isEmpty(TeamMemberId)
    //           ? 'Error updating TeamMember'
    //           : 'Error creating TeamMember',
    //         responseStatus: 'ERROR',
    //         type: ErrorVariants.DANGER,
    //       })
    //     );
    //   }
  }, []);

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
        <TabNavigator TabList={tabs} setSelectedTab={setSelectedTab} />
      </Drawer>
    </Modal>
  );
};

const styles = StyleSheet.create({
  drawer: {
    width: '35%',
    backgroundColor: colors.darkGunmetal.color,
    borderColor: colors.onyx.color,
  },
  container: {
    paddingHorizontal: '3%',
    paddingVertical: '1%',
    justifyContent: 'space-between',
    height: '75%',
  },
  divider: {
    backgroundColor: colors.davysGrey.primary,
    height: 1,
    marginVertical: 20,
  },
  image: {
    height: 16,
    width: 16,
  },
});

export default TeamMemberDetailsDrawer;
