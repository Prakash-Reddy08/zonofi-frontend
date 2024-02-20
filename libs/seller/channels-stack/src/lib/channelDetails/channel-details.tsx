import React, { useState, useEffect, useContext } from 'react';
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { Avatar, useTheme } from 'react-native-paper';
import { Header } from './header';
import Icon from 'react-native-easy-icon';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  ErrorVariants,
  getUserData,
  getWorkspace,
  showToast,
  Thread,
  useChangeAccessTypeMutation,
  useDeleteChannelMutation,
  useLazyGetChannelMembersQuery,
  useLazyGetWorkspaceQuery,
  useLeaveChannelOldMutation,
  useMakeMemberAsAdminMutation,
  User,
  useRemoveChannelMemberOldMutation,
  Channel,
} from '@zonofi/seller-rtk-store';
import ChannelMemberItem from './channelMemberItem';
import MobileActionModal from '../MobileActionModal';
import { fontConfig, imageTitle, isWeb, ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import { useDispatch } from 'react-redux';
import RenderWebAction from './RenderWebActions';
import RenderWebOptions from './RenderWebOptions';

export interface ChannelDetailsProps {
  channelId: string;
  onCloseChannelDetails?: any;
  onNext: any;
  onEdit: any;
  channelDetails: Channel | Thread;
  channelType?: string;
}

export interface itemProps {
  hasLeft: boolean;
  id: string;
  isRemoved: boolean;
  role: string;
  subscriptionDate: Date;
  unSubscriptionDate?: any;
  user: User;
}
const STATUS_BAR_HEIGHT = 0;
const HEADER_HEIGHT = 68;
const NAV_BAR_HEIGHT = HEADER_HEIGHT - STATUS_BAR_HEIGHT;

export const ChannelDetails: React.FC<ChannelDetailsProps> = ({
  channelId,
  onNext,
  onCloseChannelDetails,
  onEdit,
  channelDetails,
  channelType,
}) => {
  // const navigation = useNavigation();
  const themeOld = useTheme();
  const { fonts } = themeOld;
  const workspaceData = useAppSelector(getWorkspace);
  const user = useAppSelector(getUserData);
  const dispatch = useDispatch();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [fetchWorkspace] = useLazyGetWorkspaceQuery();
  const [fetchChannelMembers] = useLazyGetChannelMembersQuery();
  const [addMemberAsAdmin] = useMakeMemberAsAdminMutation();
  const [removeMemberChannel] = useRemoveChannelMemberOldMutation();
  const [leaveChannel, leaveChannelResponse] = useLeaveChannelOldMutation();
  const [changeChannelAccessType] = useChangeAccessTypeMutation();
  const [deleteChannel, deleteChannelResponse] = useDeleteChannelMutation();

  useEffect(() => {
    fetchChannelMembers({
      id: channelId,
    });
  }, [channelId]);

  useEffect(() => {
    if (leaveChannelResponse.isSuccess) {
      // //@ts-ignore
      // navigation.navigate(SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK, {
      //   screen: SELLER_NATIVE_APP_ROUTES.MY_CHANNEL_SCREEN,
      //   params: { channelId: channelId },
      // });
    }
  }, [leaveChannelResponse]);

  useEffect(() => {
    if (deleteChannelResponse.isSuccess) {
      fetchWorkspace();
      // //@ts-ignore
      // navigation.navigate(SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK, {
      //   screen: SELLER_NATIVE_APP_ROUTES.MY_CHANNEL_SCREEN,
      // });
    } else if (deleteChannelResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: deleteChannelResponse.error.data.message,
          type: ErrorVariants.DANGER,
          responseStatus: 'ERROR',
        })
      );
    }
  }, [deleteChannelResponse]);

  const [showModal, setShowModal] = useState(false);
  const [isChannelDetailsModal, setIsChannelDetailsModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<itemProps>();

  let role = '';
  let isMemberNotPresent = false;
  const privateChannelActions = [
    { title: 'Make Channel Public', type: 'changeChannelType' },
    { title: 'Leave Channel', type: 'leave' },
    { title: 'Delete Channel', type: 'delete-channel' },
    { title: 'Cancel', type: 'cancel' },
  ];

  const publicChannelActions = [
    { title: 'Make Channel Private', type: 'changeChannelType' },
    { title: 'Delete Channel', type: 'delete-channel' },
    { title: 'Cancel', type: 'cancel' },
  ];

  const linkedWorkSpaceChannelActions = [
    { title: 'Leave Channel', type: 'leave' },
    { title: 'Cancel', type: 'cancel' },
  ];

  const headerCount =
    channelDetails?.members?.length ?? channelDetails?.membersCount?.count;

  const membersCountChannel =
    channelDetails?.accessType === 'PVT' ? headerCount : 0;
  const count = membersCountChannel
    ? `${membersCountChannel} TEAM MEMBERS`
    : '0 TEAM MEMBERS';
  const button =
    channelDetails?.accessType === 'PVT'
      ? privateChannelActions
      : publicChannelActions;
  const actionButton =
    channelDetails?.linkedWorkspaceId !== ''
      ? linkedWorkSpaceChannelActions
      : button;

  if (channelDetails && channelDetails.members) {
    const members = channelDetails.members;
    //@ts-ignore
    const channelMember = members?.filter(
      (member) => member.user?.id === workspaceData.userId
    );
    if (channelMember && channelMember[0]) {
      role = channelMember[0].role;
      isMemberNotPresent =
        (channelMember[0]?.hasLeft || channelMember[0]?.isRemoved) ?? false;
    }
  }

  const renderHeader = () => {
    const name = channelDetails?.channelName ?? 'unknown';

    return (
      <View>
        {isWeb() && (
          <TouchableOpacity>
            <View>
              <Avatar.Text
                size={36}
                style={[styles.imageStyleMain]}
                label={name ? imageTitle(name) : 'U'}
              />
            </View>

            <View style={styles.mainHeaderForNameMember}>
              <View style={[styles.subMainHeaderForNameMember2]}>
                <View
                  style={[
                    {
                      flexDirection: 'row',
                      backgroundColor: theme.communication.sideListBackground,
                    },
                  ]}
                >
                  <Text
                    style={[
                      fonts.regular,
                      styles.channelNameTextStyle,
                      { fontSize: 20, color: theme.text.primary },
                    ]}
                  >
                    {name}
                  </Text>
                  <View style={[styles.subMainHeaderForNameMember]}>
                    {channelDetails?.accessType === 'PVT' && (
                      <View style={styles.channelPrivateStyle}>
                        <Icon
                          type="material"
                          name="lock"
                          size={12}
                          color={theme.text.primary}
                        />
                        <Text style={[styles.channelPrivateText]}>PRIVATE</Text>
                      </View>
                    )}
                  </View>
                </View>

                {channelDetails?.accessType === 'PVT' && (
                  <Text style={[styles.channelMemberCountStyle]}>
                    {membersCountChannel} TEAM MEMBERS
                  </Text>
                )}
              </View>

              <Text style={styles.editChannelStyle}>
                {role === 'admin' && !isMemberNotPresent && (
                  <TouchableOpacity
                    style={{
                      marginTop: 9,
                    }}
                    onPress={() => {
                      if (!isWeb()) {
                        // linkTo(
                        //   `/admin/channels/editChannel?channelID=${channelDetails.id}`
                        // );
                      } else {
                        onEdit();
                      }
                    }}
                  >
                    <Icon
                      type="material"
                      name="mode-edit"
                      size={24}
                      color="#a1a3b4"
                    />
                  </TouchableOpacity>
                )}

                {!channelDetails?.isDefault && !isMemberNotPresent && (
                  <Pressable
                    style={{
                      marginTop: 9,
                    }}
                  >
                    <RenderWebOptions
                      changeChannelType={changeChannelType}
                      leaveChannel={leaveChannel}
                      channelType={channelDetails?.accessType}
                      isLinkedWorkspace={channelDetails?.linkedWorkspaceId}
                      channelDetails={channelDetails}
                    />
                  </Pressable>
                )}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        <View style={{ marginTop: 5 }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text
              style={[
                {
                  color: '#9295a5',
                  letterSpacing: 1.3,
                  alignItems: 'center',
                  lineHeight: 14,
                  fontSize: 12,
                  ...fontConfig.default.medium,
                },
              ]}
            >
              GROUP DESCRIPTION
            </Text>
            <View style={styles.divider} />
          </View>
          <View>
            {channelDetails?.description ? (
              <Text
                style={[
                  fonts.regular,
                  styles.textStyle,
                  { color: theme.text.primary },
                ]}
              >
                {_.startCase(_.camelCase(channelDetails?.description))}
              </Text>
            ) : (
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginVertical: 10,
                }}
              >
                <Text style={[fonts.regular, { color: theme.text.primary }]}>
                  There is no group description.
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    if (!isWeb()) {
                      // navigation.navigate(
                      //   //TO-DO
                      //   //@ts-ignore
                      //   SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK,
                      //   {
                      //     screen: SELLER_NATIVE_APP_ROUTES.EDIT_CHANNEL_SCREEN,
                      //     params: {
                      //       channelId: channelDetails?.id,
                      //       channelName: channelDetails?.channelName,
                      //     },
                      //   }
                      // );
                    } else {
                      onEdit();
                    }
                  }}
                  disabled={!isMemberNotPresent ? false : true}
                >
                  <Text
                    style={[
                      {
                        color: '#87e2bd',
                        letterSpacing: 1.2,
                        ...fontConfig.default.medium,
                        fontSize: 12,
                      },
                    ]}
                  >
                    ADD NEW
                  </Text>
                </TouchableOpacity>
              </View>
            )}
            {role === 'admin' && (
              <View
                style={{
                  width: '100%',
                  height: 1,
                  backgroundColor: theme.communication.background,
                  marginVertical: 10,
                }}
              />
            )}
          </View>
        </View>
        {channelDetails?.accessType === 'PVT' && (
          <View>
            {role === 'admin' && !isMemberNotPresent && (
              <TouchableOpacity
                style={styles.addmemberView}
                onPress={() => {
                  if (!isWeb()) {
                    // navigation.navigate(
                    //   //@ts-ignore
                    //   SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK,
                    //   {
                    //     screen: SELLER_NATIVE_APP_ROUTES.ADD_MEMBER_SCREEN,
                    //     params: {
                    //       channelId: channelDetails?.id,
                    //     },
                    //   }
                    // );
                  } else {
                    onNext();
                  }
                }}
              >
                <Icon
                  type="material-community"
                  name="plus"
                  size={24}
                  color="#9295a5"
                />
                <Text style={[{ color: '#9295a5' }]}>Add Member</Text>
              </TouchableOpacity>
            )}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginVertical: 12,
              }}
            >
              <Text
                style={[
                  {
                    color: '#9295a5',
                    letterSpacing: 1.3,
                    alignItems: 'center',
                    lineHeight: 14,
                    ...fontConfig.default.medium,
                    fontSize: 12,
                  },
                ]}
              >
                {membersCountChannel} TEAM MEMBERS
              </Text>
              <View style={styles.divider} />
            </View>
          </View>
        )}
      </View>
    );
  };

  const onClickActions = (item: any) => {
    setSelectedItem(item);
    setShowModal(true);
  };

  const renderContent = () => {
    return (
      <TouchableOpacity
        style={{
          marginBottom:
            channelDetails?.members && channelDetails?.members?.length > 2
              ? 400
              : 0,
          padding: 20,
          backgroundColor: theme.communication.sideListBackground,
        }}
      >
        {renderHeader()}

        {channelDetails?.accessType === 'PVT' &&
          channelDetails?.members?.map((item, index) => (
            <ChannelMemberItem
              key={index}
              item={item}
              onClickActions={onClickActions}
              renderWebActions={renderWebActions}
              userId={workspaceData.userId}
              userRole={role}
            />
          ))}
      </TouchableOpacity>
    );
  };

  const makeAdmin = () => {
    if (selectedItem?.user?.id && channelId) {
      const channelObj = {
        userRole: 'admin',
        channelId: channelId,
        userId: selectedItem?.user?.id,
      };
      // Make Admin Call
      addMemberAsAdmin(channelObj);
      setShowModal(false);
    }
  };

  const removeMember = () => {
    if (selectedItem?.user?.id && channelId) {
      removeMemberChannel({
        channelId: channelId,
        userId: selectedItem?.user?.id,
      });
      setShowModal(false);
    }
  };

  const changeChannelType = (type: string) => {
    if (channelDetails?.id) {
      const channelObj = {
        accessType: type,
        id: channelDetails?.id,
      };
      changeChannelAccessType(channelObj);
      setIsChannelDetailsModal(false);
    }
  };

  const leaveTheChannel = () => {
    if (channelDetails) {
      const channelObj = {
        channelId: channelDetails?.id,
        userId: user?.id,
        workspaceId: channelDetails?.workspaceId,
        linkedWorkspaceId: channelDetails?.linkedWorkspaceId ?? '',
      };

      leaveChannel(channelObj);
      setIsChannelDetailsModal(false);
    }
  };

  const onDeleteChannel = () => {
    if (channelDetails) {
      deleteChannel({
        workspaceId: workspaceData.id,
        channelId: channelDetails?.id,
        channelType: channelDetails?.channelType ?? '',
      });
      setIsChannelDetailsModal(false);
    }
  };

  const renderWebActions = (item) => {
    return (
      <RenderWebAction
        makeAdmin={makeAdmin}
        removeMember={removeMember}
        item={item}
        onClickActions={() => setSelectedItem(item)}
        role={role}
        user={user}
      />
    );
  };

  return (
    <TouchableOpacity
      style={{
        flex: 1,
        backgroundColor: theme.communication.sideListBackground,
      }}
    >
      <Header
        channelType={channelType}
        title={_.startCase(
          _.camelCase(channelDetails?.channelName ?? 'unknown')
        )}
        membersCount={membersCountChannel ?? 0}
        goBack={() =>
          //  navigation.goBack()
          () => {}}
        accessType={channelDetails?.accessType ?? 'PVT'}
        onPressEdit={() => {
          if (!isWeb()) {
            // //@ts-ignore
            // navigation.navigate(SELLER_NATIVE_APP_ROUTES.CHANNELSSTACK, {
            //   screen: SELLER_NATIVE_APP_ROUTES.EDIT_CHANNEL_SCREEN,
            //   params: {
            //     channelId: channelDetails?.id,
            //     channelName: channelDetails?.channelName,
            //   },
            // });
          } else {
            onEdit();
          }
        }}
        // profilePic={profilePic}
        isDefaultChannel={!channelDetails?.isDefault}
        onShowChannelDetailsModal={() => setIsChannelDetailsModal(true)}
        role={role}
        channelId={channelId}
        isMemberNotPresent={isMemberNotPresent}
        onCloseChannelDetails={() => onCloseChannelDetails()}
      />
      <ScrollView>{renderContent()}</ScrollView>

      {selectedItem?.user?.id !== workspaceData.userId &&
        role === 'admin' &&
        showModal && (
          <MobileActionModal
            isModalVisible={showModal}
            onModalClose={() => {
              setShowModal(false);
            }}
            makeAdmin={makeAdmin}
            removeMember={removeMember}
            title={selectedItem?.user?.firstName ?? 'unknown'}
            subTitle={selectedItem?.user?.mobile.slice(3)}
            isTitle={true}
            actionButton={[
              selectedItem?.role !== 'admin' && {
                title: 'Promote As Admin',
                type: 'admin',
              },
              {
                title: 'Remove Member',
                type: 'remove',
              },
              { title: 'Cancel', type: 'cancel' },
            ]}
          />
        )}

      {isChannelDetailsModal && (
        <MobileActionModal
          isModalVisible={isChannelDetailsModal}
          onModalClose={() => {
            setIsChannelDetailsModal(false);
          }}
          changeChannelType={changeChannelType}
          leaveChannel={leaveTheChannel}
          isTitle={true}
          title={channelDetails?.channelName ?? 'unknown'}
          subTitle={count}
          channelType={channelDetails?.accessType}
          actionButton={actionButton}
          onDeleteChannel={onDeleteChannel}
        />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 20,
    flex: 1,
    backgroundColor: '#1b1c23',
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#292933',
    marginLeft: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textStyle: {
    lineHeight: 20,
    paddingVertical: 15,
  },
  addmemberView: {
    flexDirection: 'row',
    height: 50,
    backgroundColor: '#25262f',
    borderRadius: 6,
    marginVertical: 6,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  imageStyle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderColor: '#21222b',
    borderWidth: 4,
    backgroundColor: '#9295a5',
  },
  imageStyleMain: {
    width: 112,
    height: 112,
    borderRadius: 66,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderColor: '#21222b',
    borderWidth: 4,
  },
  navContainer: {
    height: HEADER_HEIGHT,
    marginHorizontal: 10,
  },
  statusBar: {
    height: STATUS_BAR_HEIGHT,
    backgroundColor: 'transparent',
  },
  navBar: {
    height: NAV_BAR_HEIGHT,
    // justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    backgroundColor: 'transparent',
  },
  titleStyle: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  headerImageStyle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 20,
  },
  headerMobileImageStyle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 25,
  },
  linearGradient: {
    width: '120%',
    height: 75,
    marginLeft: '-4%',
    paddingTop: 5,
    paddingLeft: '20rem',
  },
  channelPrivateStyle: {
    backgroundColor: '#e85b49',
    paddingHorizontal: 5,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    borderRadius: 3,
    marginTop: 3,
    marginLeft: '3%',
  },
  channelMemberCountStyle: {
    color: 'white',
    letterSpacing: 1.2,
    opacity: 0.5,
    marginTop: -13,
    paddingVertical: 20,
  },
  channelPrivateText: {
    color: 'white',
    letterSpacing: 1,
    paddingLeft: 5,
    marginTop: 2,
  },
  editChannelStyle: { flexDirection: 'row', width: '30%', textAlign: 'center' },
  channelNameTextStyle: {
    color: 'white',
  },
  subMainHeaderForNameMember2: {
    width: '85%',
  },
  subMainHeaderForNameMember: {
    marginLeft: '2%',
  },
  mainHeaderForNameMember: {
    marginTop: 20,
    flexDirection: 'row',
  },
});

export default ChannelDetails;
