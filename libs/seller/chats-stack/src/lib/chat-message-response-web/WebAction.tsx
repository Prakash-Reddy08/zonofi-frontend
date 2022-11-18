import React from 'react';
// import { Text, View, TouchableOpacity } from 'react-native';
// import Popup from 'reactjs-popup';
// import Icon from 'react-native-easy-icon';
// import EStyleSheet from 'react-native-extended-stylesheet';
// import { useTheme } from 'react-native-paper';
// import { ThreadTypesEnum } from '@zonofi/shared';
// export const WebAction = (props) => {
//   const theme = useTheme();
//   //@ts-ignore
//   const { colors, fonts, fontSize } = theme;
//   const renderReply = props.renderReply || true;
//   let canDelete =
//     props.currentMessage?.user?.workspaceId === props.user?.workspaceId;
//   let viewThread;

//   if (props.currentMessage?.data?.channelType === ThreadTypesEnum.Thread) {
//     viewThread = false;
//   } else {
//     if (props.currentMessage?.data?.threadId) {
//       viewThread = true;
//     } else {
//       viewThread = false;
//     }
//   }

//   const renderItem = (title, actionType) => {
//     return (
//       <TouchableOpacity
//         onPress={() => {
//           onHandleMsgType(actionType);
//         }}
//         style={{
//           flexDirection: 'row',
//           paddingVertical: 6,
//           alignItems: 'center',
//         }}
//       >
//         {actionType === 'reply' && (
//           <Icon
//             type="material"
//             name="reply"
//             style={styles.editIcon}
//             color="#fff"
//           />
//         )}
//         {actionType === 'forward' && (
//           <Icon
//             type="entypo"
//             name="forward"
//             style={styles.editIcon}
//             color="#fff"
//           />
//         )}
//         {/* {actionType === 'share' && (
//           <Icon type='entypo' name="share" style={styles.editIcon} color="#fff" />
//         )} */}
//         {actionType === 'delete' && (
//           <Icon type="antdesign" name="delete" size={14} color="#e85b49" />
//         )}
//         <Text
//           style={[
//             fonts.regular,
//             fontSize.p1,
//             {
//               //@ts-ignore
//               color: actionType === 'delete' ? '#e85b49' : colors.white,
//               paddingLeft: 8,
//               alignItems: 'center',
//             },
//           ]}
//         >
//           {title}
//         </Text>
//       </TouchableOpacity>
//     );
//   };
//   const onHandleMsgType = (type) => {
//     switch (type) {
//       case 'delete':
//         props.onDeleteMessage();
//         break;
//       case 'forward':
//         props.onForwardMessage();
//         break;
//       case 'reply':
//         props.handleReply();
//         break;
//       // case 'share':
//       //   props.onShareToWhatsapp();
//       //   break;
//       default:
//         break;
//     }
//   };
//   return (
//     //@ts-ignore
//     <TouchableOpacity onMouseEnter={props.handleSelectedMessages}>
//       <Popup
//         trigger={
//           <View>
//             <Icon
//               type="material-community"
//               name="dots-vertical"
//               size={30}
//               color="#a1a3b4"
//               style={{ paddingRight: 10 }}
//             />
//           </View>
//         }
//         position={['bottom right', 'bottom left', 'top center']}
//         on={['hover', 'focus']}
//         closeOnDocumentClick
//       >
//         <View style={styles.popOverView}>
//           <Text style={[styles.popOverTitle, fonts.regular, fontSize.p10]}>
//             MORE OPTIONS
//           </Text>
//           {!viewThread && renderReply && renderItem('Reply', 'reply')}
//           {renderItem('Forward', 'forward')}
//           {/* {renderItem('Share', 'share')} */}
//           {canDelete && renderItem('Delete Message', 'delete')}
//         </View>
//       </Popup>
//     </TouchableOpacity>
//   );
// };
// const styles = EStyleSheet.create({
//   popOverView: {
//     backgroundColor: '#34353e',
//     // marginRight: 40,
//     paddingLeft: 15,
//     paddingVertical: 15,
//     borderRadius: 4,
//     width: 188,
//   },
//   popOverTitle: {
//     color: '#9295a5',
//     letterSpacing: 1,
//     marginBottom: 5,
//   },
//   editIcon: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     fontSize: 18,
//   },
//   popOverText: {
//     fontSize: 14,
//     color: '#ffffff',
//     fontWeight: 'bold',
//     marginTop: 8,
//   },
// });
