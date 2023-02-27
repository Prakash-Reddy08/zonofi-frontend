import { SVGS, TabNavigator } from '@zonofi/commerce-design-system';
import {
  CreateDivision,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  colors,
  ErrorVariants,
  fontConfig,
  Strings,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import Drawer from 'react-modern-drawer';
import 'react-modern-drawer/dist/index.css';
import { Modal, StyleSheet, Text, View } from 'react-native';
import { Divider } from 'react-native-paper';
import CfaDetails from '../cfa-details/cfa-details';
import CustomerList, { CustomerData } from '../customer-list/customer-list';
import DivisionDetails from '../division-details/division-details';
import DrawerHeader from '../drawer-header/drawer-header';
import DrawerTab from '../drawer-tab/drawer-tab';
import SearchModal from '../search-modal/search-modal';
import TeamMemberList, {
  TeamMemberData,
} from '../team-member-list/team-member-list';

/* eslint-disable-next-line */
export interface DivisionDetailsDrawerProps {
  open: boolean;
  onClose: () => void;
  divisionId: string;
}

const emptyState: CreateDivision = {
  workspaceId: '',
  name: '',
  code: '',
};

export const DivisionDetailsDrawer: React.FC<DivisionDetailsDrawerProps> = ({
  open,
  onClose,
  divisionId,
}) => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [editable, setEditable] = useState(false);
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails)?.sellerId;
  const [details, setDetails] = useState<CreateDivision>(emptyState);
  const [customerData, setCustomersData] = useState<CustomerData[]>([]);
  const [teamMemberData, setTeamMemberData] = useState<TeamMemberData[]>([]);
  const [openModal, setOpenModal] = useState(false);
  const [fetch, response] = useLazyGetDivisionsQuery();

  useEffect(() => {
    if (!_.isEmpty(divisionId)) {
      if (selectedTab === 0) {
        fetch({ workspaceId: workspaceId, id: divisionId });
        // } else if (selectedTab === 1) {
        //   fetchDivisionCustomers({
        //     workspaceId: workspaceId,
        //     fullFillmentLocationId: divisionId,
        //   });
        // } else if (selectedTab === 2) {
        //   fetchCfaTeamMembers({
        //     workspaceId: workspaceId,
        //     fullFillmentLocationId: divisionId,
        //   });
      }
    }
  }, [divisionId, selectedTab, workspaceId, openModal]);

  useEffect(() => {
    if (response.isSuccess && response.data) {
      setDetails({
        workspaceId: response.data[0].workspaceId,
        name: response.data[0].name,
        code: response.data[0].code,
        id: response.data[0].id,
      });
    }
  }, [response]);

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
          icon={focus ? <img src={SVGS.FileGreen} /> : <img src={SVGS.File} />}
        />
      ),
      tabView: (
        <DivisionDetails
          editable={editable}
          divisionId={divisionId}
          details={details}
          updateDetails={setDetails}
        />
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Customers"
          icon={
            focus ? (
              <img src={SVGS.UserOutlineGreen} />
            ) : (
              <img src={SVGS.UserOutline} />
            )
          }
        />
      ),
      tabView: <CustomerList data={customerData} isLoading={false} />,
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Team Members"
          icon={
            focus ? <img src={SVGS.AtSignGreen} /> : <img src={SVGS.AtSign} />
          }
        />
      ),
      tabView: <TeamMemberList data={teamMemberData} isLoading={false} />,
    },
  ];

  const getButtonDetails = () => {
    switch (selectedTab) {
      case 0:
        if (editable) {
          return {
            buttonText: 'Save Changes',
            onPress: onSave,
          };
        } else {
          return {
            buttonText: 'Edit Details',
            onPress: () => setEditable(true),
          };
        }
      case 1:
        return {
          buttonText: 'Add Customer',
          onPress: () => setOpenModal(true),
        };
      case 2:
        return {
          buttonText: 'Add Team Member',
          onPress: () => setOpenModal(true),
        };
      default:
        return {
          buttonText: '',
          onPress: () => {},
        };
    }
  };

  const onSave = () => {
    if (!_.isEmpty(divisionId)) {
    } else {
    }
    setEditable(false);
  };

  const onSubmit = (id: string) => {};

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={closeDrawer}
        direction="right"
        style={styles.drawer}
      >
        <DrawerHeader
          header={Strings.CFA}
          subHeader={!_.isEmpty(divisionId) ? '' : ''}
          onClose={closeDrawer}
        />
        <View style={styles.container}>
          <View>
            {!_.isEmpty(divisionId) ? (
              <TabNavigator
                TabList={tabs}
                setSelectedTab={setSelectedTab}
                separator={<Divider style={styles.divider} />}
              />
            ) : (
              <View>
                <Text
                  style={{
                    ...fontConfig.default.regular,
                    fontSize: 14,
                    color: colors.manatee.color,
                    paddingHorizontal: '2%',
                    paddingVertical: '1%',
                  }}
                >
                  Division Information
                </Text>
                <DivisionDetails
                  editable={true}
                  divisionId={divisionId}
                  details={details}
                  updateDetails={setDetails}
                />
              </View>
            )}
          </View>
        </View>
        <View style={styles.button}>
          <Button
            variant={'gradient'}
            text={getButtonDetails().buttonText}
            onPress={getButtonDetails().onPress}
            gradientColors={Object.values(colors.blueGreenLinearGradient)}
            textStyle={styles.buttonText}
          />
        </View>
      </Drawer>
      <SearchModal
        openModal={openModal}
        onClose={() => setOpenModal(false)}
        variant={selectedTab === 1 ? 'customer' : 'team-member'}
        onSubmit={onSubmit}
      />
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
    paddingVertical: '2%',
    justifyContent: 'space-between',
    height: '78%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: '1%',
  },
  heading: {
    ...fontConfig.default.regular,
    fontSize: 20,
    color: colors.white.color,
  },
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: { paddingHorizontal: '2%', paddingVertical: '1%' },
  divider: {
    backgroundColor: colors.davysGrey.primary,
    height: 1,
    marginVertical: 20,
  },
});

export default DivisionDetailsDrawer;
