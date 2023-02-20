import { TabNavigator } from '@zonofi/commerce-design-system';
import {
  AssignRequest,
  CfaUpdateRequest,
  dispatch,
  getPrincipalWorkspaceDetails,
  showToast,
  useAppSelector,
  useAssignCustomerToCfaMutation,
  useAssignTeamMemberToCfaMutation,
  useCreateCfaMutation,
  useLazyGetCfaCustomersQuery,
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
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import Drawer from 'react-modern-drawer';
import 'react-modern-drawer/dist/index.css';
import { Modal, StyleSheet, Text, View } from 'react-native';
import { Divider } from 'react-native-paper';
import CfaCustomerList from '../cfa-customer-list/cfa-customer-list';
import LocationDetails from '../location-details/location-details';
import SearchModal from '../search-modal/search-modal';

/* eslint-disable-next-line */
export interface CfaDetailsDrawerProps {
  open: boolean;
  onClose: () => void;
  locationId: string;
  editable: boolean;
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
  editable,
}) => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [openModal, setOpenModal] = useState(false);
  const [fetch, response] = useLazyGetLocationDetailsByIdQuery();
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails)?.sellerId;
  const [details, setDetails] = useState<CfaUpdateRequest>(emptyState);
  const [update, updateResponse] = useUpdateCfaMutation();
  const [create, createResponse] = useCreateCfaMutation();
  const [fetchCfaCustomers, cfaCustomers] = useLazyGetCfaCustomersQuery();
  const [fetchCfaTeamMembers, cfaTeamMembers] = useLazyGetCfaTeamMembersQuery();
  const [customerData, setCustomersData] = useState<
    { name: string; id: string }[]
  >([]);
  const [teamMemberData, setTeamMemberData] = useState<
    { name: string; id: string }[]
  >([]);
  const [assignCustomer, assignCustomerResponse] =
    useAssignCustomerToCfaMutation();
  const [assignTeamMember, assignTeamMemberResponse] =
    useAssignTeamMemberToCfaMutation();

  useEffect(() => {
    if (!_.isEmpty(locationId)) {
      if (selectedTab === 0) {
        fetch(locationId);
      } else if (selectedTab === 1) {
        fetchCfaCustomers({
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
        fulfillmentLocationId: response.data.id,
        fulfillmentLocationCode: response.data.fulfillmentLocationCode,
        fulfillmentAddress: response.data.fulfillmentAddress,
        GSTNumber: response.data.GSTNumber,
        postalCode: response.data.postalCode,
        businessPan: response.data.businessPan,
        stateId: response.data.stateId,
        supplierName: response.data.supplierName,
        country: response.data.country,
        workspaceId: response.data.workspaceId,
      });
    }
  }, [response]);

  useEffect(() => {
    if (cfaCustomers.isSuccess && cfaCustomers.data) {
      setCustomersData(
        cfaCustomers.data
          ?.filter((x) => !_.isNull(x.name))
          ?.map((x) => {
            return { id: x.customerCode ?? '', name: x.name ?? '' };
          })
      );
    }
  }, [cfaCustomers]);

  useEffect(() => {
    if (cfaTeamMembers.isSuccess && cfaTeamMembers.data) {
      setTeamMemberData(
        cfaTeamMembers.data
          ?.filter((x) => x.buyer?.name && !_.isNull(x?.buyer?.name))
          ?.map((x) => {
            return { id: x.buyer.customerCode ?? '', name: x.buyer.name ?? '' };
          })
      );
    }
  }, [cfaTeamMembers]);

  const tabs = [
    {
      tabName: 'Details',
      tabView: (
        <LocationDetails
          editable={editable}
          locationId={locationId}
          details={details}
          updateDetails={setDetails}
        />
      ),
    },
    // {
    //   tabName: 'Customers',
    //   tabView: (
    //     <CfaCustomerList
    //       data={customerData}
    //       isLoading={cfaCustomers?.isFetching}
    //     />
    //   ),
    // },
    // {
    //   tabName: 'Team Members',
    //   tabView: (
    //     <CfaCustomerList
    //       data={teamMemberData}
    //       isLoading={cfaTeamMembers?.isFetching}
    //     />
    //   ),
    // },
  ];

  const onSave = () => {
    if (!_.isEmpty(locationId)) {
      update(details);
    } else {
      create({ ...details, workspaceId: workspaceId });
    }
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
      onClose();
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
      onClose();
      setDetails(emptyState);
    } else if (createResponse.isError) {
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
  }, [createResponse]);

  const onSubmit = (id: string) => {
    const payload: AssignRequest = {
      workspaceId: workspaceId,
      fulfillmentLocationId: locationId,
      isDefault: true,
    };
    if (selectedTab === 1) {
      assignCustomer({ ...payload, inviteId: id });
    } else if (selectedTab === 2) {
      assignTeamMember({ ...payload, teamMemberId: id });
    }
  };

  useEffect(() => {
    if (
      (selectedTab === 1 &&
        assignCustomerResponse.isSuccess &&
        assignCustomerResponse.data) ||
      (selectedTab === 2 &&
        assignTeamMemberResponse.isSuccess &&
        assignTeamMemberResponse.data)
    ) {
      setOpenModal(false);
    }
  }, [assignCustomerResponse, assignTeamMemberResponse]);

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={onClose}
        direction="right"
        style={styles.drawer}
        overlayOpacity={0.1}
      >
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.heading}>{Strings.CFA}</Text>
            {(selectedTab === 0 && editable) || _.isEmpty(locationId) ? (
              <Button
                gradientColors={Object.values(colors.blueGreenLinearGradient)}
                variant="gradient"
                text={Strings.SAVE}
                textStyle={styles.buttonText}
                style={styles.button}
                onPress={onSave}
                isLoading={
                  !_.isEmpty(locationId)
                    ? updateResponse?.isLoading
                    : createResponse?.isLoading
                }
              />
            ) : selectedTab !== 0 ? (
              <Button
                gradientColors={Object.values(colors.blueGreenLinearGradient)}
                variant="gradient"
                text={Strings.ADD}
                textStyle={styles.buttonText}
                style={styles.button}
                onPress={() => setOpenModal(true)}
              />
            ) : null}
          </View>
          <Divider style={styles.divider} />
          <View style={{ paddingHorizontal: '2%' }}>
            {!_.isEmpty(locationId) ? (
              <TabNavigator TabList={tabs} setSelectedTab={setSelectedTab} />
            ) : (
              <LocationDetails
                editable={true}
                locationId={locationId}
                details={details}
                updateDetails={setDetails}
              />
            )}
          </View>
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
    fontSize: 12,
    textAlign: 'center',
  },
  button: { width: '5vw', paddingVertical: 5, borderRadius: 3 },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 2,
    marginVertical: '2%',
  },
});
export default CfaDetailsDrawer;
