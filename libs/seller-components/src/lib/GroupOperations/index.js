import React, { useEffect, useState } from 'react';
import { Text, View, ScrollView, ActivityIndicator } from 'react-native';
import { connect } from 'react-redux';
import { useTheme } from 'react-native-paper';
import { useLinkTo } from '@react-navigation/native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { userOperations } from '../../State/Ducks/User';
import { channelsOperations } from '../../State/Ducks/Channels';
import { isWeb } from '../../Common/Utils/config';
import _isEmpty from 'lodash/isEmpty';
import { workspacesOperations } from '../../State/Ducks/Workspaces';
import CollapsibleHeader from './remove';
import { invitesOperations } from '../../State/Ducks/Invites';

const isWebPlatform = isWeb();

const GroupOperations = (props) => {
  const theme = useTheme();
  const { colors, fonts, fontSize } = theme;
  const [info, setInfo] = useState();
  const [loading, setLoading] = useState(false);

  const linkTo = useLinkTo();
  const [data, setData] = useState();

  async function buildData() {
    setLoading(true);
    let payload = {
      workspaceId:
        props?.data?.senderWorkspace?.id ?? props?.data?.senderWorkspaceId,
      inviteId: props?.data?.id,
    };

    let response = props.customerPage
      ? await props.getEditAssignmentInfoCustomer(payload)
      : await props.getEditAssignmentInfo(payload);

    if (response) {
      setData(response.map((v) => ({ ...v, isShow: true })));
      setInfo({
        id: props?.data?.id,
        workspaceId:
          props?.data?.senderWorkspace?.id ?? props?.data?.senderWorkspaceId,
        name: props?.data?.name,
      });
    }
    setLoading(false);
  }
  useEffect(() => {
    buildData();
  }, []);

  const updateData = (id) => {
    setData(
      data.map((v) => (v.id === id ? { ...v, isShow: !v.isShow } : { ...v })),
    );
  };

  return (
    <>
      <View
        style={{
          flex: 1,
          backgroundColor: '#21222b',
        }}>
        {!isWeb() ? (
          <></>
        ) : (
          <View style={{ alignSelf: 'center', marginTop: 50 }}>
            <Text
              style={[
                fonts.regular,
                { fontSize: 26, color: colors.white, marginLeft: '5%' },
              ]}>
              Remove Group Assignments
            </Text>

            <Text
              style={{
                top: 165,
                color: '#dee6e9',
                fontSize: 16,
                marginTop: 6,
              }}>
              De-select the group names to remove the assignments
            </Text>

            <View>{props.showPopupUser(props?.data)}</View>
          </View>
        )}

        {!isWeb() ? (
          <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}>
            <View style={{}}></View>
          </ScrollView>
        ) : loading ? (
          <View style={{ marginTop: '30%' }}>
            <ActivityIndicator size="large" color="#9295A5" />
          </View>
        ) : (
          <CollapsibleHeader
            arr={data}
            allData={info}
            removeGroupAssignment={props.removeGroupAssignment}
            setShowModal={props.setShowModal}
            getTeamInvite={props.getTeamInvite}
            updateData={updateData}
            removeCustomersGroupAssignment={
              props.removeCustomersGroupAssignment
            }
            customerPage={props.customerPage}
            customerPageNo={props.pageNo}
            getCustomerList={props.getCustomersList ?? props.getCustomerList}
          />
        )}
      </View>
    </>
  );
};

const styles = EStyleSheet.create({
  container: {
    flex: 1,
    marginBottom: '90rem',
  },
});

const mapStateToProps = (state) => {
  let user = userOperations.getUser();
  let channels = channelsOperations.getAllChannels();
  let workspaceData = workspacesOperations.getWorkspaceById(user?.workspaceId);

  return {
    workspaceData: workspaceData,
    userData: user,
  };
};

const mapDispatchToProps = {
  getTeamInvite: invitesOperations.getSentTeamInvitesFromServer,
  getEditAssignmentInfo: invitesOperations.getEditAssignmentInfo,
  getEditAssignmentInfoCustomer:
    invitesOperations.getEditAssignmentInfoCustomer,
  removeGroupAssignment: invitesOperations.removeGroupAssignment,
  removeCustomersGroupAssignment:
    invitesOperations.removeCustomersGroupAssignment,
};

export default connect(mapStateToProps, mapDispatchToProps)(GroupOperations);
