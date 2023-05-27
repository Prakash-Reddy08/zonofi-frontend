import {
  SVGS,
  TabNavigator,
  DrawerTab,
  DrawerHeader,
} from '@zonofi/commerce-design-system';
import {
  AssignRequest,
  CfaUpdateRequest,
  CfaCustomerData,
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
} from '@zonofi/seller-rtk-store';
import {
  Button,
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
import { Modal, StyleSheet, Text, View } from 'react-native';
import { Divider } from 'react-native-paper';
import CfaCustomerList from '../cfa-customer-list/cfa-customer-list';
import CfaDetails from '../cfa-details/cfa-details';
// import CfaDetails from '../cfa-details/cfa-details';
// import CustomerList, { CustomerData } from '../customer-list/customer-list';
// import CustomerModal, { selected } from '../customer-modal/customer-modal';
// import SearchModal, { ListItem } from '../search-modal/search-modal';

// import TeamMemberList, {
//   TeamMemberData,
// } from '../team-member-list/team-member-list';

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
  city: {
    id: '',
    cityCode: '',
    name: '',
    isoCode: '',
  },
  state: {
    id: '',
    name: '',
    stateCode: '',
    isoCode: '',
    gstStatecode: '',
  },
  numberOfCustomers: 0,
  numberOfDivisions: 0,
};

export const CfaDetailsDrawer: React.FC<CfaDetailsDrawerProps> = ({
  open,
  onClose,
  locationId,
  cfaCode,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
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
  const [customerData, setCustomersData] = useState<CfaCustomerData[]>([]);
  // const [teamMemberData, setTeamMemberData] = useState<TeamMemberData[]>([]);
  const [customerId, setCustomerId] = useState('');
  const [openTMModal, setOpenTMModal] = useState(false);
  console.log(locationId, 'locationId');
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
        fetch(locationId);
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
    if (response?.isSuccess && response?.data) {
      setDetails({
        fulfillmentLocationId: response?.data?.cfa?.id,
        fulfillmentLocationCode: response?.data?.cfa?.fulfillmentLocationCode,
        fulfillmentAddress: response?.data?.cfa?.fulfillmentAddress,
        GSTNumber: response?.data?.cfa?.GSTNumber,
        postalCode: response?.data?.cfa?.postalCode,
        businessPan: response?.data?.cfa?.businessPan,
        stateId: response?.data?.cfa?.stateId,
        supplierName: response?.data?.cfa?.supplierName,
        country: response?.data?.cfa?.country,
        workspaceId: response?.data?.cfa?.workspaceId,
        city: {
          id: response?.data?.cfa?.city?.id ?? '',
          cityCode: response?.data?.cfa?.city?.cityCode ?? '',
          name: response?.data?.cfa?.city?.name ?? '',
          isoCode: response?.data?.cfa?.city?.isoCode ?? '',
        },
        state: {
          id: response?.data?.cfa?.state?.id ?? '',
          name: response?.data?.cfa?.state?.name ?? '',
          stateCode: response?.data?.cfa?.state?.stateCode ?? '',
          isoCode: response?.data?.cfa?.state?.isoCode ?? '',
          gstStatecode: response?.data?.cfa?.state?.gstStatecode ?? '',
        },
        numberOfCustomers: response?.data?.cfa?.numberOfCustomers ?? 0,
        numberOfDivisions: response?.data?.cfa?.numberOfDivisions ?? 0,
      });
    }
  }, [response]);

  useEffect(() => {
    if (cfaAndDivisionCustomers.isSuccess && cfaAndDivisionCustomers.data) {
      setCustomersData(
        cfaAndDivisionCustomers.data.customers?.map((x, i) => {
          return {
            id: x?.id ?? `${i}`,
            customerCode: x?.customerDetails?.distributorCode ?? '-',
            customerName: x?.customerDetails?.companyName ?? '-',
            mobile: x?.phone ?? '',
            divisions: x?.divisions.map((y) => ({ id: y?.id, name: y?.name })),
          };
        })
      );
    }
  }, [cfaAndDivisionCustomers]);

  // useEffect(() => {
  //   if (cfaTeamMembers.isSuccess && cfaTeamMembers.data) {
  //     setTeamMemberData(
  //       cfaTeamMembers.data?.map((x) => {
  //         return {
  //           id: x.teamMemberId,
  //           teamMemberName: x.teamMemberName ?? '-',
  //           teamMemberCode: '-',
  //           role: x.userType ?? '-',
  //         };
  //       })
  //     );
  //   }
  // }, [cfaTeamMembers]);

  const tabs = [
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Details"
          icon={
            focus ? <img src={SVGS.DetailsGreen} /> : <img src={SVGS.Details} />
          }
        />
      ),
      tabView: (
        <View style={{ marginTop: '5%' }}>
          <CfaDetails locationId={locationId} details={details} />
        </View>
      ),
    },
    {
      tabOption: (focus: boolean) => (
        <DrawerTab
          focused={focus}
          text="Customer"
          icon={
            focus ? (
              <img src={SVGS.UserGreen} />
            ) : (
              <img src={SVGS.DefaultUser} />
            )
          }
        />
      ),
      tabView: (
        // <CustomerList
        //   data={customerData}
        //   locationId={locationId}
        //   variant={'cfa'}
        //   fetchCustomers={() =>
        //     fetchCfaAndDivisionCustomers({
        //       workspaceId: workspaceId,
        //       fullFillmentLocationId: locationId,
        //     })
        //   }
        //   isLoading={cfaAndDivisionCustomers?.isFetching}
        // />
        <View style={{ zIndex: 0 }}>
          <CfaCustomerList
            data={customerData}
            isLoading={cfaAndDivisionCustomers?.isFetching}
          />
        </View>
      ),
    },
    // {
    //   tabOption: (focus: boolean) => (
    //     <DrawerTab
    //       focused={focus}
    //       text="Team Members"
    //       icon={
    //         focus ? <img src={SVGS.AtSignGreen} /> : <img src={SVGS.AtSign} />
    //       }
    //     />
    //   ),
    //   tabView: (
    //     // <TeamMemberList
    //     //   data={teamMemberData}
    //     //   isLoading={cfaTeamMembers?.isFetching}
    //     // />
    //     <></>
    //   ),
    // },
  ];

  const onSave = () => {
    if (!_.isEmpty(locationId)) {
      update(details);
    } else {
      create({ ...details, workspaceId: workspaceId });
    }
    setEditable(false);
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

  // const onSubmit = (listItem: selected) => {
  //   if (selectedTab === 1) {
  //     assignCustomerToCfaAndDivision({
  //       workspaceId: workspaceId,
  //       customerIds: [listItem.customerId],
  //       divisionCodes: listItem.divisionIds,
  //       cfaCode,
  //     });
  //   }
  // };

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

  // const getButtonDetails = () => {
  //   switch (selectedTab) {
  //     case 0:
  //       if (editable) {
  //         if (!_.isEmpty(locationId)) {
  //           return {
  //             buttonText: 'Save Changes',
  //             onPress: onSave,
  //           };
  //         } else {
  //           return {
  //             buttonText: 'Create CFA',
  //             onPress: onSave,
  //           };
  //         }
  //       } else {
  //         return {
  //           buttonText: 'Edit Details',
  //           onPress: () => setEditable(true),
  //         };
  //       }
  //     case 1:
  //       return {
  //         buttonText: 'Add Customer',
  //         onPress: () => setOpenModal(true),
  //       };
  //     case 2:
  //       return {
  //         buttonText: 'Add Team Member',
  //         onPress: () => setOpenTMModal(true),
  //       };
  //     default:
  //       return {
  //         buttonText: '',
  //         onPress: () => {},
  //       };
  //   }
  // };

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={closeDrawer}
        direction="right"
        style={{
          // backgroundColor: theme.drawer.background,
          backgroundColor: 'white',
          width: '35%',
          zIndex: 999999,
        }}
        overlayOpacity={0.2}
      >
        <View style={{ backgroundColor: theme.drawer.header }}>
          <DrawerHeader
            header={details?.supplierName}
            // subHeader={
            //   !_.isEmpty(locationId) ? details?.fulfillmentLocationCode : ''
            // }
            onClose={closeDrawer}
          />
        </View>
        <View
          style={[
            styles.container,
            {
              // backgroundColor: theme.drawer.background
              backgroundColor: 'white',
            },
          ]}
        >
          <View>
            {!_.isEmpty(locationId) ? (
              <TabNavigator
                TabList={tabs}
                setSelectedTab={setSelectedTab}
                // separator={<Divider style={styles.divider} />}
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
                {/* <CfaDetails
                  editable={true}
                  locationId={locationId}
                  details={details}
                  updateDetails={setDetails}
                /> */}
              </View>
            )}
          </View>
        </View>
        {/* <View style={styles.button}>
          <Button
            variant={'gradient'}
            text={getButtonDetails().buttonText}
            onPress={getButtonDetails().onPress}
            gradientColors={Object.values(colors.blueGreenLinearGradient)}
            textStyle={styles.buttonText}
          />
        </View> */}
      </Drawer>
      {/* <SearchModal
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
      /> */}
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
    width: '100%',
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
