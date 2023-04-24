import React, { useEffect, useState } from 'react';
import {
  FlatList,
  Text,
  TouchableOpacity,
  View,
  Pressable,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import { connect } from 'react-redux';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useLinkTo, useNavigation } from '@react-navigation/native';
import ReactNativeParallaxHeader from 'react-native-parallax-header';

// removed seller store

// import {
//   channelsOperations,
//   userOperations,
//   workspacesOperations,
// } from '@zonofi/seller-store';
import Header from './header';
import ChannelMemberItem from './ChannelMemberItem';
import { isWeb, titleTruncate, imageTitle } from '@zonofi/seller-helpers';
import CustomAvatar from '../CustomAvatar';
import RenderWebAction from './RenderWebActions';
import RenderWebOptions from './RenderWebOptions';
import MobileActionModal from '../MobileActionModal';
import LinearGradient from 'react-native-linear-gradient';

const STATUS_BAR_HEIGHT = 0;
const HEADER_HEIGHT = 68;
const NAV_BAR_HEIGHT = HEADER_HEIGHT - STATUS_BAR_HEIGHT;
const HEADER_MAX_HEIGHT = 330;

const ChannelDetails = (props) => {
  // const {
  //   getChannelMembers,
  //   channelDetails,
  //   changeMemberRole,
  //   removeChannelMember,
  //   onNext,
  //   onCloseChannelDetails,
  //   onEdit,
  //   changeChannelAccessType,
  //   handleLeaveChannelToServer,
  //   user,
  //   id,
  // } = props;
  const navigation = useNavigation();
  const linkTo = useLinkTo();
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const [showModal, setShowModal] = useState(false);
  const [isChannelDetailsModal, setIsChannelDetailsModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // console.log(channelDetails);

  // const privateChannelActions = [
  //   { title: 'Make Channel Public', type: 'changeChannelType' },
  //   { title: 'Leave Channel', type: 'leave' },
  //   { title: 'Cancel', type: 'cancel' },
  // ];

  // const publicChannelActions = [
  //   { title: 'Make Channel Private', type: 'changeChannelType' },
  //   { title: 'Cancel', type: 'cancel' },
  // ];

  // const linkedWorkSpaceChannelActions = [
  //   { title: 'Leave Channel', type: 'leave' },
  //   { title: 'Cancel', type: 'cancel' },
  // ];

  // useEffect(() => {
  //   getChannelMembers({ id: id });
  // }, [id]);

  // const onClickActions = (item) => {
  //   setSelectedItem(item);
  //   setShowModal(true);
  // };

  // const isAvatar = !_.isEmpty(channelDetails?.avatar);
  // const profilePic = channelDetails?.avatar;
  // let role = '';
  // let isMemberNotPresent = '';

  // if (channelDetails && channelDetails.members) {
  //   const members = channelDetails.members;
  //   const channelMember = members.filter(
  //     (member) => member.user?.id === user?.id
  //   );
  //   if (channelMember && channelMember[0]) {
  //     role = channelMember[0].role;
  //     isMemberNotPresent =
  //       channelMember[0]?.hasLeft || channelMember[0]?.isRemoved;
  //   }
  // }

  // const headerCount =
  //   channelDetails?.membersCount?.count ?? channelDetails?.membersCount;

  // let membersCountChannel =
  //   channelDetails?.accessType === 'PVT' ? headerCount : 0;

  // const memberSort = (members) => {
  //   /// returning the channels by sorting members
  //   return members?.slice().sort(function (a, b) {
  //     if (a.user.firstName < b.user.firstName) {
  //       return -1;
  //     }
  //     if (a.user.firstName > b.user.firstName) {
  //       return 1;
  //     }
  //     return 0;
  //   });
  // };

  // const renderHeader = () => {
  //   let name = channelDetails?.channelName ?? 'unknown';
  //   return (
  //     <View>
  //       {isWeb() && (
  //         <View>
  //           <CustomAvatar
  //             style={styles.headerImageStyle}
  //             userName={name}
  //             source={profilePic}
  //             title={imageTitle(name, 1)}
  //           />

  //           <View style={styles.mainHeaderForNameMember}>
  //             <View style={styles.subMainHeaderForNameMember}>
  //               <Text
  //                 style={[
  //                   fonts.regular,
  //                   fontSize.h4,
  //                   styles.channelNameTextStyle,
  //                 ]}
  //               >
  //                 {name}
  //                 {channelDetails?.accessType === 'PVT' && (
  //                   <View style={styles.channelPrivateStyle}>
  //                     <Icon
  //                       type="material"
  //                       name="lock"
  //                       size={12}
  //                       color="#fff"
  //                     />
  //                     <Text
  //                       style={[
  //                         fonts.semiBold,
  //                         fontSize.p10,
  //                         styles.channelPrivateText,
  //                       ]}
  //                     >
  //                       PRIVATE
  //                     </Text>
  //                   </View>
  //                 )}
  //               </Text>

  //               {channelDetails?.accessType === 'PVT' && (
  //                 <Text
  //                   style={[
  //                     fonts.semiBold,
  //                     fontSize.p0,
  //                     styles.channelMemberCountStyle,
  //                   ]}
  //                 >
  //                   {membersCountChannel} TEAM MEMBERS
  //                 </Text>
  //               )}
  //             </View>

  //             <Text style={styles.editChannelStyle}>
  //               {role === 'admin' && !isMemberNotPresent && (
  //                 <TouchableOpacity
  //                   style={{
  //                     marginTop: 9,
  //                   }}
  //                   onPress={() => {
  //                     if (!isWeb()) {
  //                       linkTo(
  //                         `/admin/channels/editChannel?channelID=${channelDetails.id}`
  //                       );
  //                     } else {
  //                       onEdit();
  //                     }
  //                   }}
  //                 >
  //                   <Icon
  //                     type="material"
  //                     name="mode-edit"
  //                     size={24}
  //                     color="#a1a3b4"
  //                   />
  //                 </TouchableOpacity>
  //               )}

  //               {!channelDetails?.isDefault && !isMemberNotPresent && (
  //                 <Pressable
  //                   style={{
  //                     marginTop: 9,
  //                   }}
  //                 >
  //                   <RenderWebOptions
  //                     changeChannelType={changeChannelType}
  //                     leaveChannel={leaveChannel}
  //                     channelType={channelDetails?.accessType}
  //                     isLinkedWorkspace={channelDetails?.linkedWorkspaceId}
  //                   />
  //                 </Pressable>
  //               )}
  //             </Text>
  //           </View>
  //         </View>
  //       )}
  //       <View style={{ marginTop: 5 }}>
  //         <View
  //           style={{
  //             flexDirection: 'row',
  //             alignItems: 'center',
  //             justifyContent: 'center',
  //           }}
  //         >
  //           <Text
  //             style={[
  //               fonts.semiBold,
  //               fontSize.p0,
  //               {
  //                 color: '#9295a5',
  //                 letterSpacing: 1.3,
  //                 alignItems: 'center',
  //                 lineHeight: 14,
  //               },
  //             ]}
  //           >
  //             GROUP DESCRIPTION
  //           </Text>
  //           <View style={styles.divider} />
  //         </View>
  //         <View>
  //           {channelDetails?.description ? (
  //             <Text
  //               style={[
  //                 fonts.regular,
  //                 fontSize.p1,
  //                 styles.textStyle,
  //                 { color: colors.white },
  //               ]}
  //             >
  //               {channelDetails?.description}
  //             </Text>
  //           ) : (
  //             <View
  //               style={{
  //                 flexDirection: 'row',
  //                 justifyContent: 'space-between',
  //                 marginVertical: 10,
  //               }}
  //             >
  //               <Text
  //                 style={[fonts.regular, fontSize.p1, { color: '#9295a5' }]}
  //               >
  //                 There is no group description.{' '}
  //               </Text>
  //               <TouchableOpacity
  //                 onPress={() => {
  //                   if (!isWeb()) {
  //                     linkTo(
  //                       `/admin/channels/editChannel?channelID=${channelDetails.id}`
  //                     );
  //                   } else {
  //                     onEdit();
  //                   }
  //                 }}
  //                 disabled={!isMemberNotPresent ? false : true}
  //               >
  //                 <Text
  //                   style={[
  //                     fontSize.p0,
  //                     fonts.semiBold,
  //                     { color: '#87e2bd', letterSpacing: 1.2 },
  //                   ]}
  //                 >
  //                   ADD NEW
  //                 </Text>
  //               </TouchableOpacity>
  //             </View>
  //           )}
  //           {role === 'admin' && (
  //             <View
  //               style={{
  //                 width: '100%',
  //                 height: 1,
  //                 backgroundColor: '#292933',
  //                 marginVertical: 10,
  //               }}
  //             />
  //           )}
  //         </View>
  //       </View>
  //       {channelDetails?.accessType === 'PVT' && (
  //         <View>
  //           {role === 'admin' && !isMemberNotPresent && (
  //             <TouchableOpacity
  //               style={styles.addmemberView}
  //               onPress={() => {
  //                 if (!isWeb()) {
  //                   linkTo(
  //                     `/admin/channels/addMember?channelID=${channelDetails.id}`
  //                   );
  //                 } else {
  //                   onNext();
  //                 }
  //               }}
  //             >
  //               <Icon
  //                 type="material-community"
  //                 name="plus"
  //                 size={24}
  //                 color="#9295a5"
  //               />
  //               <Text
  //                 style={[fonts.semiBold, fontSize.p2, { color: '#9295a5' }]}
  //               >
  //                 Add Member
  //               </Text>
  //             </TouchableOpacity>
  //           )}
  //           <View
  //             style={{
  //               flexDirection: 'row',
  //               alignItems: 'center',
  //               justifyContent: 'center',
  //               marginVertical: 12,
  //             }}
  //           >
  //             <Text
  //               style={[
  //                 fonts.semiBold,
  //                 fontSize.p0,
  //                 {
  //                   color: '#9295a5',
  //                   letterSpacing: 1.3,
  //                   alignItems: 'center',
  //                   lineHeight: 14,
  //                 },
  //               ]}
  //             >
  //               {membersCountChannel} TEAM MEMBERS
  //             </Text>
  //             <View style={styles.divider} />
  //           </View>
  //         </View>
  //       )}
  //     </View>
  //   );
  // };

  // const changeChannelType = (type: string) => {
  //   let channelObj = {
  //     accessType: type,
  //     channelId: channelDetails.id,
  //   };
  //   changeChannelAccessType({ channelObj });
  //   setIsChannelDetailsModal(false);
  // };

  // const leaveChannel = () => {
  //   let channelObj = {
  //     channelId: channelDetails.id,
  //     userId: user.id,
  //     workspaceId: channelDetails.workspaceId,
  //     linkedWorkspaceId: channelDetails?.linkedWorkspaceId ?? '',
  //   };
  //   handleLeaveChannelToServer({ channelObj });
  //   setIsChannelDetailsModal(false);
  //   // linkTo(`/admin/channels/chat?channelID=${props.defaultChannelId}`);
  // };

  // const makeAdmin = () => {
  //   let channelObj = {
  //     userRole: 'admin',
  //     channelId: id,
  //     userId: selectedItem?.user?.id,
  //   };
  //   changeMemberRole({ channelObj });
  //   setShowModal(false);
  // };

  // const removeMember = () => {
  //   removeChannelMember({
  //     channelId: id,
  //     userId: selectedItem?.user?.id,
  //   });
  //   setShowModal(false);
  // };
  // const renderWebActions = (item) => {
  //   return (
  //     <RenderWebAction
  //       makeAdmin={makeAdmin}
  //       removeMember={removeMember}
  //       item={item}
  //       onClickActions={() => setSelectedItem(item)}
  //       role={role}
  //       user={user}
  //     />
  //   );
  // };

  // const renderNavBar = () => (
  //   <View>
  //     <Header
  //       title={channelDetails?.channelName ?? 'unknown'}
  //       membersCount={membersCountChannel ?? 0}
  //       goBack={() => navigation.goBack()}
  //       accessType={channelDetails?.accessType ?? 'PVT'}
  //       onPressEdit={() => {
  //         if (!isWeb()) {
  //           linkTo(
  //             `/admin/channels/editChannel?channelID=${channelDetails.id}`
  //           );
  //         } else {
  //           onEdit();
  //         }
  //       }}
  //       profilePic={profilePic}
  //       isDefaultChannel={!channelDetails?.isDefault}
  //       onShowChannelDetailsModal={() => setIsChannelDetailsModal(true)}
  //       onCloseChannelDetails={onCloseChannelDetails}
  //     />
  //   </View>
  // );

  // const renderContent = () => {
  //   return (
  //     <View
  //       style={{ marginBottom: channelDetails?.members?.length > 2 ? 400 : 0 }}
  //     >
  //       {renderHeader()}
  //       {channelDetails?.members?.map((item, index) => (
  //         <ChannelMemberItem
  //           key={index}
  //           item={item}
  //           onClickActions={onClickActions}
  //           renderWebActions={renderWebActions}
  //         />
  //       ))}
  //       {/* {Array.from(Array(30).keys()).map((i) => (
  //         <View
  //           key={i}
  //           style={{
  //             padding: 15,
  //             alignItems: 'center',
  //             justifyContent: 'center',
  //           }}>
  //           <Text>Item {i + 1}</Text>
  //         </View>
  //       ))} */}
  //     </View>
  //   );
  // };

  // const title = () => {
  //   let name = channelDetails?.channelName ?? 'unknown';

  //   return (
  //     <View
  //       style={{
  //         marginHorizontal: 15,
  //       }}
  //     >
  //       <View
  //         style={{
  //           height: 70,
  //           justifyContent: 'space-between',
  //           flexDirection: 'row',
  //           alignItems: 'center',
  //         }}
  //       >
  //         <Pressable onPress={() => navigation.goBack()}>
  //           <Icon
  //             type="ionicon"
  //             name="chevron-back"
  //             color={colors.white}
  //             size={32}
  //             style={{
  //               alignItems: 'center',
  //               justifyContent: 'center',
  //               marginLeft: -5,
  //             }}
  //           />
  //         </Pressable>
  //         <View style={{ flexDirection: 'row' }}>
  //           <Pressable
  //             style={{ marginRight: 20 }}
  //             onPress={() => {
  //               if (!isWeb()) {
  //                 linkTo(
  //                   `/admin/channels/editChannel?channelID=${channelDetails.id}`
  //                 );
  //               } else {
  //                 onEdit();
  //               }
  //             }}
  //           >
  //             <Icon type="material" name="mode-edit" size={24} color="#fff" />
  //           </Pressable>
  //           {!channelDetails?.isDefault && (
  //             <Pressable onPress={() => setIsChannelDetailsModal(true)}>
  //               <Icon
  //                 type="material-community"
  //                 name="dots-vertical"
  //                 size={24}
  //                 color="#fff"
  //               />
  //             </Pressable>
  //           )}
  //         </View>
  //       </View>
  //       <CustomAvatar
  //         style={styles.headerMobileImageStyle}
  //         userName={name}
  //         source={profilePic}
  //         title={imageTitle(name, 1)}
  //       />
  //       <LinearGradient
  //         colors={['#000', '#65000000']}
  //         start={{ y: 3.0, x: 0.0 }}
  //         end={{ y: 0.0, x: 0.0 }}
  //         style={styles.linearGradient}
  //       >
  //         <View
  //           style={{
  //             flexDirection: 'row',
  //             alignItems: 'center',
  //             marginTop: channelDetails?.accessType !== 'PVT' ? 15 : 0,
  //           }}
  //         >
  //           <Text
  //             style={[
  //               fonts.regular,
  //               {
  //                 color: colors.white,
  //                 fontSize: 30,
  //                 lineHeight: 36,
  //               },
  //             ]}
  //           >
  //             {titleTruncate(name, 21)}
  //           </Text>
  //           {channelDetails?.accessType === 'PVT' && (
  //             <View
  //               style={{
  //                 backgroundColor: '#e85b49',
  //                 paddingHorizontal: 5,
  //                 height: 25,
  //                 alignItems: 'center',
  //                 justifyContent: 'center',
  //                 flexDirection: 'row',
  //                 marginLeft: 5,
  //                 borderRadius: 3,
  //               }}
  //             >
  //               <Icon type="material" name="lock" size={12} color="#fff" />
  //               <Text
  //                 style={[
  //                   fonts.semiBold,
  //                   fontSize.p0,
  //                   {
  //                     color: colors.white,
  //                     letterSpacing: 1,
  //                     paddingHorizontal: 4,
  //                   },
  //                 ]}
  //               >
  //                 PRIVATE
  //               </Text>
  //             </View>
  //           )}
  //         </View>
  //         {channelDetails?.accessType === 'PVT' && (
  //           <Text
  //             style={[
  //               fonts.semiBold,
  //               fontSize.p1,
  //               {
  //                 color: colors.white,
  //                 letterSpacing: 1.4,
  //                 opacity: 0.5,
  //                 marginLeft: 2,
  //               },
  //             ]}
  //           >
  //             {membersCountChannel} TEAM MEMBERS
  //           </Text>
  //         )}
  //       </LinearGradient>
  //     </View>
  //   );
  // };

  // console.log('channelDetails', channelDetails, role);

  // let backgroundColor = isWeb() ? '#1b1c23' : '#1ec17f';
  // let navbarColor = isWeb() ? '#1b1c23' : '#020203';
  // let count = membersCountChannel
  //   ? `${membersCountChannel} TEAM MEMBERS`
  //   : '0 TEAM MEMBERS';

  // let button =
  //   channelDetails?.accessType === 'PVT'
  //     ? privateChannelActions
  //     : publicChannelActions;
  // let actionButton =
  //   channelDetails?.linkedWorkspaceId !== ''
  //     ? linkedWorkSpaceChannelActions
  //     : button;

  // return (
  //   <View style={{ flex: 1 }}>
  //     {isAvatar && !isWeb() ? (
  //       <ReactNativeParallaxHeader
  //         // headerMinHeight={HEADER_HEIGHT}
  //         headerMaxHeight={HEADER_MAX_HEIGHT}
  //         // extraScrollHeight={20}
  //         alwaysShowNavBar={false}
  //         alwaysShowTitle={false}
  //         navbarColor={navbarColor}
  //         titleStyle={styles.titleStyle}
  //         title={title()}
  //         // backgroundImageScale={1.2}
  //         backgroundColor={backgroundColor}
  //         renderNavBar={renderNavBar}
  //         renderContent={renderContent}
  //         containerStyle={styles.container}
  //         // innerContainerStyle={{marginHorizontal: 15}}
  //       />
  //     ) : (
  //       <View style={{ flex: 1 }}>
  //         <Header
  //           title={channelDetails?.channelName ?? 'unknown'}
  //           membersCount={membersCountChannel ?? 0}
  //           goBack={() => navigation.goBack()}
  //           accessType={channelDetails?.accessType ?? 'PVT'}
  //           onShowChannelDetailsModal={() => setIsChannelDetailsModal(true)}
  //           onCloseChannelDetails={onCloseChannelDetails}
  //           isDefaultChannel={!channelDetails?.isDefault}
  //           profilePic={profilePic}
  //           role={role}
  //           isMemberNotPresent={isMemberNotPresent}
  //           onPressEdit={() => {
  //             if (!isWeb()) {
  //               linkTo(
  //                 `/admin/channels/editChannel?channelID=${channelDetails.id}`
  //               );
  //             } else {
  //               onEdit();
  //             }
  //           }}
  //         />
  //         <View style={styles.container}>
  //           <FlatList
  //             showsVerticalScrollIndicator={false}
  //             data={memberSort(channelDetails?.members) ?? []}
  //             ListHeaderComponent={renderHeader}
  //             renderItem={(item) => {
  //               return (
  //                 <ChannelMemberItem
  //                   item={item.item}
  //                   onClickActions={onClickActions}
  //                   renderWebActions={renderWebActions}
  //                   userRole={role}
  //                   user={user}
  //                   isMemberNotPresent={isMemberNotPresent}
  //                 />
  //               );
  //             }}
  //             ListFooterComponent={() => <View style={{ height: 100 }} />}
  //           />
  //         </View>
  //       </View>
  //     )}
  //     {selectedItem?.user?.id !== user?.id && role === 'admin' && showModal && (
  //       <MobileActionModal
  //         isModalVisible={showModal}
  //         onModalClose={() => {
  //           setShowModal(false);
  //         }}
  //         makeAdmin={makeAdmin}
  //         removeMember={removeMember}
  //         title={selectedItem?.user?.firstName ?? 'unknown'}
  //         subTitle={selectedItem?.user?.mobile.slice(3)}
  //         isTitle={true}
  //         actionButton={[
  //           selectedItem.role !== 'admin' && {
  //             title: 'Promote As Admin',
  //             type: 'admin',
  //           },
  //           {
  //             title: 'Remove Member',
  //             type: 'remove',
  //           },
  //           { title: 'Cancel', type: 'cancel' },
  //         ]}
  //       />
  //     )}
  //     {isChannelDetailsModal && (
  //       <MobileActionModal
  //         isModalVisible={isChannelDetailsModal}
  //         onModalClose={() => {
  //           setIsChannelDetailsModal(false);
  //         }}
  //         changeChannelType={changeChannelType}
  //         leaveChannel={leaveChannel}
  //         isTitle={true}
  //         title={channelDetails?.channelName ?? 'unknown'}
  //         subTitle={count}
  //         channelType={channelDetails?.accessType}
  //         actionButton={actionButton}
  //       />
  //     )}
  //   </View>
  // );
  return <View />
};

const styles = EStyleSheet.create({
  container: {
    paddingHorizontal: '20rem',
    paddingTop: '20rem',
    flex: 1,
    backgroundColor: '#1b1c23',
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#292933',
    marginLeft: '8rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textStyle: {
    lineHeight: '20rem',
    paddingVertical: '15rem',
  },
  addmemberView: {
    flexDirection: 'row',
    height: 50,
    backgroundColor: '#25262f',
    borderRadius: '6rem',
    marginVertical: '6rem',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  imageStyle: {
    width: '52rem',
    height: '52rem',
    borderRadius: '26rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderColor: '#21222b',
    borderWidth: 4,
    backgroundColor: '#9295a5',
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
    width: '100%',
  },
  subMainHeaderForNameMember: {
    width: '85%',
  },
  mainHeaderForNameMember: {
    marginTop: 20,
    flexDirection: 'row',
  },
});

const mapStateToProps = ({}, props) => {
  // let id = props.route?.params?.channelID ?? '';
  // //@ts-ignore
  // let channelDetails = channelsOperations.getChannelById(id);
  // let user = userOperations.getUser();
  // //@ts-ignore
  // const workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  // const defaultChannelId = workspaceData?.defaultChannelId ?? '';
  // return {
  //   channelDetails,
  //   user,
  //   defaultChannelId,
  //   id,
  //   workspaceData,
  // };
};

const mapDispatchToProps = {
  // getChannelMembers: channelsOperations.getChannelMembers,
  // changeMemberRole: channelsOperations.makeMemberAsAdmin,
  // removeChannelMember: channelsOperations.removeChannelMember,
  // changeChannelAccessType: channelsOperations.changeChannelAccessType,
  // handleLeaveChannelToServer: channelsOperations.leaveChannel,
};

export default connect(mapStateToProps, mapDispatchToProps)(ChannelDetails);
