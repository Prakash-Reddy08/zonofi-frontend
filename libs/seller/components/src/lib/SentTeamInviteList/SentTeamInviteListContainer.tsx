import React, { useEffect, useState } from 'react';
import { TouchableOpacity, Text, View, Modal } from 'react-native';
import { connect } from 'react-redux';
import { useTheme } from 'react-native-paper';
import {
  useIsFocused,
  useLinkTo,
  useNavigation,
} from '@react-navigation/native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
//Todo
import Icon from 'react-native-easy-icon';
import Header from './Header';
import { isWeb, AnalyticsService } from '@zonofi/seller-helpers';
import ListView from './ListView';
import ListViewWeb from './ListView.web';
import { GroupOperations } from '../GroupOperations';
import {
  AddTeamInviteContainer,
  AddTeamInviteContainerWeb,
} from '../AddTeamInvite';
import { BlurView } from '../BlurView';
import {
  getAllSentTeamInvites,
  getPrincipalWorkspaceDetails,
  getUserData,
  getWorkspace,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
  useReinviteTeamMemberMutation,
  useRevokeTeamMemberMutation,
  useUpdateInviteStatusMutation,
  useUpdateTeamMemberRoleMutation,
} from '@zonofi/seller-rtk-store';
// import EditGroupAssignmentLayout from '../../Layouts/Web/GroupOperations';

interface TeamLIstProps {
  // getTeamInvite: (arg1) => void;
  // teamInvitesList: ISentInvites[];
  // workspaceData: WorkspacePayload;
  // navigation: any;
  // reInviteTeamMember: Function;
  // promoteTeamMemberAsAdmin: Function;
  // revokeAccessForTeamMember: Function;
  // inviteTeam: Function;
  // userData: any;
}

const isWebPlatform = isWeb();

const SentTeamInviteListContainer = (props: TeamLIstProps) => {
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails)?.customerId;
  // const workspaceId = useAppSelector(getWorkspaceId);
  const [showModal, setShowModal] = useState(false);
  const [getTeamInvite, getTeamInviteResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [teamInvitesList, setTeamInvitesList] = useState([]);
  const workspaceData = useAppSelector(getWorkspace);
  // const teamInvitesList = useAppSelector(getAllSentTeamInvites);
  const [promoteTeamMemberAsAdmin] = useUpdateTeamMemberRoleMutation();
  const [revokeAccessForTeamMember] = useRevokeTeamMemberMutation();
  const [inviteTeam] = useUpdateInviteStatusMutation();
  const [reInviteTeamMember] = useReinviteTeamMemberMutation();
  const navigation = useNavigation();
  const userData = useAppSelector(getUserData);
  // const {
  //   getTeamInvite,
  //   teamInvitesList,
  //   workspaceData,
  //   promoteTeamMemberAsAdmin,
  //   revokeAccessForTeamMember,
  //   inviteTeam,
  //   userData,
  // } = props;
  const theme = useTheme() as any;
  const isFocused = useIsFocused();
  const { colors, fonts, fontSize } = theme;
  const linkTo = useLinkTo();
  useEffect(() => {
    getTeamInvite({ workspaceId: workspaceId });
  }, [isFocused, showModal]);

  useEffect(() => {
    if (getTeamInviteResponse?.isSuccess) {
      setTeamInvitesList(getTeamInviteResponse?.data);
      console.log(teamInvitesList, 'response');
    }
  }, [getTeamInviteResponse]);

  const onAddTeamClick = () => {
    linkTo('/admin/teaminvites/addTeams');
  };

  const onNavigationToGroup = (member) => {
    linkTo(
      `/admin/invites/selectionhiearachy?id=${member?.id}&senderWorkspaceId=${
        member?.senderWorkspace?.id
      }&teammember=${true}`
    );
  };

  const renderAddTeamModal = () => {
    return (
      <Modal
        visible={showModal}
        onDismiss={() => setShowModal(false)}
        animationType="fade"
        transparent={true}
      >
        <BlurView />
        <View style={styles.Modal}>
          {isWebPlatform ? (
            <AddTeamInviteContainerWeb
              {...props}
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
            color="#9295a5"
          />
          <Text
            style={[
              fonts.regular,
              fontSize.p2,
              {
                color: '#9295a5',
                marginVertical: 15,
                textAlign: 'center',
                lineHeight: 24,
              },
            ]}
          >
            There is no one in your team. {'\n'} To get started, send an invite.
          </Text>
          {workspaceData?.role === 'admin' && (
            <TouchableOpacity
              style={styles.button}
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
                color={colors.white}
                style={{ paddingRight: 2, paddingTop: 3 }}
              />
              <Text
                style={[
                  fonts.semiBold,
                  fontSize.p1,
                  { color: colors.white, paddingTop: isWeb() ? 3 : 0 },
                ]}
              >
                {isWeb() ? 'Add Team Member' : 'Send Invite'}
              </Text>
            </TouchableOpacity>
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
        colors={['#21222b', '#000000']}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 1.0, x: 0.0 }}
        style={{
          flex: 1,
        }}
      >
        <Header
          goBack={() => {
            navigation.goBack();
          }}
          headerTitle={'Team'}
        />
        {teamInvitesList?.length ? (
          isWebPlatform ? (
            <ListViewWeb
              invitesList={teamInvitesList}
              onAddTeamClick={onAddTeamClick}
              onAddTeamClickWeb={onAddTeamClickWeb}
              onReInvite={reInviteTeamMember}
              // isAdmin={workspaceData?.role === 'admin'}
              isAdmin={true}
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
    backgroundColor: '#34353e',
    height: '44rem',
    width: '210rem',
    borderRadius: '4rem',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '10rem',
    flexDirection: 'row',
    alignSelf: 'center',
  },
});

// const mapStateToProps = (state) => {
//   let user = userOperations.getUser();
//   //@ts-ignore
//   let workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
//   let teamInvitesList = invitesOperations.getAllSentTeamInvitesInWorkspace();
//   return {
//     userData: userOperations.getUser(),
//     workspaceData,
//     teamInvitesList,
//   };
// };

// const mapDispatchToProps = {
//   getTeamInvite: invitesOperations.getSentTeamInvitesFromServer,
//   reInviteTeamMember: invitesOperations.reInviteTeamMember,
//   promoteTeamMemberAsAdmin: invitesOperations.promoteTeamMemberAsAdmin,
//   revokeAccessForTeamMember: invitesOperations.revokeAccessForTeamMember,
//   inviteTeam: invitesOperations.inviteTeam,
//   openChannelModal: sessionOperations.writeSessionData,
// };

// export default connect(
//   mapStateToProps,
//   mapDispatchToProps
// )(SentTeamInviteListContainer);

export default SentTeamInviteListContainer;
