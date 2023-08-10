import React, { useContext, useState } from 'react';
import { TouchableOpacity, Text, ScrollView, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme, Snackbar } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import CustomAvatar from '../CustomAvatar';
import MobileActionModal from '../MobileActionModal';
import { imageTitle } from '@zonofi/seller-utilities';
import { ThemeContext } from '@zonofi/shared';

const ACCEPTED = 'A';
const PENDING = 'P';
const NON_INVITED = 'N';
const acceptedTeamInviteActions = { title: 'Revoke Access', type: 'revoke' };

const showingGroups = { title: 'Add to a Group', type: 'groupAssignment' };

const pendingTeamInviteActions = { title: 'Re-Invite', type: 'reinvite' };
const NotInvitedInviteActions = { title: 'Invite', type: 'invite' };

const teamInvite = { title: 'Promote as Admin', type: 'onPromoteAsAdmin' };

const applyLetterSpacing = (string, count = 1) =>
  string.split('').join('\u200A'.repeat(count));

export const SwipeListView = (props) => {
  const {
    invitesList = [],
    onAddTeamClick,
    isAdmin,
    onRevokeAccess,
    onPromoteAsAdmin,
    onNavigationToGroup,
    inviteTeam,
    user,
  } = props;
  const theme2 = useTheme() as any;
  const [showModal, setShowModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [snackBarMessage, setSnackBarMessage] = useState('');
  const teamCount = invitesList.length;
  const { fonts, fontSize, colors } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;


  // No Invites
  // if(!teamCount) {
  //   return <Text> No one present in team </Text>
  // }

  const teamMembers = invitesList.filter(
    (invite) => invite.inviteStatus === ACCEPTED
  );
  const pendingTeamMembers = invitesList.filter(
    (invite) =>
      invite.inviteStatus === PENDING || invite.inviteStatus === NON_INVITED
  );
  const renderSuccess = () => (
    <Snackbar
      visible={snackBarMessage as any}
      onDismiss={() => setSnackBarMessage('')}
    >
      {snackBarMessage}
    </Snackbar>
  );

  const onReInvite = async (payload) => {
    const response = await props.onReInvite(payload);
    setShowModal(false);
    if (response?.payload?.status === 200) {
      setSnackBarMessage('Team member was reinvited');
    }
  };

  const onInvite = async (payload) => {
    console.log('onInvite', payload);
    const response = await inviteTeam(payload?.id);
    if (response?.payload?.status === 200) {
      setSnackBarMessage('team member has invited');
    }
  };

  const onTiggerAction = (member) => {
    // This is for mobile only
    setShowModal(true);
    setSelectedMember(member);
  };

  const renderSingleTeamMember = (member) => {
    const id = member?.id;
    const invitedUser = member?.id;
    if (!id || !invitedUser) return null;

    const profilePic = member.profilePic || '';
    const mobile = member.mobile ? `+91 ${member.mobile.slice(3)}` : '';
    const name = `${member.name || ''}`;
    const userType = member.userType || '';
    const customerGroups = member?.customerGroups;

    return (
      <View key={id} style={styles.singleRowWrapper}>
        <CustomAvatar
          style={styles.imageStyle}
          userName={name}
          source={profilePic}
          title={imageTitle(name, 1)}
        />
        <View>
          <View
            style={{
              flex: 1,
              flexDirection: 'row',
            }}
          >
            <Text style={[fonts.medium, styles.name]}> {name} </Text>
            {member?.userRole === 'admin' && (
              <Text style={[fontSize.p10, fonts.semiBold, styles.textStyle]}>
                ADMIN
              </Text>
            )}
            {member?.inviteType === 'teamowner' && (
              <Text style={[fontSize.p10, fonts.semiBold, styles.textStyle]}>
                TEAM-OWNER
              </Text>
            )}
            {!!userType && <Text style={styles.userType}> {userType} </Text>}
          </View>
          <Text
            style={[
              fonts.regular,
              { ...styles.phone, marginTop: !customerGroups ? -15 : null },
            ]}
          >
            {' '}
            {mobile}{' '}
          </Text>
          {customerGroups ? (
            <View style={styles.customerGroupStyle}>
              {customerGroups.map(renderCustomerGroup)}
            </View>
          ) : null}
        </View>
        {invitedUser !== user?.id && isAdmin && (
          <Text style={styles.action} onPress={() => onTiggerAction(member)}>
            {' '}
            &#8942;{' '}
          </Text>
        )}
      </View>
    );
  };

  const renderCustomerGroup = (customerGroup, index) => {
    return (
      <View
        style={[
          styles.customerGroupViewStyle,
          {
            backgroundColor: colors.bgColorsList[index % 7],
            borderColor: colors.borderColorsList[index % 7],
          },
        ]}
      >
        <Text
          style={[
            fonts.semiBold,
            styles.customerGroupNameStyle,
            { color: colors.borderColorsList[index % 7] },
          ]}
        >
          {customerGroup?.customerGroupName.toUpperCase()}
        </Text>
      </View>
    );
  };

  const getStatus = (status) => {
    switch (status) {
      case 'N':
        return 'Not Invited';
      case 'P':
        return 'Invite Pending';
      default:
        return '';
    }
  };

  const renderSinglePendingTeamMember = (member) => {
    const id = member?.id;
    const invitedUser = member?.id;
    if (!id || !invitedUser) return null;

    const profilePic = member.profilePic || '';
    const mobile = member.mobile ? `+91 ${member.mobile.slice(3)}` : '';
    const name = `${member.name || ''}`;
    const userType = member.userType || '';
    const status = member?.inviteStatus;
    return (
      <View key={id} style={styles.singleRowWrapper}>
        {/* <CustomAvatar
          style={styles.imageStyle}
          userName={name}
          source={profilePic}
          title={imageTitle(name, 1)}
        /> */}
        <View style={styles.imageStyle}>
          <Icon
            type="font-awesome5"
            name="user-alt"
            size={30}
            color="#21222b"
          />
        </View>
        <View
          style={{
            flex: 1,
            flexDirection: 'column',
          }}
        >
          <View
            style={{
              height: 30,
            }}
          >
            <Text
              style={{
                color: theme.text.primary,
                marginLeft: 16,
                fontSize: 16,
                marginTop: 6,
              }}
            >
              {name}{' '}
            </Text>
          </View>
          <View style={{}}>
            <Text style={styles.pendingPhone}> {mobile} </Text>
            <Text style={styles.status}>{getStatus(status)}</Text>
          </View>
        </View>
        <Text
          style={styles.pendingAction}
          onPress={() => onTiggerAction(member)}
        >
          {' '}
          &#8942;{' '}
        </Text>
      </View>
    );
  };

  const renderTeamMembers = () => {
    const memberCount = teamMembers.length;
    const CountStringSuffix = memberCount > 1 ? 'S' : '';
    return (
      <View>
        <View style={styles.titleWrapper}>
          <View>
            <Text style={[fonts.semiBold, styles.title]}>
              {' '}
              {applyLetterSpacing(
                `${memberCount} TEAM MEMBER${CountStringSuffix}`
              )}
            </Text>
          </View>
          <View style={styles.hr} />
        </View>
        {teamMembers.map(renderSingleTeamMember)}
      </View>
    );
  };

  const renderPendingTeamMembers = () => {
    return (
      <View>
        <View style={styles.titleWrapper}>
          <View>
            <Text style={[fonts.semiBold, styles.title]}>
              {' '}
              {applyLetterSpacing('INVITE PENDING')}{' '}
            </Text>
          </View>
          <View style={styles.hr} />
        </View>
        {pendingTeamMembers.map(renderSinglePendingTeamMember)}
      </View>
    );
  };

  const reInviteBody = {
    phone: selectedMember?.phone,
    senderWorkspaceId: selectedMember?.senderWorkspace?.id,
  };

  return (
    <>
      <ScrollView
        style={styles.wrapper}
        contentContainerStyle={{ marginBottom: 100 }}
      >
        {!!teamMembers.length && renderTeamMembers()}
        {!!pendingTeamMembers.length && renderPendingTeamMembers()}
        {showModal && (
          <MobileActionModal
            isModalVisible={showModal}
            onModalClose={() => {
              setShowModal(false);
            }}
            isTitle={true}
            title={selectedMember?.name}
            subTitle={selectedMember?.mobile.slice(3) ?? ''}
            onReInvite={() => onReInvite(reInviteBody)}
            onRevokeAccess={() => {
              setShowModal(false);
              onRevokeAccess(selectedMember);
            }}
            onInvite={() => {
              setShowModal(false);
              onInvite(selectedMember);
            }}
            onPromoteAsAdmin={() => {
              setShowModal(false);
              onPromoteAsAdmin(selectedMember);
            }}
            onNavigationToGroup={() => {
              setShowModal(false);
              onNavigationToGroup(selectedMember);
            }}
            actionButton={[
              isAdmin && showingGroups,
              isAdmin &&
                selectedMember?.inviteStatus === 'A' &&
                selectedMember?.userRole !== 'admin' &&
                teamInvite,
              isAdmin && selectedMember?.inviteStatus === 'A'
                ? acceptedTeamInviteActions
                : selectedMember?.inviteStatus === 'P'
                ? pendingTeamInviteActions
                : selectedMember?.inviteStatus === 'N'
                ? NotInvitedInviteActions
                : null,
              { title: 'Cancel', type: 'cancel' },
            ]}
          />
        )}
      </ScrollView>
      {isAdmin && (
        <TouchableOpacity style={styles.iconView} onPress={onAddTeamClick}>
          <Icon
            type="ionicon"
            name="ios-add-outline"
            style={styles.iconStyle}
          />
        </TouchableOpacity>
      )}
      {renderSuccess()}
    </>
  );
};

const styles = EStyleSheet.create({
  imageStyle: {
    width: '60rem',
    height: '60rem',
    borderRadius: '32rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    backgroundColor: '#9295a5',
  },
  titleWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  hr: {
    marginTop: 32,
    marginLeft: 20,
    backgroundColor: '#292933',
    height: 1,
    flex: 1,
  },
  title: {
    color: '#9295a5',
    fontSize: 12,
    marginTop: 30,
  },
  singleRowWrapper: {
    flex: 1,
    flexDirection: 'row',
    marginTop: 24,
  },
  action: {
    marginLeft: 'auto',
    color: '#9295a5',
    fontSize: 24,
  },
  pendingAction: {
    marginLeft: 'auto',
    color: '#9295a5',
    fontSize: 24,
    marginTop: 8,
  },
  wrapper: {
    marginLeft: 15,
    marginRight: 15,
  },
  name: {
    fontSize: 18,
    color: '#ffffff',
    marginLeft: 12,
  },
  phone: {
    fontSize: 14,
    color: '#9295a5',
    flex: 1,
    marginLeft: 12,
  },
  pendingPhone: {
    color: '#fff',
    marginLeft: 12,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',

    fontSize: 16,
  },
  userType: {
    backgroundColor: '#87e2bd',
    fontSize: 12,
    padding: 6,
    borderRadius: 4,
  },
  iconView: {
    width: '52rem',
    height: '52rem',
    borderRadius: '26rem',
    backgroundColor: '#eb7554',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: '25rem',
    right: '15rem',
    zIndex: 9999,
  },
  iconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontSize: '36rem',
  },
  textStyle: {
    backgroundColor: '#87e2bd',
    color: '#21222b',
    paddingHorizontal: '4rem',
    borderRadius: '4rem',
    marginLeft: '2rem',
    alignSelf: 'center',
    paddingTop: 1,
    letterSpacing: 1.2,
    marginTop: '-8rem',
  },
  customerGroupStyle: {
    flex: 1,
    flexDirection: 'row',
    marginLeft: 16,
  },
  customerGroupViewStyle: {
    borderRadius: '4rem',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: '3rem',
    paddingHorizontal: '11rem',
  },
  customerGroupNameStyle: {
    fontSize: '10rem',
    lineHeight: '15rem',
    textAlign: 'center',
    letterSpacing: '1rem',
  },
  status: {
    color: '#aaa',
    marginLeft: 20,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 14,
  },
});

export default SwipeListView;