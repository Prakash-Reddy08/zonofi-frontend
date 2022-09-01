import React, { useEffect, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, Button } from 'react-native-paper';
import { connect } from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import { userOperations } from '../../State/Ducks/User';
import { groupOperations } from '../../State/Ducks/Groups';
import CustomerGroupItem from '../../Features/CreateChannel/CustomerGroupItem';
import { invitesOperations } from '../../State/Ducks/Invites';
import { linkedWorkspacesOperations } from '../../State/Ducks/LinkedWorkspaces';
import { CustomersListHeaderWeb } from './CustomerLIstHeader.web';
import { isWeb } from '../../Common/Utils/config';
import { getPageNoChannels } from '../../State/Ducks/Channels/Selectors';
import { useLinkTo } from '@react-navigation/native';
import { hierarchyOperations } from '../../State/Ducks/Hierarchy';

const AddCustomerGroups = (props) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const {
    getHierarchyCustomerSubGroups,
    workspaceId,
    addGroupsToCustomers,
    linkedWorkspaceId,
    getCustomersList,
    customerGroupData,
  } = props;

  const [isLoading, setLoading] = useState(false);
  const [id, setId] = useState('');
  const [header, setHeader] = useState(new Map());
  const [onselectGroupId, setOnSelectGroupId] = useState('');
  const [oldHeader, setOldHeader] = useState(new Map());

  const selectedHiearachyId = props?.route?.params?.hiearachyId;
  const teamMemberPage = props?.route?.params?.teammember;
  const buttonText =
    teamMemberPage === 'customer' ? 'Add Customer Member' : 'Add Team Member';

  const getData = async (groupId) => {
    const response = await props.getHierarchySubGroups({
      workspaceId: workspaceId,
      groupsHierarchyId: groupId,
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
      groupsHierarchyId: selectedHiearachyId,
    });
  };

  const onAddGroup = async () => {
    setLoading(true);
    if (teamMemberPage === 'customer') {
      let body = {
        customerGroups: [id],
        inviteId: props?.route?.params?.id,
        linkedWorkspacesId: linkedWorkspaceId,
        workspaceId: workspaceId,
      };
      await addGroupsToCustomers({
        principalWorkspaceId: props?.route?.params?.senderWorkspaceId,
        body: body,
      });

      getCustomersList({
        workspaceId: workspaceId,
        pageNo: isWeb() && getPageNoChannels(),
        pageSize: isWeb() && 10,
      });
      setLoading(false);

      if (isWeb()) {
        if (props?.route?.params?.from === 'zonomoney') {
          window.location.reload();
          linkTo('/admin/payments/customers/list');
        } else {
          linkTo('/admin/invites/customers');
        }
      } else {
        props.navigation.goBack();
        props.navigation.goBack();
      }
    } else {
      let body = {
        customerGroups: [id],
        inviteId: props?.route?.params?.id,
      };
      await props.addGroupToTeams({
        workspaceId: workspaceId,
        body: body,
      });
      setLoading(false);

      if (isWeb()) {
        linkTo('/admin/teaminvites/sentTeamInvitesList');
      } else {
        props.navigation.goBack();
        props.navigation.goBack();
      }
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <CustomersListHeaderWeb
        title={'Add to a Customer Group'}
        goBack={() => props.navigation.goBack()}
      />
      <ScrollView style={styles.container}>
        <View
          style={{
            marginVertical: 30,
            alignSelf: 'center',
            width: '90%',
            alignItems: 'center',
          }}>
          <Ionicons name="layers-outline" size={50} color="#fff" />
          <Text
            style={[
              fonts.regular,
              fontSize.p2,
              { color: '#dee6e9', textAlign: 'center', marginTop: 10 },
            ]}>
            You can add {teamMemberPage} in a specific level of a hierarchy
            group
          </Text>
        </View>
        <Text
          style={[
            fonts.regular,
            fontSize.p2,
            { color: '#dee6e9', textAlign: 'center', marginTop: 15 },
          ]}>
          Choose which customer group you want to add the {teamMemberPage}
        </Text>
        <View style={{ paddingVertical: 15 }}>
          {customerGroupData &&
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
              style={styles.linearGradientweb}>
              <Button
                uppercase={false}
                style={[styles.loginButton]}
                onPress={onAddGroup}>
                <Text
                  style={[
                    fonts.semiBold,
                    fontSize.p2,
                    { color: colors.white, letterSpacing: 0 },
                  ]}>
                  {isLoading ? 'Adding...' : buttonText}
                </Text>
              </Button>
            </LinearGradient>
          ) : (
            <View style={styles.linearGradientweb}>
              <Button
                uppercase={false}
                disabled
                style={[styles.loginButton, { backgroundColor: 'grey' }]}>
                <Text
                  style={[
                    fonts.semiBold,
                    fontSize.p2,
                    { color: colors.white, letterSpacing: 0 },
                  ]}>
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
              style={styles.linearGradient}>
              <Button
                uppercase={false}
                style={[styles.loginButton]}
                onPress={onAddGroup}>
                <Text
                  style={[
                    fonts.semiBold,
                    fontSize.p2,
                    { color: colors.white, letterSpacing: 0 },
                  ]}>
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
                style={[styles.loginButton, { backgroundColor: 'grey' }]}>
                <Text
                  style={[
                    fonts.semiBold,
                    fontSize.p2,
                    { color: colors.white, letterSpacing: 0 },
                  ]}>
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

const mapStateToProps = ({}, props) => {
  let user = userOperations.getUser();
  let linkedWorkspaces = linkedWorkspacesOperations.getAllLinkedWorkspaces();
  let selectedLinkedWorkspace = linkedWorkspaces.filter((item) => {
    if (
      item?.clientWorkspaceId === props?.route?.params?.clientWorkspaceId &&
      item?.principalWorkspaceId === props?.route?.params?.senderWorkspaceId
    ) {
      return item;
    }
  });
  return {
    workspaceId: user?.workspaceId,
    customerGroupData: groupOperations.getCustomerGroupItems(),
    linkedWorkspaceId: selectedLinkedWorkspace.length
      ? selectedLinkedWorkspace[0]?.id
      : '',
  };
};

const mapDispatchToProps = {
  getCustomersList: invitesOperations.getCustomersList,
  getChildCustomerGroups: groupOperations.getChildCustomerGroups,
  addGroupsToCustomers: invitesOperations.addGroupsToCustomers,
  addGroupToTeams: invitesOperations.addGroupsToTeams,
  getHierarchySubGroups: hierarchyOperations.getHierarchySubGroups,
  getHierarchyCustomerSubGroups:
    hierarchyOperations.getHierarchyCustomerSubGroups,
};

export default connect(mapStateToProps, mapDispatchToProps)(AddCustomerGroups);
