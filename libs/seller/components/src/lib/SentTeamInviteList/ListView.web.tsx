import React, { useContext, useState } from 'react';
import {
  TouchableOpacity,
  Text,
  ScrollView,
  View,
  Modal,
  Pressable,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import Popup from 'reactjs-popup';
import { useTheme, Snackbar, TouchableRipple } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { GroupOperations } from '../GroupOperations';
import { BlurView } from '../BlurView';
import { ThemeContext, Avatar, imageTitle } from '@zonofi/shared';
import CustomAvatar from '../CustomAvatar';
import { isWeb } from '@zonofi/common';

const ACCEPTED = 'A';
const PENDING = 'P';
const NON_INVITED = 'N';

const applyLetterSpacing = (string, count = 1) =>
  string.split('').join('\u200A'.repeat(count));

export default (props) => {
  const {
    invitesList = [],
    onAddTeamClickWeb: onAddTeamClick,
    isAdmin,
    onPromoteAsAdmin,
    onRevokeAccess,
    inviteTeam,
    user,
    onNavigationToGroup,
    onAddTeamClickWeb,
  } = props;
  const theme2 = useTheme() as any;
  const [snackBarMessage, setSnackBarMessage] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [data, setData] = useState();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  // const teamCount = invitesList.length;
  // No Invites
  // if(!teamCount) {
  //   return <Text> No one present in team </Text>
  // }

  const teamMembers = invitesList.filter(
    (invite) => invite.inviteStatus === ACCEPTED
  );
  const pendingTeamMembers = invitesList.filter((invite) => {
    return (
      invite.inviteStatus === PENDING || invite.inviteStatus === NON_INVITED
    );
  });
  const { fonts, fontSize } = theme2;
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
  const renderSuccess = () => (
    <Snackbar
      //@ts-ignore
      visible={snackBarMessage}
      onDismiss={() => setSnackBarMessage('')}
    >
      {snackBarMessage}
    </Snackbar>
  );

  const onReInvite = async (item) => {
    const reInviteBody = {
      phone: item?.mobile,
      senderWorkspaceId: item?.senderWorkspace?.id,
    };
    const response = await props.onReInvite(reInviteBody);
    if (response?.payload?.status === 200) {
      setSnackBarMessage('Team member was re-invited');
    }
  };

  const onInvite = async (payload) => {
    const response = await inviteTeam(payload);
    if (response?.payload?.status === 200) {
      setSnackBarMessage('team member has invited');
    }
  };

  const renderCustomerGroup = (customerGroup, index) => {
    return (
      <View
        style={[
          styles.customerGroupViewStyle,
          { backgroundColor: theme.primary },
        ]}
      >
        <Text
          style={[
            fonts.semiBold,
            styles.customerGroupNameStyle,
            { color: theme.text.primary },
          ]}
        >
          {customerGroup?.customerGroupName.toUpperCase()}
        </Text>
      </View>
    );
  };

  const addToGroupOption = (member) => {
    return (
      <TouchableRipple
        onPress={() => onNavigationToGroup(member)}
        rippleColor="rgba(0, 0, 0, .32)"
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 8,
          }}
        >
          <Text
            style={[
              fonts.semiBold,
              fontSize.p1,
              ,
              {
                color: theme.text.primary,
              },
            ]}
          >
            Add to a Group
          </Text>
        </View>
      </TouchableRipple>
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
        <View style={[styles.Modal, { backgroundColor: theme.primary }]}>
          <TouchableOpacity
            style={[
              styles.iconViewStyle,
              { backgroundColor: theme?.teamList?.button?.secondary },
            ]}
            onPress={() => setShowModal(false)}
          >
            <Icon
              type="ionicon"
              name="close-sharp"
              style={[styles.iconStyles, { color: theme?.primary }]}
            />
          </TouchableOpacity>

          <View style={{ flex: 1, width: '100%', paddingHorizontal: 25 }}>
            <GroupOperations
              data={data}
              showPopupUser={showPopupUser}
              setShowModal={setShowModal}
            />
          </View>
        </View>
      </Modal>
    );
  };

  const renderPopOver = (member) => {
    const isTeamMember = member.inviteStatus === ACCEPTED;
    // let isAdmin = member?.userRole === 'admin';

    return (
      <View>
        <Popup
          trigger={
            <Text style={[styles.action, { color: theme.text.primary }]}>
              {' '}
              &#8942;{' '}
            </Text>
          }
          position={['top center', 'bottom right', 'bottom left']}
          on={['hover', 'focus']}
          closeOnDocumentClick
        >
          <View
            style={[
              styles.popOverView,
              { backgroundColor: theme.graphs.header },
            ]}
          >
            <Text
              style={[
                fonts.regular,
                styles.popOverTitle,
                { color: theme.text.primary },
              ]}
            >
              MORE OPTIONS
            </Text>
            <TouchableOpacity>
              {isTeamMember && isAdmin && member?.userRole !== 'admin' && (
                <TouchableRipple
                  onPress={() => onPromoteAsAdmin(member)}
                  rippleColor="rgba(0, 0, 0, .32)"
                >
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingVertical: 8,
                    }}
                  >
                    <Text
                      style={[
                        fonts.semiBold,
                        fontSize.p1,
                        ,
                        {
                          color: theme.text.primary,
                        },
                      ]}
                    >
                      Promote As Admin
                    </Text>
                  </View>
                </TouchableRipple>
              )}
              {isTeamMember && (
                <>
                  <TouchableRipple
                    onPress={() => onRevokeAccess(member)}
                    rippleColor="rgba(0, 0, 0, .32)"
                  >
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        paddingVertical: 8,
                      }}
                    >
                      <Text
                        style={[
                          fonts.semiBold,
                          fontSize.p1,
                          ,
                          {
                            color: '#e85b49',
                          },
                        ]}
                      >
                        Revoke Access
                      </Text>
                    </View>
                  </TouchableRipple>
                  {addToGroupOption(member)}
                </>
              )}
              {member.inviteStatus === PENDING && (
                <>
                  <TouchableRipple
                    onPress={() => onReInvite(member)}
                    rippleColor="rgba(0, 0, 0, .32)"
                  >
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        paddingVertical: 8,
                      }}
                    >
                      <Text
                        style={[
                          fonts.semiBold,
                          fontSize.p1,
                          ,
                          {
                            color: '#00c17f',
                          },
                        ]}
                      >
                        Re-Invite{' '}
                      </Text>
                    </View>
                  </TouchableRipple>
                  {addToGroupOption(member)}
                </>
              )}
              {member.inviteStatus === NON_INVITED && (
                <>
                  <TouchableRipple
                    onPress={() => onInvite(member?.id)}
                    rippleColor="rgba(0, 0, 0, .32)"
                  >
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        paddingVertical: 8,
                      }}
                    >
                      <Text
                        style={[
                          fonts.semiBold,
                          fontSize.p1,
                          ,
                          {
                            color: '#00c17f',
                          },
                        ]}
                      >
                        Invite{' '}
                      </Text>
                    </View>
                  </TouchableRipple>
                  {addToGroupOption(member)}
                </>
              )}
              {isWeb() && member?.customerGroups?.length > 0 && (
                <TouchableRipple rippleColor="rgba(0, 0, 0, .32)">
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingVertical: 8,
                    }}
                  >
                    <Pressable
                      onPress={() => {
                        setShowModal(true);
                        setData(member);
                      }}
                      style={[
                        fonts.semiBold,
                        fontSize.p1,
                        {
                          color: theme.text.primary,
                        },
                      ]}
                    >
                      Edit Assigned Groups
                    </Pressable>
                  </View>
                </TouchableRipple>
              )}
            </TouchableOpacity>
          </View>
        </Popup>
      </View>
    );
  };

  const showPopupUser = (member) => {
    const id = member?.id;
    const invitedUser = member?.id;
    if (!id || !invitedUser) {
      return null;
    }

    const profilePic = member.profilePic || '';
    const mobile = member.mobile ? `+91 ${member.mobile.slice(3)}` : '';
    const name = `${member.name || ''}`;
    const userType = member.userType || '';

    return (
      <View
        key={id}
        style={[styles.singleRowWrapper, { marginTop: 4, marginLeft: '25%' }]}
      >
        <View style={[styles.imageStyle, { height: 52, width: 52 }]}>
          <CustomAvatar
            style={[styles.imageStyle, { height: 52, width: 52 }]}
            userName={name}
            source={profilePic}
            title={imageTitle(name, 1)}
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
              flexDirection: 'row',
              marginTop: 1,
            }}
          >
            <View>
              <View
                style={{
                  flexDirection: 'row',
                }}
              >
                <Text
                  style={[
                    styles.name,
                    {
                      color: theme.text.primary,
                      marginLeft: 1,
                      fontSize: 14,
                      marginRight: 2,
                    },
                  ]}
                >
                  {name}
                </Text>

                {!!userType && (
                  <Text
                    style={[
                      styles.userType,
                      {
                        backgroundColor: theme.active.primary,
                        color: theme.enableEdit ? '#000' : '#00C17F',
                      },
                    ]}
                  >
                    {' '}
                    {userType}{' '}
                  </Text>
                )}
              </View>

              <Text
                style={[
                  styles.pendingPhonePending,
                  { marginLeft: 1, fontSize: 14, marginTop: 1 },
                ]}
              >
                {mobile}{' '}
              </Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  const renderSingleTeamMember = (member, index) => {
    const id = member?.id;
    const invitedUser = member?.id;
    if (!id || !invitedUser) {
      return null;
    }

    const profilePic = member.profilePic || '';
    const mobile = member.mobile ? `+91 ${member.mobile.slice(3)}` : '';
    const name = `${member.name || ''}`;
    const userType = member.userType || '';
    const customerGroups = member?.customerGroups;
    const isTeamOwner = member.inviteType === 'teamowner' ? true : false;
    const activeColor = theme.enableEdit ? '#000' : '#00C17F';

    return (
      <View key={id} style={styles.singleRowWrapper}>
        <View style={styles.imageStyle}>
          <CustomAvatar
            style={styles.imageStyle}
            userName={name}
            source={profilePic}
            title={imageTitle(name, 1)}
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
              flexDirection: 'row',
              justifyContent: 'space-evenly',
            }}
          >
            <View
              style={{
                // textAlign: 'left',
                width: '38%',
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                }}
              >
                <Text
                  style={[
                    styles.name,
                    { color: theme.text.primary, marginRight: 2 },
                  ]}
                >
                  {name}
                </Text>
                {member?.userRole === 'admin' && (
                  <Text
                    style={[
                      fontSize.p10,
                      fonts.semiBold,
                      styles.textStyle,
                      {
                        backgroundColor: theme.active.primary,
                        color: activeColor,
                      },
                    ]}
                  >
                    ADMIN
                  </Text>
                )}
                {member?.inviteType === 'teamowner' && (
                  <Text
                    style={[
                      fontSize.p10,
                      fonts.semiBold,
                      styles.textStyle,
                      {
                        backgroundColor: theme.active.primary,
                        color: activeColor,
                      },
                    ]}
                  >
                    TEAM-OWNER
                  </Text>
                )}
                {!!userType && (
                  <Text
                    style={[
                      styles.userType,
                      {
                        backgroundColor: theme.active.primary,
                        color: activeColor,
                      },
                    ]}
                  >
                    {' '}
                    {userType}{' '}
                  </Text>
                )}
              </View>

              <Text style={styles.pendingPhonePending}> {mobile} </Text>
            </View>
            {customerGroups && (
              <View style={styles.customerGroupStyle}>
                {customerGroups.map(renderCustomerGroup)}
              </View>
            )}
          </View>
        </View>
        {invitedUser !== user?.id &&
          isAdmin &&
          !isTeamOwner &&
          renderPopOver(member)}
      </View>
    );
  };

  const renderSinglePendingTeamMember = (member) => {
    const id = member?.id;
    const invitedUser = member?.id;
    const status = member?.inviteStatus;
    if (!id || !invitedUser) {
      return null;
    }

    const mobile = member.mobile ? `+91 ${member.mobile.slice(3)}` : '';

    const firstName = member.name ? `${member.name}` : '';

    const userType = member.userType ? `${member.userType}` : '';

    return (
      <View key={id} style={styles.singleRowWrapper}>
        <Avatar
          title={member.name.toUpperCase() ?? 'UN'}
          cfa={true}
          size={40}
        />
        {/* <Icon
            type="font-awesome5"
            name="user-alt"
            size={30}
            color="#21222b"
          /> */}
        <View
          style={{
            flex: 1,
            flexDirection: 'column',
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-evenly',
            }}
          >
            <View
              style={{
                //textAlign: 'left',
                width: '50%',
              }}
            >
              <View style={{ flexDirection: 'row' }}>
                <Text
                  style={[
                    styles.name,
                    { color: theme.text.primary, marginRight: 2 },
                  ]}
                >
                  {firstName}
                </Text>
                {userType !== '' && (
                  <Text
                    style={[
                      styles.userType,
                      {
                        backgroundColor: theme.active.primary,
                        color: theme.enableEdit ? '#000' : '#00C17F',
                      },
                    ]}
                  >
                    {userType}
                  </Text>
                )}
              </View>
              <Text style={styles.pendingPhonePending}> {mobile} </Text>
            </View>

            <Text style={styles.status}>{getStatus(status)}</Text>
          </View>
        </View>
        {renderPopOver(member)}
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
          <View
            style={[styles.hr, { backgroundColor: theme.horizontalLine }]}
          />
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
          <View
            style={[styles.hr, { backgroundColor: theme.horizontalLine }]}
          />
        </View>
        {pendingTeamMembers.map(renderSinglePendingTeamMember)}
      </View>
    );
  };

  return (
    <>
      <ScrollView
        style={styles.wrapper}
        //@ts-ignore
        className="tooltipBoundary"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ marginBottom: 100 }}
      >
        {!!teamMembers.length && renderTeamMembers()}
        {!!pendingTeamMembers.length && renderPendingTeamMembers()}
      </ScrollView>
      {isAdmin && (
        <TouchableOpacity style={styles.iconView} onPress={onAddTeamClickWeb}>
          <Icon
            type="ionicon"
            name="ios-add-outline"
            style={styles.iconStyle}
          />
        </TouchableOpacity>
      )}
      {renderSuccess()}
      {showModal && renderAddTeamModal()}
    </>
  );
};

const styles = EStyleSheet.create({
  iconViewStyle: {
    position: 'absolute',
    top: '25rem',
    right: '4%',
    backgroundColor: '#34353e',
    width: '32rem',
    height: '32rem',
    borderRadius: '16rem',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 99,
  },
  Modal: {
    width: 586,
    height: 669,
    margin: 'auto',
    borderRadius: 22,
    // backgroundColor: '#21222b',
  },
  ModalBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#585a6e',
    paddingBottom: 20,
  },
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
  iconStyles: {
    // color: '#4a4c57',
    fontSize: '25rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hr: {
    marginTop: 30,
    marginLeft: 20,
    // backgroundColor: '#C9CCD680',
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
    alignItems: 'center',
    justifyContent: 'center',
  },
  singleRowWrapperInvited: {
    flex: 1,
    flexDirection: 'row',
    marginTop: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: 'red',
    borderWidth: 2,
  },
  action: {
    marginLeft: 'auto',
    // color: '#9295a5',
    fontSize: 24,
  },
  wrapper: {
    marginLeft: 24,
    marginRight: 24,
  },
  name: {
    marginLeft: 12,
    fontSize: 18,
  },
  phone: {
    fontSize: 14,
    color: '#9295a5',
    flex: 1,
    textAlign: 'center',
  },
  pendingPhone: {
    color: '#fff',
    marginLeft: 12,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 16,
  },
  pendingPhonePending: {
    color: '#9295a5',
    flex: 1,
    marginLeft: 6,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 16,
    marginTop: 6,
  },
  status: {
    color: '#aaa',
    marginLeft: 20,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 14,
  },
  userType: {
    backgroundColor: '#87e2bd',
    fontSize: 12,
    padding: '2rem',
    // marginLeft: '1%',
    paddingHorizontal: '4rem',
    borderRadius: '4rem',
    marginLeft: '3rem',
    alignSelf: 'center',
    paddingTop: 4,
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
  popOverView: {
    // backgroundColor: '#34353e',
    paddingLeft: 15,
    paddingRight: 15,
    paddingBottom: 15,
    borderRadius: 4,
    width: 188,
    right: -5,
  },
  popOverTitle: {
    // color: '#9295a5',
    marginTop: 15,
    marginBottom: 10,
    letterSpacing: 1,
    fontSize: 10,
  },
  popOverText: {
    fontSize: 14,
    color: '#ffffff',
    marginTop: 15,
  },
  popOverRed: {
    fontSize: 14,
    color: '#e85b49',
    marginTop: 15,
  },
  popOverGreen: {
    fontSize: 14,
    color: '#00c17f',
    marginTop: 15,
  },
  textStyle: {
    backgroundColor: '#87e2bd',
    color: '#21222b',
    padding: '2rem',
    paddingHorizontal: '4rem',
    borderRadius: '4rem',
    marginLeft: '3rem',
    alignSelf: 'center',
    paddingTop: 4,
  },
  groupStyle: {
    color: 'white',
    marginLeft: 20,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 14,
  },
  customerGroupStyle: {
    flex: 1,
    flexDirection: 'row',
    marginLeft: 16,
  },
  customerGroupNameStyle: {
    fontSize: 10,
    textAlign: 'center',
  },
  customerGroupViewStyle: {
    height: 20,
    borderWidth: 1,
    padding: 4,
    // backgroundColor: '#ffffff',
    paddingTop: 4,
    marginRight: 4,
    marginTop: 4,
  },
});
