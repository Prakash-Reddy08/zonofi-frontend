import React, { useContext, useEffect, useState } from 'react';
import { Text, View, ScrollView, ActivityIndicator } from 'react-native';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import _isEmpty from 'lodash/isEmpty';
import CollapsibleHeader from './remove';
import {
  getUserData,
  getWorkspace,
  useAppSelector,
  useLazyGetAssignedCustomerInfoQuery,
  useLazyGetChannelMembersSentInviteQuery,
  useLazyGetGroupAssignmentQuery,
  useRemoveCustomersGroupAssignmentMutation,
  useRemoveGroupAssignmentMutation,
} from '@zonofi/seller-rtk-store';
import { isWeb } from '@zonofi/seller-utilities';
import { ThemeContext } from '@zonofi/shared';

const GroupOperations = (props: any) => {
  const {
    data,
    showPopupUser,
    customerPage,
    setShowModal,
    pageNo,
    getCustomersList,
    build,
  } = props;

  const [getTeamInvite] = useLazyGetChannelMembersSentInviteQuery();
  const [getEditAssignmentInfo] = useLazyGetGroupAssignmentQuery();
  const [getEditAssignmentInfoCustomer] = useLazyGetAssignedCustomerInfoQuery();
  const [removeGroupAssignment, removeGroupAssignmentResponse] =
    useRemoveGroupAssignmentMutation();
  const [
    removeCustomersGroupAssignment,
    removeCustomersGroupAssignmentResponse,
  ] = useRemoveCustomersGroupAssignmentMutation();
  const userData = useAppSelector(getUserData);
  const workspaceData = useAppSelector(getWorkspace);

  const oldTheme = useTheme();
  const newTheme = useContext(ThemeContext);
  const { theme } = newTheme;
  //@ts-ignore
  const { colors, fonts, fontSize } = oldTheme;
  const [info, setInfo] = useState();
  const [loading, setLoading] = useState(false);
  const [groupData, setGroupData] = useState([]);

  useEffect(() => {
    if (
      removeGroupAssignmentResponse?.isSuccess ||
      removeCustomersGroupAssignmentResponse?.isSuccess
    ) {
      build();
    }
  }, [removeGroupAssignmentResponse, removeCustomersGroupAssignmentResponse]);

  async function buildData() {
    setLoading(true);
    const payload = {
      workspaceId: data?.senderWorkspace?.id ?? data?.senderWorkspaceId,
      inviteId: data?.id,
    };

    const response = customerPage
      ? await getEditAssignmentInfoCustomer(payload)
      : await getEditAssignmentInfo(payload);

    if (response) {
      setGroupData(response.data.map((v) => ({ ...v, isShow: true })));
      setInfo({
        //@ts-ignore
        id: data?.id,
        workspaceId: data?.senderWorkspace?.id ?? data?.senderWorkspaceId,
        name: data?.name,
      });
    }
    setLoading(false);
  }
  useEffect(() => {
    buildData();
  }, []);

  const updateData = (id) => {
    setGroupData(
      //@ts-ignore
      groupData.map((v) =>
        v?.id === id ? { ...v, isShow: !v.isShow } : { ...v }
      )
    );
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.enableEdit
          ? theme.drawer.background
          : theme.primary,
      }}
    >
      {isWeb() && (
        <View style={{ alignSelf: 'center', marginTop: 50 }}>
          <Text
            style={[
              fonts.regular,
              //@ts-ignore
              { fontSize: 26, color: theme.text.primary, marginLeft: '5%' },
            ]}
          >
            Remove Group Assignments
          </Text>

          <Text
            style={{
              top: 165,
              color: theme.text.primary,
              fontSize: 16,
              marginTop: 6,
            }}
          >
            De-select the group names to remove the assignments
          </Text>

          <View>{showPopupUser(data)}</View>
        </View>
      )}

      {!isWeb() ? (
        <ScrollView
          style={styles['container']}
          showsVerticalScrollIndicator={false}
        >
          <View style={{}}></View>
        </ScrollView>
      ) : loading ? (
        <View style={{ marginTop: '30%' }}>
          <ActivityIndicator size="large" color="#9295A5" />
        </View>
      ) : (
        <CollapsibleHeader
          arr={groupData}
          allData={info}
          removeGroupAssignment={removeGroupAssignment}
          setShowModal={setShowModal}
          getTeamInvite={getTeamInvite}
          updateData={updateData}
          removeCustomersGroupAssignment={removeCustomersGroupAssignment}
          customerPage={customerPage}
          customerPageNo={pageNo}
        />
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    flex: 1,
    marginBottom: '90rem',
  },
});

export default GroupOperations;
