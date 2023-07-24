import React, { useEffect, useState, useContext } from 'react';
import { ScrollView, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { useTheme, Button } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import { CustomerGroupItem } from '../CreateChannel';
import { CustomersListHeaderWeb } from './CustomerListHeader.web';
import { isWeb } from '@zonofi/seller-utilities';
import { useLinkTo, useNavigation, useRoute } from '@react-navigation/native';
import {
  LinearGradientCard,
  PHARMA_CUSTOMER_ROUTES,
  ThemeContext,
} from '@zonofi/shared';
import {
  addCustomerGroups,
  clearAppliedFilter,
  dispatch,
  getLinkedWorkspaces,
  getWorkspaceId,
  useAddGroupsToCustomersMutation,
  useAppSelector,
  useAssignCustomerGroupsMutation,
  useLazyGetCustomerListQuery,
  useLazyGetHierarchyGroupsQuery,
} from '@zonofi/seller-rtk-store';

const AddCustomerGroups = (props) => {
  const theme1 = useTheme() as any;
  const route = useRoute() as any;
  const navigation = useNavigation();
  const { colors, fonts, fontSize } = theme1;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const workspaceId = useAppSelector(getWorkspaceId);
  const linkedWorkspaces = useAppSelector(getLinkedWorkspaces);
  const linkedWorkspaceId =
    linkedWorkspaces?.find(
      (x) =>
        x.clientWorkspaceId === route?.params?.clientWorkspaceId &&
        x.principalWorkspaceId === route?.params?.senderWorkspaceId
    )?.id ??
    (linkedWorkspaces && linkedWorkspaces[0].id);
  const [customerGroupData, setCustomerGroupData] = useState<any[]>([]);
  const [getHierarchySubGroups, hiearachySubGroups] =
    useLazyGetHierarchyGroupsQuery();
  const [getHierarchyCustomerSubGroups, customerSubGroups] =
    useLazyGetHierarchyGroupsQuery();
  const [addGroupsToCustomers] = useAddGroupsToCustomersMutation();
  const [assignGroupsToTeamMembers] = useAssignCustomerGroupsMutation();
  const [getCustomersList] = useLazyGetCustomerListQuery();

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

  const navigateTo = (screen: string) => {
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'sales' }],
    });
    //@ts-ignore
    navigation.navigate('sales', {
      screen: screen,
    });
    dispatch(clearAppliedFilter());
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
      setCustomerGroupData(customerSubGroups?.data?.customerGroups);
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
      setCustomerGroupData(
        hiearachySubGroups.data.customerGroups?.map((v) => ({
          ...v,
          isParent: true,
        }))
      );
    }
  }, [hiearachySubGroups]);

  const onAddGroup = async () => {
    setLoading(true);
    if (teamMemberPage === 'customer') {
      const body = {
        customerGroups: [id],
        inviteId: route?.params?.id,
        linkedWorkspacesId: linkedWorkspaceId,
        workspaceId: workspaceId,
      };
      await addGroupsToCustomers({
        senderWorkspaceId: route?.params?.senderWorkspaceId,
        body: body,
      });

      getCustomersList({
        workspaceId: workspaceId,
      });
      setLoading(false);

      if (isWeb()) {
        if (route?.params?.from === 'zonomoney') {
          navigateTo('customers');
        } else {
          linkTo('/admin/invites/customers');
        }
      } else {
        navigation.goBack();
      }
    } else {
      const body = {
        customerGroups: [id],
        inviteId: route?.params?.id,
      };
      // await props.addGroupToTeams({
      //   workspaceId: workspaceId,
      //   body: body,
      // });
      await assignGroupsToTeamMembers({
        workspaceId: workspaceId,
        body: body,
      }).unwrap();
      setLoading(false);

      if (isWeb()) {
        linkTo('/admin/teaminvites/sentTeamInvitesList');
      } else {
        navigation.goBack();
        navigation.goBack();
      }
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <CustomersListHeaderWeb
        title={'Add to a Customer Group'}
        goBack={() => navigation.goBack()}
      />
      <LinearGradientCard
        cardStyle={{
          width: '99%',
          height: '89%',
          borderRadius: 4,
          marginHorizontal: 10,
          position: 'relative',
          zIndex: 0,
          marginTop: 25,
        }}
      >
        <ScrollView style={styles.container}>
          <View
            style={{
              marginVertical: 30,
              alignSelf: 'center',
              width: '90%',
              alignItems: 'center',
            }}
          >
            <Icon
              type="ionicon"
              name="layers-outline"
              size={50}
              color={theme.text.secondary}
            />
            <Text
              style={[
                fonts.regular,
                fontSize.p2,
                {
                  color: theme.text.primary,
                  textAlign: 'center',
                  marginTop: 10,
                },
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
              {
                color: theme.enableEdit
                  ? colors.white
                  : theme.input.placeHolder,
                textAlign: 'center',
                marginTop: 15,
              },
            ]}
          >
            Choose which customer group you want to add the {teamMemberPage}
          </Text>
          <View style={{ paddingVertical: 15 }}>
            {customerGroupData &&
              //@ts-ignore
              customerGroupData.map((group, index) => {
                // if (group?.isParent) {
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
                //}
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
                  onPress={onAddGroup}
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
                  onPress={onAddGroup}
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
      </LinearGradientCard>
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

export default AddCustomerGroups;
