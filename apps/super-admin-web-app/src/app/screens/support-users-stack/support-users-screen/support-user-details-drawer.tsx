import { Button, Strings, ThemeContext, colors } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useState } from 'react';
import Drawer from 'react-modern-drawer';
import 'react-modern-drawer/dist/index.css';
import { Modal, ScrollView } from 'react-native';
import {
  TeamMember,
  UserType,
  getConfigByTableKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SupportUserDetails } from './support-user-details';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { ToastObj } from './supportUsersList';
import TabNavigator from './TabNavigator';
import DrawerHeader from './DrawerHeader';
import DrawerTab from './DrawerTab';
import { SupportUserAssignedCustomers } from './support-user-assigned-customers';

export interface SupportUserDetailsDrawerProps {
  teamInvitesList: any[];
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

export const SupportUserDetailsDrawer: React.FC<
  SupportUserDetailsDrawerProps
> = ({
  teamInvitesList,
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
  const [addNewCustomerModalOpen, setAddNewCustomerModalOpen] = useState(false);

  const closeDrawer = () => {
    setSelectedTab(0);
    onClose();
  };

  const columnConfig = useAppSelector(getConfigByTableKey('assignedCustomers'));

  const tabs = [
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Details"
          icon={focus ? <img src={Z_SVGS.FileGreen} /> : <Z_SVGS.FileIcon />}
        />
      ),
      tabView: (
        <ScrollView contentContainerStyle={{ justifyContent: 'space-between' }}>
          <SupportUserDetails
            teamMember={teamMember}
            setToastMessage={setToastMessage}
            setToast={setToast}
            actionType={actionType}
            closeDrawer={() => {
              closeDrawer();
            }}
          />
        </ScrollView>
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Assigned Customers"
          icon={focus ? <img src={Z_SVGS.PeopleGreen} /> : <Z_SVGS.People />}
        />
      ),
      tabView: (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <ScrollView style={{ height: '84vh' }} contentContainerStyle={{}}>
            <div>
              <SupportUserAssignedCustomers
                teamInvitesList={teamInvitesList}
                teamMember={teamMember}
                columnConfig={columnConfig}
                onClose={onClose}
                addNewCustomerModalOpen={addNewCustomerModalOpen}
                setAddNewCustomerModalOpen={(val) =>
                  setAddNewCustomerModalOpen(val)
                }
              />
            </div>
          </ScrollView>
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
              marginBottom: 16,
            }}
          >
            <Button
              variant={'plain'}
              text={' + Add New Customer'}
              onPress={() => {
                setAddNewCustomerModalOpen(true);
              }}
              // gradientColors={Object.values(theme.gradientButton)}
              plainColor={colors.white.color}
              textStyle={{
                ...theme.fontConfig.regular,
                color: '#4481B4',
                fontSize: 16,
                textAlign: 'center',
                alignItems: 'center',
              }}
              style={{
                borderRadius: 6,
                paddingVertical: 4,
                paddingHorizontal: 4,
              }}
            />
          </div>
        </div>
      ),
    },
  ];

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
          header={Strings.SUPPORT_USER_DETAILS}
          subHeader={''}
          onClose={closeDrawer}
        />
        <TabNavigator
          TabList={tabs}
          setSelectedTab={setSelectedTab}
          selectedTab={selectedTab}
        />
      </Drawer>
    </Modal>
  );
};

export default SupportUserDetailsDrawer;
