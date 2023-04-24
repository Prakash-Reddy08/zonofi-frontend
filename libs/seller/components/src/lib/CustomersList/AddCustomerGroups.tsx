import React, { useEffect, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { useTheme, Button } from 'react-native-paper';
import { connect } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import { CustomerGroupItem } from '../CreateChannel';
import { CustomersListHeaderWeb } from './CustomerListHeader.web';
import { useLinkTo, useNavigation, useRoute } from '@react-navigation/native';

// removed seller store

// import {
//   userOperations,
//   groupOperations,
//   invitesOperations,
//   linkedWorkspacesOperations,
//   getPageNoChannels,
//   hierarchyOperations,
// } from '@zonofi/seller-store';
import {
  CustomerGroup,
  addCustomerGroups,
  dispatch,
  getCustomerGroupItems,
  getLinkedWorkspaces,
  getWorkspaceId,
  useAppSelector,
  useLazyGetHierarchyGroupsQuery,
} from '@zonofi/seller-rtk-store';
import { isWeb } from '@zonofi/seller-utilities';

const AddCustomerGroups = (props) => {
  const theme = useTheme() as any;
  const route = useRoute() as any;
  const navigation = useNavigation();
  const { colors, fonts, fontSize } = theme;
  const workspaceId = useAppSelector(getWorkspaceId);
  const linkedWorkspaces = useAppSelector(getLinkedWorkspaces);
  const linkedWorkspaceId =
    linkedWorkspaces.find(
      (x) =>
        x.clientWorkspaceId === route?.params?.clientWorkspaceId &&
        x.principalWorkspaceId === route?.params?.senderWorkspaceId
    )?.id ?? linkedWorkspaces[0].id;
  const customerGroupData = getCustomerGroupItems();
  const [getHierarchySubGroups, hiearachySubGroups] =
    useLazyGetHierarchyGroupsQuery();

  const [getHierarchyCustomerSubGroups, customerSubGroups] =
    useLazyGetHierarchyGroupsQuery();

  const [isLoading, setLoading] = useState(false);
  const [id, setId] = useState('');
  const [header, setHeader] = useState(new Map());
  const [onselectGroupId, setOnSelectGroupId] = useState('');
  const [oldHeader, setOldHeader] = useState(new Map());

  const selectedHiearachyId = route?.params?.hiearachyId;
  const teamMemberPage = route?.params?.teammember;
  const buttonText =
    teamMemberPage === 'customer' ? 'Add Customer Member' : 'Add Team Member';

  const getData = async (groupId) => {
    await getHierarchySubGroups({
      workspaceId: workspaceId,
      groupHierarchyId: groupId,
    });
  };

  useEffect(() => {
    getData(selectedHiearachyId);
  }, [selectedHiearachyId]);

  const linkTo = useLinkTo();

  const onSelectSubGroup = (groupId) => {
    getHierarchyCustomerSubGroups({
      workspaceId,
      customerGroupId: groupId,
      groupHierarchyId: selectedHiearachyId,
    });
  };

  useEffect(() => {
    if (customerSubGroups.isSuccess && customerSubGroups.data) {
      dispatch(addCustomerGroups(customerSubGroups?.data?.customerGroups));
    }
  }, [customerSubGroups]);

  useEffect(() => {
    if (hiearachySubGroups.isSuccess && hiearachySubGroups.data) {
      dispatch(
        addCustomerGroups(
          hiearachySubGroups.data.customerGroups?.map((v) => ({
            ...v,
            isParent: true,
          }))
        )
      );
    }
  }, [hiearachySubGroups]);

  // const onAddGroup = async () => {
  //   setLoading(true);
  //   if (teamMemberPage === 'customer') {
  //     let body = {
  //       customerGroups: [id],
  //       inviteId: route?.params?.id,
  //       linkedWorkspacesId: linkedWorkspaceId,
  //       workspaceId: workspaceId,
  //     };
  //     await props.addGroupsToCustomers({
  //       principalWorkspaceId: route?.params?.senderWorkspaceId,
  //       body: body,
  //     });

  //     props.getCustomersList({
  //       workspaceId: workspaceId,
  //       pageNo: isWeb() && getPageNoChannels(),
  //       pageSize: isWeb() && 10,
  //     });
  //     setLoading(false);

  //     if (isWeb()) {
  //       if (route?.params?.from === 'zonomoney') {
  //         window.location.reload();
  //         linkTo('/admin/payments/customers/list');
  //       } else {
  //         linkTo('/admin/invites/customers');
  //       }
  //     } else {
  //       navigation.goBack();
  //       navigation.goBack();
  //     }
  //   } else {
  //     let body = {
  //       customerGroups: [id],
  //       inviteId: route?.params?.id,
  //     };
  //     await props.addGroupToTeams({
  //       workspaceId: workspaceId,
  //       body: body,
  //     });
  //     setLoading(false);

  //     if (isWeb()) {
  //       linkTo('/admin/teaminvites/sentTeamInvitesList');
  //     } else {
  //       navigation.goBack();
  //       navigation.goBack();
  //     }
  //   }
  // };

  return (
    <View style={{ flex: 1 }}>
      <CustomersListHeaderWeb
        title={'Add to a Customer Group'}
        goBack={() => navigation.goBack()}
      />
      <ScrollView style={styles.container}>
        <View
          style={{
            marginVertical: 30,
            alignSelf: 'center',
            width: '90%',
            alignItems: 'center',
          }}
        >
          <Icon type="ionicon" name="layers-outline" size={50} color="#fff" />
          <Text
            style={[
              fonts.regular,
              fontSize.p2,
              { color: '#dee6e9', textAlign: 'center', marginTop: 10 },
            ]}
          >
            You can add {teamMemberPage} in a specific level of a hierarchy
            group
          </Text>
        </View>
        <Text
          style={[
            fonts.regular,
            fontSize.p2,
            { color: '#dee6e9', textAlign: 'center', marginTop: 15 },
          ]}
        >
          Choose which customer group you want to add the {teamMemberPage}
        </Text>
        <View style={{ paddingVertical: 15 }}>
          {customerGroupData &&
            //@ts-ignore
            customerGroupData.map((group, index) => {
              if (group?.isParent) {
                return (
                  <CustomerGroupItem
                    item={group}
                    index={index}
                    key={index}
                    id={id}
                    setId={setId}
                    onSelectSubGroup={onSelectSubGroup}
                    onselectGroupId={onselectGroupId}
                    setOnSelectGroupId={setOnSelectGroupId}
                    header={header}
                    oldHeader={oldHeader}
                    setHeader={setHeader}
                    setOldHeader={setOldHeader}
                    workspaceId={workspaceId}
                  />
                );
              }
            })}
        </View>
      </ScrollView>
      {isWeb() ? (
        <View>
          {id !== '' ? (
            <LinearGradient
              colors={['#50c9ff', '#007ab2']}
              start={{ y: 0.0, x: 0.0 }}
              end={{ y: 0.0, x: 1.0 }}
              style={styles.linearGradientweb}
            >
              <Button
                uppercase={false}
                style={[styles.loginButton]}
                // onPress={onAddGroup}
              >
                <Text
                  style={[
                    fonts.semiBold,
                    fontSize.p2,
                    { color: colors.white, letterSpacing: 0 },
                  ]}
                >
                  {isLoading ? 'Adding...' : buttonText}
                </Text>
              </Button>
            </LinearGradient>
          ) : (
            <View style={styles.linearGradientweb}>
              <Button
                uppercase={false}
                disabled
                style={[styles.loginButton, { backgroundColor: 'grey' }]}
              >
                <Text
                  style={[
                    fonts.semiBold,
                    fontSize.p2,
                    { color: colors.white, letterSpacing: 0 },
                  ]}
                >
                  {buttonText}
                </Text>
              </Button>
            </View>
          )}
        </View>
      ) : (
        <View>
          {id !== '' ? (
            <LinearGradient
              colors={['#50c9ff', '#007ab2']}
              start={{ y: 0.0, x: 0.0 }}
              end={{ y: 0.0, x: 1.0 }}
              style={styles.linearGradient}
            >
              <Button
                uppercase={false}
                style={[styles.loginButton]}
                // onPress={onAddGroup}
              >
                <Text
                  style={[
                    fonts.semiBold,
                    fontSize.p2,
                    { color: colors.white, letterSpacing: 0 },
                  ]}
                >
                  {isLoading ? 'Adding...' : 'Add Customer Member'}
                </Text>
              </Button>
            </LinearGradient>
          ) : (
            ///web
            <View style={styles.linearGradient}>
              <Button
                uppercase={false}
                disabled
                style={[styles.loginButton, { backgroundColor: 'grey' }]}
              >
                <Text
                  style={[
                    fonts.semiBold,
                    fontSize.p2,
                    { color: colors.white, letterSpacing: 0 },
                  ]}
                >
                  Add Customer Member
                </Text>
              </Button>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    paddingHorizontal: '24rem',
    flex: 1,
    marginBottom: '90rem',
  },
  linearGradient: {
    borderRadius: '5rem',
    marginTop: '10rem',
    position: 'absolute',
    bottom: '15rem',
    left: 0,
    right: 0,
    marginHorizontal: '30rem',
    justifyContent: 'center',
    // alignSelf: 'center',
  },
  linearGradientweb: {
    borderRadius: '5rem',
    marginTop: '10rem',
    position: 'absolute',
    bottom: '15rem',
    right: 0,
    marginHorizontal: '30rem',
    justifyContent: 'center',
    width: '52.5%',
    left: '22%',
  },
  loginButton: {
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
});

const mapDispatchToProps = {
  // getCustomersList: invitesOperations.getCustomersList,
  // getChildCustomerGroups: groupOperations.getChildCustomerGroups,
  // addGroupsToCustomers: invitesOperations.addGroupsToCustomers,
  // addGroupToTeams: invitesOperations.addGroupsToTeams,
  // getHierarchySubGroups: hierarchyOperations.getHierarchySubGroups,
  // getHierarchyCustomerSubGroups:
  //   hierarchyOperations.getHierarchyCustomerSubGroups,
};

export default connect(null, mapDispatchToProps)(AddCustomerGroups);
