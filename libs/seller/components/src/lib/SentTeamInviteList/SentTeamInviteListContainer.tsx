import React, { useContext, useEffect, useState } from 'react';
import { TouchableOpacity, Text, View, Modal } from 'react-native';
import { useTheme } from 'react-native-paper';
import {
  useIsFocused,
  useLinkTo,
  useNavigation,
} from '@react-navigation/native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-easy-icon';
import Header from './Header';
import ListView from './ListView';
import ListViewWeb from './ListView.web';
import { AddTeamInviteContainerWeb } from '../AddTeamInvite';
import { BlurView } from '../BlurView';

import {
  getUserData,
  getWorkspace,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
  useReinviteTeamMemberMutation,
  useRevokeTeamMemberMutation,
  useUpdateInviteStatusMutation,
  useUpdateTeamMemberRoleMutation,
} from '@zonofi/seller-rtk-store';
import { LinearGradientCard, ThemeContext, isWeb } from '@zonofi/shared';
import { AnalyticsService } from '@zonofi/seller-utilities';

const isWebPlatform = isWeb();

const SentTeamInviteListContainer = () => {
  const [showModal, setShowModal] = useState(false);
  const [getTeamInvite, getTeamInviteResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [teamInvitesList, setTeamInvitesList] = useState([]);
  const workspaceData = useAppSelector(getWorkspace);
  const workspaceId = workspaceData.id;
  const [promoteTeamMemberAsAdmin] = useUpdateTeamMemberRoleMutation();
  const [revokeAccessForTeamMember] = useRevokeTeamMemberMutation();
  const [inviteTeam] = useUpdateInviteStatusMutation();
  const [reInviteTeamMember] = useReinviteTeamMemberMutation();
  // const navigation = useNavigation();
  const userData = useAppSelector(getUserData);
  const theme2 = useTheme() as any;
  // const isFocused = useIsFocused();
  const { colors, fonts, fontSize } = theme2;
  const linkTo = useLinkTo();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  useEffect(() => {
    getTeamInvite({ workspaceId: workspaceId });
  }, [
    // isFocused
    // ,
    showModal,
  ]);

  useEffect(() => {
    if (getTeamInviteResponse?.isSuccess) {
      setTeamInvitesList(getTeamInviteResponse?.data);
      console.log(teamInvitesList, 'response');
    }
  }, [getTeamInviteResponse]);

  const onAddTeamClick = () => {
    // linkTo('/admin/teaminvites/addTeams');
  };

  const onNavigationToGroup = (member) => {
    // linkTo(
    //   `/admin/invites/selectionhiearachy?id=${member?.id}&senderWorkspaceId=${
    //     member?.senderWorkspace?.id
    //   }&teammember=${true}`
    // );
  };

  const renderAddTeamModal = () => {
    return (
      <Modal
        visible={showModal}
        onDismiss={() => setShowModal(false)}
        animationType="fade"
        transparent={true}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            background: 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(8px)',
          }}
        />
        <View style={styles.Modal}>
          {isWebPlatform ? (
            <AddTeamInviteContainerWeb
              onModalClose={() => setShowModal(false)}
            />
          ) : (
            <View style={{ flex: 1 }}>
              {/* <AddTeamInviteContainer {...props} /> */}
            </View>
          )}
        </View>
        {/* <AddTeamInviteContainer /> */}
      </Modal>
    );
  };

  // const renderAddTeamModal = (member) => {
  //   return (
  //     <Modal
  //       visible={showModal}
  //       onDismiss={() => setShowModal(false)}
  //       animationType="fade"
  //       transparent={true}
  //     >
  //       {/* <BlurView intensity={60} style={styles.ModalBackground}> */}
  //       <View style={styles.Modal}>
  //         <TouchableOpacity
  //           style={styles.iconViewStyle}
  //           onPress={() => setShowModal(false)}
  //         >
  //           <Icon name="close-sharp" style={styles.iconStyles} />
  //         </TouchableOpacity>
  //         {/* <EditGroupAssignmentLayout
  //             data={data}
  //             showPopupUser={showPopupUser}
  //             member={member}
  //             setShowModal={setShowModal}
  //           /> */}
  //       </View>
  //       {/* </BlurView> */}
  //     </Modal>
  //   );
  // };

  const onAddTeamClickWeb = () => {
    setShowModal(true);
  };

  const onPromoteAsAdmin = async (member) => {
    await promoteTeamMemberAsAdmin({
      userRole: 'admin',
      workspaceId: member?.senderWorkspace?.id,
      userId: member?.id,
      id: member?.id,
    });
  };

  const onRevokeAccess = async (member) => {
    await revokeAccessForTeamMember({
      workspaceId: member?.senderWorkspace?.id,
      userId: member?.userId,
      id: member?.id,
    });
  };

  const editGroupAssignment = () => {
    return (
      <Modal
        visible={showModal}
        // onDismiss={() => setShowModal(false)}
        animationType="fade"
        transparent={true}
      >
        <BlurView />
        <View style={styles.Modal}>
          {/* <EditGroupAssignmentLayout
            isModal={true}
            onModalClose={() => setShowModal(false)}
          /> */}
        </View>
      </Modal>
    );
  };

  const renderEmptyScreen = () => {
    if (!teamInvitesList?.length) {
      return (
        <View
          style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}
        >
          <Icon
            type="material-community"
            name="account-group"
            size={60}
            color={theme.text.primary}
          />
          <Text
            style={[
              fonts.regular,
              fontSize.p2,
              {
                color: theme.text.primary,
                marginVertical: 15,
                textAlign: 'center',
                lineHeight: 24,
              },
            ]}
          >
            There is no one in your team. {'\n'} To get started, send an invite.
          </Text>
          {workspaceData?.role === 'admin' && (
            <LinearGradient
              colors={['#4481B4', '#22415A']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.button}
            >
              <TouchableOpacity
                style={styles.buttonText}
                onPress={() => {
                  AnalyticsService.logEvent({
                    category: 'Team Invite',
                    action: 'invite_sent',
                  });
                  if (isWeb()) {
                    onAddTeamClickWeb();
                  } else {
                    onAddTeamClick();
                  }
                }}
              >
                <Icon
                  type="ionicon"
                  name="add-outline"
                  size={22}
                  color={'#ffffff'}
                  style={{ paddingRight: 2, paddingTop: 3 }}
                />
                <Text
                  style={[
                    fonts.semiBold,
                    fontSize.p1,
                    { color: '#ffffff', paddingTop: isWeb() ? 3 : 0 },
                  ]}
                >
                  {isWeb() ? 'Add Team Member' : 'Send Invite'}
                </Text>
              </TouchableOpacity>
            </LinearGradient>
          )}
        </View>
      );
    } else {
      return null;
    }
  };

  return (
    <>
      <LinearGradient
        colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 1.0, x: 0.0 }}
        style={{
          flex: 1,
        }}
      >
        <Header
          goBack={() => {
            // navigation.goBack();
          }}
          headerTitle={'Team'}
        />
        <LinearGradientCard
          cardStyle={{
            width: '99%',
            height: '92%',
            borderRadius: 4,
            marginHorizontal: 10,
            position: 'relative',
            zIndex: 0,
            marginTop: 20,
          }}
        >
          {teamInvitesList?.length ? (
            isWebPlatform ? (
              <ListViewWeb
                invitesList={teamInvitesList}
                onAddTeamClick={onAddTeamClick}
                onAddTeamClickWeb={onAddTeamClickWeb}
                onReInvite={reInviteTeamMember}
                isAdmin={workspaceData?.role === 'admin'}
                onPromoteAsAdmin={onPromoteAsAdmin}
                onRevokeAccess={onRevokeAccess}
                onNavigationToGroup={onNavigationToGroup}
                inviteTeam={inviteTeam}
                user={userData}
              />
            ) : (
              <ListView
                invitesList={teamInvitesList}
                onAddTeamClick={onAddTeamClick}
                onAddTeamClickWeb={onAddTeamClickWeb}
                onReInvite={reInviteTeamMember}
                isAdmin={workspaceData?.role === 'admin'}
                onPromoteAsAdmin={onPromoteAsAdmin}
                onRevokeAccess={onRevokeAccess}
                onNavigationToGroup={onNavigationToGroup}
                inviteTeam={inviteTeam}
                user={userData}
              />
            )
          ) : (
            renderEmptyScreen()
          )}
        </LinearGradientCard>
      </LinearGradient>

      {renderAddTeamModal()}
    </>
  );
};

const styles = EStyleSheet.create({
  ModalBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#585a6e',
    paddingBottom: 20,
  },
  Modal: {
    margin: 'auto',
  },
  button: {
    // backgroundColor: '#34353e',
    height: '44rem',
    width: '210rem',
    borderRadius: '4rem',
    marginTop: '10rem',
  },
  buttonText: {
    height: 44,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default SentTeamInviteListContainer;
