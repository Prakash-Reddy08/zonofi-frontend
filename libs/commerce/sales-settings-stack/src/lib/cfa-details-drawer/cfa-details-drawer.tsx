import { SVGS, DrawerHeader } from '@zonofi/commerce-design-system';
import {
  CfaUpdateRequest,
  dispatch,
  getPrincipalWorkspaceDetails,
  showToast,
  useAppSelector,
  useAssignCustomerToCfaAndDivisionMutation,
  useAssignTeamMemberToCfaMutation,
  useCreateCfaMutation,
  useLazyGetCfaAndDivisionCustomersQuery,
  useLazyGetCfaTeamMembersQuery,
  useLazyGetLocationDetailsByIdQuery,
  useUpdateCfaMutation,
  ErrorVariants,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  colors,
  fontConfig,
  TabNavigator,
  DrawerTab,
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
import CustomerModal, { selected } from '../customer-modal/customer-modal';
import SearchModal from '../search-modal/search-modal';

import TeamMemberList, {
  TeamMemberData,
} from '../team-member-list/team-member-list';

/* eslint-disable-next-line */
export interface CfaDetailsDrawerProps {
  open: boolean;
  onClose: () => void;
  locationId: string;
  cfaCode: string;
}

const emptyState: CfaUpdateRequest = {
  fulfillmentLocationCode: '',
  fulfillmentAddress: '',
  GSTNumber: '',
  postalCode: '',
  businessPan: '',
  stateId: '',
  supplierName: '',
  country: '',
  workspaceId: '',
};

export const CfaDetailsDrawer: React.FC<CfaDetailsDrawerProps> = ({
  open,
  onClose,
  locationId,
  cfaCode,
}) => {
  const [editable, setEditable] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);
  const [openModal, setOpenModal] = useState(false);
  const [fetch, response] = useLazyGetLocationDetailsByIdQuery();
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails)?.sellerId;
  const [details, setDetails] = useState<CfaUpdateRequest>(emptyState);
  const [update, updateResponse] = useUpdateCfaMutation();
  const [create, createResponse] = useCreateCfaMutation();
  const [fetchCfaAndDivisionCustomers, cfaAndDivisionCustomers] =
    useLazyGetCfaAndDivisionCustomersQuery();
  const [fetchCfaTeamMembers, cfaTeamMembers] = useLazyGetCfaTeamMembersQuery();
  const [customerData, setCustomersData] = useState<CustomerData[]>([]);
  const [teamMemberData, setTeamMemberData] = useState<TeamMemberData[]>([]);
  const [customerId, setCustomerId] = useState('');
  const [openTMModal, setOpenTMModal] = useState(false);

  const [
    assignCustomerToCfaAndDivision,
    assignCustomerToCfaAndDivisionResponse,
  ] = useAssignCustomerToCfaAndDivisionMutation();
  const [assignTeamMember, assignTeamMemberResponse] =
    useAssignTeamMemberToCfaMutation();

  const closeDrawer = () => {
    setSelectedTab(0);
    onClose();
  };

  useEffect(() => {
    if (_.isEmpty(locationId)) {
      setEditable(true);
    } else {
      setEditable(false);
    }
  }, [locationId]);

  useEffect(() => {
    if (!_.isEmpty(locationId)) {
      if (selectedTab === 0) {
        fetch({ cfaId: locationId, workspaceId: workspaceId });
      } else if (selectedTab === 1) {
        fetchCfaAndDivisionCustomers({
          workspaceId: workspaceId,
          fullFillmentLocationId: locationId,
        });
      } else if (selectedTab === 2) {
        fetchCfaTeamMembers({
          workspaceId: workspaceId,
          fullFillmentLocationId: locationId,
        });
      }
    }
  }, [locationId, selectedTab, workspaceId, openModal]);

  useEffect(() => {
    if (response.isSuccess && response.data) {
      setDetails({
        fulfillmentLocationId: response.data.cfa.id,
        fulfillmentLocationCode: response.data.cfa.fulfillmentLocationCode,
        fulfillmentAddress: response.data.cfa.fulfillmentAddress,
        GSTNumber: response.data.cfa.GSTNumber,
        postalCode: response.data.cfa.postalCode,
        businessPan: response.data.cfa.businessPan,
        stateId: response.data.cfa.stateId,
        supplierName: response.data.cfa.supplierName,
        country: response.data.cfa.country,
        workspaceId: response.data.cfa.workspaceId,
      });
    }
  }, [response]);

  useEffect(() => {
    if (cfaAndDivisionCustomers.isSuccess && cfaAndDivisionCustomers.data) {
      setCustomersData(
        cfaAndDivisionCustomers.data.customers?.map((x, i) => {
          return {
            id: x.id ?? `${i}`,
            customerCode: x.customerDetails.distributorCode ?? '-',
            customerName: x.customerDetails.companyName ?? '-',
            mobile: x.phone ?? '',
            divisions: x.divisions.map((y) => ({ id: y.id, name: y.name })),
          };
        })
      );
    }
  }, [cfaAndDivisionCustomers]);

  useEffect(() => {
    if (cfaTeamMembers.isSuccess && cfaTeamMembers.data) {
      setTeamMemberData(
        cfaTeamMembers.data?.map((x) => {
          return {
            id: x.teamMemberId,
            teamMemberName: x.teamMemberName ?? '-',
            teamMemberCode: '-',
            role: x.userType ?? '-',
          };
        })
      );
    }
  }, [cfaTeamMembers]);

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
        <CfaDetails
          editable={editable}
          locationId={locationId}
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
      tabView: (
        <CustomerList
          data={customerData}
          locationId={locationId}
          variant={'cfa'}
          fetchCustomers={() =>
            fetchCfaAndDivisionCustomers({
              workspaceId: workspaceId,
              fullFillmentLocationId: locationId,
            })
          }
          isLoading={cfaAndDivisionCustomers?.isFetching}
        />
      ),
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
      tabView: (
        <TeamMemberList
          data={teamMemberData}
          isLoading={cfaTeamMembers?.isFetching}
        />
      ),
    },
  ];

  const onSave = () => {
    //   if (!_.isEmpty(locationId)) {
    //     update(details);
    //   } else {
    //     create({ ...details, workspaceId: workspaceId });
    //   }
    //   setEditable(false);
  };

  useEffect(() => {
    if (updateResponse?.isSuccess) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'CFA details updated successfully',
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
      closeDrawer();
      setDetails(emptyState);
    } else if (updateResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: response.error.data.message,
          responseStatus: 'ERROR',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [updateResponse]);

  useEffect(() => {
    if (createResponse?.isSuccess) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'CFA created successfully',
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
      closeDrawer();
      setDetails(emptyState);
    } else if (createResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: 'Error creating CFA',
          responseStatus: 'ERROR',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [createResponse]);

  const onSubmit = (listItem: selected) => {
    if (selectedTab === 1) {
      assignCustomerToCfaAndDivision({
        workspaceId: workspaceId,
        customerIds: [listItem.customerId],
        divisionCodes: listItem.divisionIds,
        cfaCode,
      });
    }
  };

  const onSubmitTM = (ids: any) => {
    if (selectedTab === 2) {
      assignTeamMember({
        workspaceId: workspaceId,
        fulfillmentLocationId: locationId,
        teamMemberId: ids,
        isDefault: true,
      });
    }
  };

  useEffect(() => {
    if (
      selectedTab === 1 &&
      assignCustomerToCfaAndDivisionResponse.isSuccess &&
      assignCustomerToCfaAndDivisionResponse.data
    ) {
      setOpenModal(false);
    }
    if (assignCustomerToCfaAndDivisionResponse.isSuccess) {
      fetchCfaAndDivisionCustomers({
        workspaceId: workspaceId,
        fullFillmentLocationId: locationId,
      });
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Customer created successfully',
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
      onClose();
    } else if (assignCustomerToCfaAndDivisionResponse?.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Error creating customer',
          responseStatus: 'ERROR',
          type: ErrorVariants.WARNING,
        })
      );
      onClose();
    }
  }, [assignCustomerToCfaAndDivisionResponse]);

  useEffect(() => {
    if (
      selectedTab === 2 &&
      assignTeamMemberResponse.isSuccess &&
      assignTeamMemberResponse.data
    ) {
      setOpenTMModal(false);
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Team member created successfully',
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
      onClose();
    } else if (assignTeamMemberResponse?.isError) {
      setOpenTMModal(false);
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Error creating team member',
          responseStatus: 'ERROR',
          type: ErrorVariants.WARNING,
        })
      );
      onClose();
    }
  }, [assignTeamMemberResponse]);

  const getButtonDetails = () => {
    switch (selectedTab) {
      case 0:
        if (editable) {
          if (!_.isEmpty(locationId)) {
            return {
              buttonText: 'Save Changes',
              onPress: onSave,
            };
          } else {
            return {
              buttonText: 'Create CFA',
              onPress: onSave,
            };
          }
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
          onPress: () => setOpenTMModal(true),
        };
      default:
        return {
          buttonText: '',
          onPress: () => {},
        };
    }
  };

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
          subHeader={
            !_.isEmpty(locationId) ? details?.fulfillmentLocationCode : ''
          }
          onClose={closeDrawer}
        />
        <View style={styles.container}>
          <View>
            {!_.isEmpty(locationId) ? (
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
                  CFA Information
                </Text>
                <CfaDetails
                  editable={true}
                  locationId={locationId}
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
        openModal={openTMModal}
        onClose={() => setOpenTMModal(false)}
        variant={'team-member'}
        onSubmit={onSubmitTM}
        multiSelect={false}
      />
      <CustomerModal
        openModal={openModal}
        onClose={() => setOpenModal(false)}
        onSubmit={onSubmit}
        locationId={locationId}
      />
    </Modal>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  drawer: {
    width: '35%',
    minWidth: 550,
    backgroundColor: colors.darkGunmetal.color,
    borderColor: colors.onyx.color,
  },
  container: {
    paddingHorizontal: '3%',
    paddingVertical: '1%',
    justifyContent: 'space-between',
    height: '80%',
  },
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: { paddingHorizontal: '2%', paddingVertical: '1%', marginTop: -14 },
  divider: {
    backgroundColor: colors.davysGrey.primary,
    height: 1,
    marginVertical: 20,
  },
});

export default CfaDetailsDrawer;
