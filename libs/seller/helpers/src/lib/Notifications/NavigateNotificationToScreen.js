/* eslint-disable arrow-parens */
// import NavigationService from '../Common/Utils/NavigationService';
import queryString from 'query-string';
import axios from 'axios';
// import Api from '../Middlewares/Api';
import moment from 'moment';
// import { createUUID } from './CreateUUID';

// removed seller store

// import { userOperations } from '@zonofi/seller-store';

// export const navigateLinkToScreen = async (url, queryInputs) => {
//   // ["path": "zono://Offers/Chat/:deal_5ce3983532e63208ceb24e2a_0d186e47-0055-4d04-9e4a-f9bc8bf1558a_4b5d2c28-d365-4fed-b021-9a564bc44b56"

//   // --> new flow
//   // const offerChatFromPrivateChat = 'zono://Offers/Chat/:channelID',
//   // const contactThread = 'zono://Chats/ContactThread/:contactThreadID'
//   // const forward = 'zono://Forward',
//   // "http://www.zonoapp.com/Dashboard"
//   // "http://www.zonoapp.com/NewChat"
//   // "http://www.zonoapp.com/Trade"
//   // "http://www.zonoapp.com/CreateGroup"
//   // "http://www.zonoapp.com/Chats/ContactThread/:contactThreadID"
//   // "http://www.zonoapp.com/Offers/Chat/:channelID"
//   // "http://www.zonoapp.com/Forward"
//   // "http://www.zonoapp.com/Invite"

//   // const channelID =
//   //  'deal_5bcecf0d32e63208ce0d824e_f5b79ec6-4861-4833-b821-c4206fe5ca7b';
//   //  // console.log('navigateLink');
//     let user = userOperations.getUser();
//     // console.log('user',user);

//   if (!(user &&  user.firstName)) {
//     return false;
//   }

//   const delimiter = '://';
//   //  // console.log('url', url);
//   if(url.includes('://')){
//     let path = url.split(delimiter)[1];
//     // console.log('host---paths', path);

//     if (path.startsWith('www.zonoapp.com')) {
//       path = path.split('.com/')[1];
//     }
//     if (path.startsWith('zonoapp.page.link')) {
//       path = path.split('.link/')[1];
//     }
//     if (path.startsWith('link.zonoapp.com')) {
//       path = path.split('.com/')[1];
//     }
//     // console.log('path', path);
//   }

//   if (path.startsWith('Dashboard')) {
//     NavigationService.navigate('Dashboard');
//   } else if (path.startsWith('Forward')) {
//     NavigationService.navigate('Forward');
//   } else if (path.startsWith('NewChat')) {
//     NavigationService.navigate('NewChatSelectContact');
//   } else if (path.startsWith('Trade')) {
//     NavigationService.navigate('Trade');
//   } else if (path.startsWith('CreateGroup')) {
//     NavigationService.navigate('ContactsCreateGroupScreen');
//   } else if (path.startsWith('CreateRateCardList')) {
//     NavigationService.navigate('ContactsCreateGroupScreen', {
//       fromHomeScreen: true,
//       isRateCardFlow: true,
//     });
//   } else if (path.startsWith('Invite')) {
//     NavigationService.navigate('Chats', {
//       showInviteModal: true,
//     });
//   } else if (path.startsWith('Chats/ContactThread')) {
//     const contactThreadID = path.split(':')[1];
//     NavigationService.navigate('PrivateChats', {
//       contactThreadID,
//     });
//   } else if (path.startsWith('Offers/Chat')) {
//     // console.log('NOTIFICATION', path);
//     const channelID = path.split(':')[1];
//     let dealID = channelID.split('_')[2];
//     if (channelID.split('_').length > 3) {
//       dealID = `${dealID}_${channelID.split('_')[3]}`;
//     }
//     // console.log('NOTIFICATION CHANNEL ID', channelID);
//     // console.log('NOTIFICATION DEAL ID', dealID);

//     NavigationService.navigate('OfferChats', {
//       channelID,
//       dealID,
//     });
//   } else if (path.startsWith('share-offer')) {
//     // if not found relevant path
//     // console.log('navigateLinkToScreen share-offer queryInputs: ', queryInputs);
//     // let parsed = null(!queryInputs)
//     //   ? (parsed = queryString.parse(path.replace('share-offer', '')))
//     //   : (parsed = queryInputs);
//     // // console.log('navigateLinkToScreen Query', parsed);
//     // // console.log("Account", Object.values(parsed));
//     const userData = User.get()[0];
//     const userToContactData = {
//       mobile: userData.mobile,
//       firstName: userData.firstName,
//       lastName: userData.lastName,
//       company: userData.company,
//       email: userData.email,
//       _id: userData._id,
//       avatar: userData.avatar,
//       name: userData.name,
//       isTappitUser: true,
//       inPhoneBook: true,
//       systemFirstName: userData.firstName,
//       systemLastName: '',
//       lastAccessedTime: 0,
//       city: userData.city,
//       subtitle: userData.subtitle,
//     };

//     NavigationService.navigate('PrivateChats', {
//       contactThreadID: queryInputs.senderId,
//       dealID: queryInputs.refId,
//     });
//     const data = await Api.post('/dealalerts/subscribe', {
//       dealID: queryInputs.refId,
//       contactList: [userToContactData],
//       _v: getMessageTypeVersion('SDAC')
//     });
//     // console.log('APIDATA', data);

//     //  dispatch(fetchDealAlertsFromApiForShare({dealID:parsed.dealID,contactList:[userToContactData]}));
//   } else if (path.startsWith('share-catalogue')) {
//     // if not found relevant path
//     // console.log(
//       'navigateLinkToScreen share-catalogue queryInputs: ',
//       queryInputs
//     );
//     // let parsed = null(!queryInputs)
//     //   ? (parsed = queryString.parse(path.replace('share-offer', '')))
//     //   : (parsed = queryInputs);
//     // // console.log('navigateLinkToScreen Query', parsed);
//     // // console.log("Account", Object.values(parsed));
//     const userData = User.get()[0];
//     if (queryInputs.senderId !== userData._id) {
//       let response ;
//       if (!Catalogue.byPK(queryInputs.refId)) {
//        response = await Api.post('/catalogue/subscribe', {
//           catalogueID: queryInputs.refId,
//           contactID: userData._id,
//           _v: getMessageTypeVersion("CTLG")
//         });

//         // console.log('APIDATA', response.data);
//             if(response.data.status != '1'){
//               let sender = response.data.user;
//               let contactThreadObj =  ContactThreads.byPK(sender._id);
//               if(!contactThreadObj){
//                 let newContactThread = getNewContactThread(sender,userData);
//                 await ContactThreads.create(newContactThread,true);
//                }
//               NavigationService.navigate('PrivateChats', {
//                 contactThreadID: queryInputs.senderId,
//                 catalogueID: queryInputs.refId,
//               });

//             }else{
//               NavigationService.navigate('Chats');

//             }
//       }else{
//         NavigationService.navigate('PrivateChats', {
//           contactThreadID: queryInputs.senderId,
//           catalogueID: queryInputs.refId,
//         });

//       }

//     } else {
//       NavigationService.navigate('Chats');
//     }

//     //  dispatch(fetchDealAlertsFromApiForShare({dealID:parsed.dealID,contactList:[userToContactData]}));
//   } else {
//     // if not found relevant path
//     // console.log('relevant path not founde', path);
//     NavigationService.navigate('Chats');
//   }
// };

export const navigatePathToScreen = (linkTo, path, params) => {
  // let user = userOperations.getUser();
  let newParams;

  if (typeof params === 'string' || params instanceof String) {
    newParams = JSON.parse(params);
  } else {
    newParams = params;
  }
  // console.log('params in NavPathToScreen', user, path, params, newParams);

  // if (!(user && user.firstName)) {
  //   return false;
  // }

  if (path.startsWith('/Channels')) {
    linkTo('/admin/channels');
  } else if (path.startsWith('/Chat')) {
    let { channelId } = newParams;
    linkTo(`/admin/channels/chat/?channelID=${channelId}`);
  } else if (path.startsWith('/Ledger/Details')) {
    linkTo(`/admin/ledger/ledgerDetails?id=${newParams.partyWorkspaceId}`);
  } else if (path.startsWith('/Cheque/Details')) {
    linkTo(
      `/admin/chequebook/chequebookdetails?id=${newParams.partyWorkspaceId}&partyType=${newParams.partyType}`
    );
  } else if (path.startsWith('/Order/Details')) {
    linkTo(
      `/admin/channels/appswebview?id=${newParams.channelId}&orderId=${newParams.orderId}`
    );
  } else {
    // if not found relevant path
    // console.log('relevant path not founde', path);
    // NavigationService.navigate('Channels');
    linkTo('/admin/channels');
  }
};
