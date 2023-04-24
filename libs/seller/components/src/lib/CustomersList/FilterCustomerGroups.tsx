import React, { useEffect, useState } from 'react';
import { ScrollView, Text, Pressable, StatusBar, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { useTheme, Button, Appbar } from 'react-native-paper';
import { connect } from 'react-redux';
import EStyleSheet from 'react-native-extended-stylesheet';
import { CustomerGroupItem } from '../CreateChannel';
import { isWeb } from '@zonofi/seller-helpers';
import { useLinkTo } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';

// removed seller store

// import {
//   groupOperations,
//   userOperations,
//   invitesOperations,
//   linkedWorkspacesOperations,
//   channelsOperations,
// } from '@zonofi/seller-store';

const FilterCustomerGroups = (props) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  // const {
  //   getCustomerGroups,
  //   getChildCustomerGroups,
  //   workspaceId,
  //   customerGroupData,
  //   addGroupsToCustomers,
  //   linkedWorkspaceId,
  //   getCustomersList,
  // } = props;

  const [isLoading, setLoading] = useState(false);
  const [id, setId] = useState('');
  const [header, setHeader] = useState(new Map());
  const [onselectGroupId, setOnSelectGroupId] = useState('');
  const [oldHeader, setOldHeader] = useState(new Map());
  const { h1 } = fontSize;
  const linkTo = useLinkTo();

  // let group: any = groupOperations.getCustomerGroupsByParentId(id);
  // useEffect(() => {
  //   getCustomerGroups({ workspaceId: workspaceId });
  // }, [getCustomerGroups, workspaceId]);

  // const onSelectSubGroup = (groupId) => {
  //   getChildCustomerGroups({
  //     workspaceId,
  //     parentGroupId: groupId,
  //   });
  // };

  // const onAddGroup = async () => {
  //   setLoading(true);
  //   let body = {
  //     customerGroups: [id],
  //     inviteId: props?.route?.params?.id,
  //     linkedWorkspacesId: linkedWorkspaceId,
  //     workspaceId: workspaceId,
  //   };

  //   const response = await getCustomersList({
  //     workspaceId,
  //     pageNo: 1,
  //     pageSize: 10,
  //     customerGroupId: id,
  //   });
  //   // const response = await addGroupsToCustomers({
  //   //   principalWorkspaceId: props?.route?.params?.senderWorkspaceId,
  //   //   body: body,
  //   // });

  //   props.updateStartRecord(response?.data?.startRecord);
  //   props.updateEndRecord(response?.data?.endRecord);
  //   props.updateTotalRecord(response?.data?.totalCount);
  //   props.filterCustomerGroupId(id);

  //   setLoading(false);
  //   isWeb()
  //     ? linkTo(`/admin/invites/customers?senderId=${id}&searchKey`)
  //     : props.navigation.goBack();
  // };
  // const handleGoBack = () => {
  //   props.navigation.goBack();
  // };
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}
    >
      <View
        style={{
          flex: 1,
        }}
      >
        <View>
          <StatusBar backgroundColor="#020203" />

          <Appbar.Header
            style={{
              backgroundColor: isWeb() ? '#21222b' : '#020203',
              height: 80,
            }}
          >
            {/* <Pressable onPress={() => handleGoBack()}>
              <Icon
                type="ionicon"
                name="chevron-back"
                color={colors.white}
                size={32}
                style={{ alignItems: 'center', justifyContent: 'center' }}
              />
            </Pressable> */}
            <Appbar.Content
              title="Filter Customer with Group"
              titleStyle={[
                fonts.regular,
                h1,
                styles.marginLeftStyles,
                { color: colors.white },
              ]}
            />
          </Appbar.Header>
        </View>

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
            ></Text>
          </View>
          <Text
            style={[
              fonts.regular,
              fontSize.p2,
              { color: '#dee6e9', textAlign: 'center', marginTop: 15 },
            ]}
          >
            Choose which group you want to filter the member
          </Text>
          <View style={{ paddingVertical: 15 }}>
            {
              //@ts-ignore
              customerGroupData.map((group, index) => {
                if (group?.isParent) {
                  return (
                    // <CustomerGroupItem
                    //   item={group}
                    //   index={index}
                    //   key={index}
                    //   id={id}
                    //   setId={setId}
                    //   onSelectSubGroup={onSelectSubGroup}
                    //   onselectGroupId={onselectGroupId}
                    //   setOnSelectGroupId={setOnSelectGroupId}
                    //   header={header}
                    //   oldHeader={oldHeader}
                    //   setHeader={setHeader}
                    //   setOldHeader={setOldHeader}
                    //   workspaceId={workspaceId}
                    // />
                    <View />
                  );
                }
              })
            }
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
                {/* <Button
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
                    {isLoading ? 'Filter...' : 'Filter With Groups'}
                  </Text>
                </Button> */}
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
                    Filter With Groups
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
                {/* <Button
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
                    {isLoading ? 'Filter...' : 'Filter With Groups'}
                  </Text>
                </Button> */}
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
                    Filter With Groups
                  </Text>
                </Button>
              </View>
            )}
          </View>
        )}
      </View>
    </LinearGradient>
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
  chatBox: {
    width: 106,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  imageStyle: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    marginLeft: 15,
    marginRight: -5,
  },
  marginLeftStyles: {
    marginLeft: '-10rem',
  },
});

const mapStateToProps = ({}, props) => {
  // let user = userOperations.getUser();
  // //@ts-ignore
  // let linkedWorkspaces = linkedWorkspacesOperations.getAllLinkedWorkspaces();
  // //@ts-ignore

  // let selectedLinkedWorkspace = linkedWorkspaces.filter((item) => {
  //   if (
  //     item?.clientWorkspaceId === props?.route?.params?.clientWorkspaceId &&
  //     item?.principalWorkspaceId === props?.route?.params?.senderWorkspaceId
  //   ) {
  //     return item;
  //   }
  // });
  // return {
  //   workspaceId: user?.workspaceId,
  //   customerGroupData: groupOperations.getCustomerGroupItems(),
  //   linkedWorkspaceId: selectedLinkedWorkspace.length
  //     ? selectedLinkedWorkspace[0]?.id
  //     : '',
  // };
};

const mapDispatchToProps = {
  // getCustomersList: invitesOperations.getCustomersList,
  // getCustomerGroups: groupOperations.getCustomerGroups,
  // getChildCustomerGroups: groupOperations.getChildCustomerGroups,
  // addGroupsToCustomers: invitesOperations.addGroupsToCustomers,
  // updateStartRecord: channelsOperations.updateStartRecord,
  // updateEndRecord: channelsOperations.updateEndRecord,
  // updateTotalRecord: channelsOperations.updateTotalRecord,
  // filterCustomerGroupId: channelsOperations.filterCustomerGroupId,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(FilterCustomerGroups);
