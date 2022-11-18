import React from 'react';
// import { View, Text } from 'react-native';
// import { Dimensions, InteractionManager, BackHandler } from 'react-native';
// import _isEmpty from 'lodash/isEmpty';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// import LinearGradient from 'react-native-linear-gradient';
// import { bindActionCreators } from 'redux';
// import { connect } from 'react-redux';
// // import Conversation from './Conversation';
// import ChatHeader from './ChatHeader';
// import { useAppSelector } from '@zonofi/seller-utilities';
// import { getChannelById, getUserData } from '@zonofi/seller-rtk-store';

// /* eslint-disable-next-line */
// export interface ChatBoxProps {}

// const messages = [
//   {
//     status: 'RCVDACKD',
//     additionalInfo: [],
//     contentType: 'text',
//     text: 'hi',
//     channelID: '28b9633f-a2e3-425a-a020-68c93d7f40d8',
//     senderID: 'fb027b46-30e1-47f9-a910-0507062b9ca3',
//     system: false,
//     messageType: '',
//     location: [],
//     isChannel: true,
//     repliedFor: '',
//     _id: '5292313d-c4a0-4363-acdb-637e015d8157',
//     data: {
//       channelType: 'T',
//     },
//     createdAt: 1668156470236,
//     user: {
//       city: null,
//       isTappitUser: true,
//       subtitle: null,
//       firstName: 'Dutch5144',
//       mobile: '0910000000514',
//       lastName: '',
//       systemLastName: '',
//       systemFirstName: 'Dutch5144',
//       id: 'fb027b46-30e1-47f9-a910-0507062b9ca3',
//       workspaceId: 'dd1c8978-919a-4faf-8780-a7f1a80d52c7',
//       avatar: {
//         mimeType: 'image/jpeg',
//         contentUrl: 'fb027b46-30e1-47f9-a910-0507062b9ca3.jpeg',
//         mediaID: 'dd8217a6-65ba-42a0-b42a-8f2f3d2054c8',
//         channelID: '',
//         userID: 'fb027b46-30e1-47f9-a910-0507062b9ca3',
//         localPath: '',
//         isLoading: false,
//         messageID: '',
//         contentType: 'image',
//         storageStatus: 'P',
//       },
//       inPhoneBook: true,
//       email: 'dutch514@test.com',
//       lastAccessedTime: 0,
//     },
//     isInDB: false,
//   },
//   {
//     status: 'RCVDACKD',
//     additionalInfo: [],
//     contentType: 'text',
//     text: 'hi',
//     channelID: '28b9633f-a2e3-425a-a020-68c93d7f40d8',
//     senderID: 'fb027b46-30e1-47f9-a910-0507062b9ca3',
//     system: false,
//     messageType: '',
//     location: [],
//     isChannel: true,
//     repliedFor: '',
//     _id: '2f3352fe-4e11-45f5-91ea-330ed98fba54',
//     data: {
//       channelType: 'T',
//     },
//     createdAt: 1668065209364,
//     user: {
//       city: null,
//       isTappitUser: true,
//       subtitle: null,
//       firstName: 'Dutch5144',
//       mobile: '0910000000514',
//       lastName: '',
//       systemLastName: '',
//       systemFirstName: 'Dutch5144',
//       id: 'fb027b46-30e1-47f9-a910-0507062b9ca3',
//       workspaceId: 'dd1c8978-919a-4faf-8780-a7f1a80d52c7',
//       avatar: {
//         mimeType: 'image/jpeg',
//         contentUrl: 'fb027b46-30e1-47f9-a910-0507062b9ca3.jpeg',
//         mediaID: '0aa0cce8-e2ab-4fcb-817c-cdde51970f7f',
//         channelID: '',
//         userID: 'fb027b46-30e1-47f9-a910-0507062b9ca3',
//         localPath: '',
//         isLoading: false,
//         messageID: '',
//         contentType: 'image',
//         storageStatus: 'P',
//       },
//       inPhoneBook: true,
//       email: 'dutch514@test.com',
//       lastAccessedTime: 0,
//     },
//     isInDB: false,
//   },
//   {
//     status: 'RCVDACKD',
//     additionalInfo: [],
//     contentType: 'document',
//     text: '',
//     channelID: '28b9633f-a2e3-425a-a020-68c93d7f40d8',
//     senderID: 'fb027b46-30e1-47f9-a910-0507062b9ca3',
//     system: false,
//     messageType: '',
//     location: [],
//     isChannel: true,
//     repliedFor: '',
//     _id: '2c582c05-3520-43cb-a7a4-ac40667aae2d',
//     data: {
//       items: ['3b624582-b75f-45ea-8edf-7c7cc5c015f8'],
//     },
//     createdAt: 1666009342784,
//     user: {
//       city: null,
//       isTappitUser: true,
//       subtitle: null,
//       firstName: 'Dutch5144',
//       mobile: '0910000000514',
//       lastName: '',
//       systemLastName: '',
//       systemFirstName: 'Dutch5144',
//       id: 'fb027b46-30e1-47f9-a910-0507062b9ca3',
//       workspaceId: 'dd1c8978-919a-4faf-8780-a7f1a80d52c7',
//       avatar: {
//         mimeType: 'image/jpeg',
//         contentUrl: 'fb027b46-30e1-47f9-a910-0507062b9ca3.jpeg',
//         mediaID: '473336c1-8511-4bb2-950e-3ebb7a65980d',
//         channelID: '',
//         userID: 'fb027b46-30e1-47f9-a910-0507062b9ca3',
//         localPath: '',
//         isLoading: false,
//         messageID: '',
//         contentType: 'image',
//         storageStatus: 'P',
//       },
//       inPhoneBook: true,
//       email: 'dutch514@test.com',
//       lastAccessedTime: 0,
//     },
//     isInDB: false,
//   },
//   {
//     status: 'RCVDACKD',
//     additionalInfo: [],
//     contentType: 'image',
//     text: '',
//     channelID: '28b9633f-a2e3-425a-a020-68c93d7f40d8',
//     senderID: 'fb027b46-30e1-47f9-a910-0507062b9ca3',
//     system: false,
//     messageType: '',
//     location: [],
//     isChannel: true,
//     repliedFor: '',
//     _id: 'fa844a15-4d24-421f-8504-743f2ab3a445',
//     data: {
//       items: ['e402e282-da0e-4eaf-afbf-5917b2bd1f69'],
//     },
//     createdAt: 1666009026451,
//     user: {
//       city: null,
//       isTappitUser: true,
//       subtitle: null,
//       firstName: 'Dutch5144',
//       mobile: '0910000000514',
//       lastName: '',
//       systemLastName: '',
//       systemFirstName: 'Dutch5144',
//       id: 'fb027b46-30e1-47f9-a910-0507062b9ca3',
//       workspaceId: 'dd1c8978-919a-4faf-8780-a7f1a80d52c7',
//       avatar: {
//         mimeType: 'image/jpeg',
//         contentUrl: 'fb027b46-30e1-47f9-a910-0507062b9ca3.jpeg',
//         mediaID: '473336c1-8511-4bb2-950e-3ebb7a65980d',
//         channelID: '',
//         userID: 'fb027b46-30e1-47f9-a910-0507062b9ca3',
//         localPath: '',
//         isLoading: false,
//         messageID: '',
//         contentType: 'image',
//         storageStatus: 'P',
//       },
//       inPhoneBook: true,
//       email: 'dutch514@test.com',
//       lastAccessedTime: 0,
//     },
//     isInDB: false,
//   },
// ];

// export const ChatBox: React.FC<ChatBoxProps> = ({}) => {
//   const channelID = props.channelID ?? route?.params?.channelID ?? '';
//   const channel = getChannelById(channelID);
//   const user = useAppSelector(getUserData);
//   const [selectedMessage, setSelectedMessage] = React.useState({});
//   const [replyingFor, setReplyingFor] = React.useState({});
//   const [dontShowLoadEarlier, setDontShowLoadEarlier] = React.useState({});
//   const [isLoadingEarlier, setIsLoadingEarlier] = React.useState({});
//   const [isImagesModalActive, setIsImagesModalActive] = React.useState(false);
//   const [isDocumentModalActive, setIsDocumentModalActive] =
//     React.useState(false);
//   const [isPreviewImageModalActive, setIsPreviewImageModalActive] =
//     React.useState(false);
//   const [hideInput, setHideInput] = React.useState(false);
//   const [modeType, setModeType] = React.useState('');
//   const MESSAGE_COUNT = 20;

//   // console.log('route in app', route, channelID, props);

//   // const hardwareBackPress = () => {
//   //   if (
//   //     isImagesModalActive ||
//   //     isPreviewImageModalActive ||
//   //     isDocumentModalActive
//   //   ) {
//   //     setIsImagesModalActive(false);
//   //     setIsPreviewImageModalActive(false);
//   //     setIsDocumentModalActive(false);
//   //   } else {
//   //     navigation.goBack();
//   //   }
//   //   return true;
//   // };

//   // React.useEffect(() => {
//   //   BackHandler.addEventListener('hardwareBackPress', hardwareBackPress);
//   //   return () => {
//   //     BackHandler.removeEventListener('hardwareBackPress', hardwareBackPress);
//   //   };
//   // }, [isImagesModalActive, isPreviewImageModalActive, isDocumentModalActive]);

//   React.useEffect(() => {
//     InteractionManager.runAfterInteractions(() => {
//       const { channel } = props;
//       // console.log('channel in mount chats234', channel);
//       if (!_isEmpty(channel)) {
//         getMessagesFromPubnub();
//       }
//     });
//     // setIsImagesModalActive(false);
//     // setIsPreviewImageModalActive(false);
//     // setIsDocumentModalActive(false);
//   }, [channelID]);

//   React.useEffect(() => {
//     buildLocalStorage();
//   }, [isFocused]);

//   const buildLocalStorage = async () => {
//     let type = await AsyncStorage.getItem('modeType');
//     setModeType(type);
//   };

//   React.useEffect(() => {
//     InteractionManager.runAfterInteractions(() => {
//       const { channel } = props;
//       // console.log('channel in mount chats', channel);

//       if (!channel) {
//         alert('Problem loading chats! Please try again.');
//         // navigation.navigate('Chats');
//       } else {
//         const { name: routeName, params } =
//           NavigationService?.getCurrentRoute();

//         const paramsChannelID =
//           channel.channelType === ThreadTypesEnum.Thread
//             ? params?.threadChannelID
//             : params?.channelID;
//         // console.log('clear count', routeName, params);
//         /*
//        channels - (web)
//        chat- (mobile)
//        */
//         if (routeName) {
//           if (
//             [
//               'channels',
//               'Channels',
//               'chat',
//               'Chat',
//               'threads',
//               'ThreadsChat',
//             ].includes(routeName) &&
//             paramsChannelID === channel.id
//           ) {
//             props.resetMessageCount({ channelID: channel.id });
//           }
//         }
//       }
//     });
//   }, [channelID, props.channel.unreadMessageCount]);

//   const { width, height } = Dimensions.get('window');
//   // console.log('dim', width, height);
//   let isIpad = false;
//   if (width < 1024) {
//     isIpad = true;
//   }

//   // console.log('messages3432423', channel);

//   let headerCount = channel?.membersCount?.count ?? channel?.membersCount;
//   let membersCountChannel = channel?.accessType === 'PVT' ? headerCount : 0;
//   const handleSelectedMessage = (msg) => {
//     setSelectedMessage(msg);
//   };
//   const handleReply = (msg) => {
//     // console.log('handleReply', msg);
//     if (msg) {
//       setReplyingFor(msg);
//     }
//   };

//   const resetReplyingFor = () => {
//     setReplyingFor({});
//   };

//   const onShowOverlay = (bool) => {
//     setIsImagesModalActive(bool);
//   };

//   const onShowPreviewImage = (bool) => {
//     setIsPreviewImageModalActive(bool);
//   };

//   const onShowPreviewDocuments = (bool) => {
//     // console.log('onShowPreviewDocuments', bool);
//     setIsDocumentModalActive(bool);
//   };

//   ///// Logic for keyBoard disable state
//   React.useEffect(() => {
//     if (props.channel.accessType === 'ALL') {
//       setHideInput(false);
//     } else {
//       props.channel &&
//         props.channel.members &&
//         props.channel.members.map((el) => {
//           if (props.user.id === el.user.id) {
//             if (el.isRemoved === true || el.hasLeft === true) {
//               setHideInput(true);
//             } else {
//               setHideInput(false);
//             }
//           }
//         });
//     }
//   }, [props.channel]);

//   return (
//     <LinearGradient
//       colors={['#21222b', '#000000']}
//       start={{ y: 0.0, x: 0.0 }}
//       end={{ y: 1.0, x: 0.0 }}
//       style={{
//         flex: 1,
//       }}
//     >
//       <Conversation
//         messages={messages}
//         user={user}
//         channelItem={channel}
//         addChannelMessages={addChannelMessages}
//         handleSelectedMessage={handleSelectedMessage}
//         selectedMessage={selectedMessage}
//         handleReply={handleReply}
//         replyingFor={replyingFor}
//         onShowPreviewImage={onShowPreviewImage}
//         isPreviewImageModalActive={isPreviewImageModalActive}
//         // resetReplyingFor={resetReplyingFor}
//         deleteChannelMessagesFromUI={deleteChannelMessagesFromUI}
//         loadEarlierMessages={() => getMessagesFromPubnub()}
//         showLoadEarlier={!dontShowLoadEarlier[channelID]}
//         isModalImage={isImagesModalActive}
//         setIsImagesModalActive={setIsImagesModalActive}
//         setIsDocumentModalActive={setIsDocumentModalActive}
//         onShowPreviewDocuments={onShowPreviewDocuments}
//         isPreviewDocuments={isDocumentModalActive}
//         onShowOverlay={onShowOverlay}
//         isLoadingEarlier={isLoadingEarlier[channelID] || false}
//         openForwardModal={props.openForwardModal}
//         modeType={modeType}
//         // threadsData={threadsData}
//         hideInput={hideInput}
//       />
//     </LinearGradient>
//   );
// };
