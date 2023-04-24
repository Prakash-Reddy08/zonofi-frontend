import _isEmpty from 'lodash/isEmpty';
import _forEach from 'lodash/forEach';

// removed seller store

// import { userOperations, contactsOperations } from '@zonofi/seller-store';
// import { dispatch } from '@zonofi/seller-store';
import { pubnubService } from './PubnubService';
// import {getContactName} from '../State/Utils/getContactName';

/*
 History
*/
export const getLastHistoryTimeStamp = () => {
  // const user = userOperations.getUser();
  let historyTimeStamp;

  // if (user && user.historyTimestamp > 0) {
  //   // this.isFirstTime = false;
  //   historyTimeStamp = user.historyTimestamp;
  //   // historyTimeStamp = new Date().getTime() - 3600 * 24 * 7 * 1000;
  //   // this.isFirstTime = true;
  // } else {
  //   historyTimeStamp = new Date().getTime() - 3600 * 24 * 7 * 1000;
  //   // this.isFirstTime = true;
  // }

  // console.log(
  //   'LAST HISTORY TIME STAMP 1',
  //   user.historyTimestamp,
  //   historyTimeStamp
  // );

  return historyTimeStamp;
};

export const getLastMessageTimetoken = async () => {
  // const user = userOperations.getUser();
  // let lastMessageTimetoken;
  // console.log('in final local', user);
  // if (user && user.lastMessageTimetoken > 0) {
  //   // this.isFirstTime = false;
  //   lastMessageTimetoken = user.lastMessageTimetoken;
  //   // historyTimeStamp = new Date().getTime() - 3600 * 24 * 7 * 1000;
  //   // this.isFirstTime = true;
  // } else {
  //   // lastMessageTimetoken = new Date().getTime() - 3600 * 24 * 7 * 1000;
  //   // this.isFirstTime = true;
  //   console.log('in final local 1', user);
  //   lastMessageTimetoken = await pubnubService.getLastMessageTimetoken();
  // }

  // console.log(
  //   'LAST Message TIME STAMP',
  //   user.lastMessageTimetoken,
  //   lastMessageTimetoken
  // );

  // return lastMessageTimetoken;
};

export const getValueByName = (localAdditionalInfo, name) => {
  if (name instanceof Array) {
    const result = {};
    if (localAdditionalInfo) {
      for (let i = 0; i < localAdditionalInfo.length; i++) {
        const attr = localAdditionalInfo[i];
        if (name.includes(attr.name)) {
          result[attr.name] = attr.value;
        }
      }
    }
    return result;
  } else if (localAdditionalInfo) {
    for (let i = 0; i < localAdditionalInfo.length; i++) {
      if (localAdditionalInfo[i].name === name) {
        return localAdditionalInfo[i].value;
      }
    }
    return false;
  }
};

export const replacementText = (msg, contactsInPubnubMessage) => {
  // const loggedInUserId = userOperations.getUser().id;

  // const replacement = (contactID) => {
  //   if (contactID === loggedInUserId) {
  //     return 'You';
  //   }

  //   const filteredContacts = contactsOperations.getAllContacts.filter(
  //     (contact) => contact.id === '${contactID}'
  //   );
  //   if (filteredContacts.length > 0) {
  //     // return getContactName(contactObj);
  //   } else if (contactID in contactsInPubnubMessage) {
  //     return `~${contactsInPubnubMessage[contactID].systemFirstName}`;
  //   }
  //   return false;
  // };

  // if (msg.text) {
  //   return msg.text.replace(
  //     /{\w+}/g,
  //     (all) => replacement(all.slice(1, -1)) || all
  //   );
  // }
  return '';
};

export const getContactObj = (contactObj) => {
  console.log('con check', contactObj.mobile);
  // const currentContactObj = contactsOperations.getContactById(
  //   contactObj.mobile
  // );
  // if (!_isEmpty(currentContactObj)) {
  //   contactObj.id = currentContactObj.id;
  //   contactObj.isTappitUser = currentContactObj.isTappitUser;
  //   contactObj.isWebUser = currentContactObj.isWebUser;
  //   contactObj.name =
  //     `${currentContactObj.firstName} ${currentContactObj.lastName}`.trim();
  //   contactObj.registeredOn = currentContactObj.registeredOn;
  //   contactObj.firstName = currentContactObj.firstName;
  //   contactObj.lastName = currentContactObj.lastName;
  //   return contactObj;
  // } else {
  //   if (contactObj.registeredOn) {
  //     contactObj.registeredOn = contactObj.registeredOn;
  //   }
  //   dispatch(contactsOperations.addContact(contactObj));
  //   return contactObj;
  // }
};

// export function cloneThenStoreAndReplaceContactObjs (obj) {
//   Object.entries(obj).forEach(
//     ([key, value]) => {
//       if (value instanceof Object){
//         if (value.hasOwnProperty('mobile')){
//           value = getContactObj(value)
//         }
//       }
//     }
//   );

//   function customizer (value) {
//     if (value instanceof Realm.Object) {
//       return _.cloneDeepWith ({...value}, customizer);
//     }
//     if (value instanceof Realm.Collection) {
//       return [...value].map (v => _.cloneDeepWith (v, customizer));
//     }
//   }
//   return _.cloneDeepWith (obj, customizer);
// }

export const extractContactsFromMsg = (msg, objectType) => {
  if (msg) {
    const contacts = {};
    if (objectType === 'DealChannel') {
      const dealChannel = msg;

      if (dealChannel?.parties?.buyer) {
        contacts[`${dealChannel.parties.buyer._id}`] =
          dealChannel.parties.buyer;
      }
      if (dealChannel?.parties?.seller) {
        contacts[`${dealChannel.parties.seller._id}`] =
          dealChannel.parties.seller;
      }
      contacts[`${dealChannel.latestMessage.user.id}`] =
        dealChannel.latestMessage.user;
      _forEach(dealChannel.chatMessages, (chatMessage) => {
        contacts[`${chatMessage.user.id}`] = chatMessage.user;

        const getValuesFromAdditionalInfo = getValueByName(
          chatMessage.additionalInfo,
          ['selectedContacts', 'addedBy', 'acceptedBy']
        );

        if (getValuesFromAdditionalInfo.selectedContacts) {
          const selectedContacts = JSON.parse(
            getValuesFromAdditionalInfo.selectedContacts
          );
          _forEach(selectedContacts, (selectedContact) => {
            contacts[`${selectedContact._id}`] = selectedContact;
          });
        }
        if (getValuesFromAdditionalInfo.addedBy) {
          const addedBy = JSON.parse(getValuesFromAdditionalInfo.addedBy);
          contacts[`${addedBy._id}`] = addedBy;
        }
        if (getValuesFromAdditionalInfo.acceptedBy) {
          const acceptedBy = JSON.parse(getValuesFromAdditionalInfo.acceptedBy);
          contacts[`${acceptedBy._id}`] = acceptedBy;
        }
        _forEach(chatMessage.recipients, (t) => {
          if (!contacts[t?.contact?._id]) {
            contacts[t?.contact?._id] = t.contact;
          }
        });
      });
    } else if (objectType === 'ChatMessage') {
      contacts[`${msg.user.id}`] = msg.user;

      const getValuesFromAdditionalInfo = getValueByName(msg.additionalInfo, [
        'selectedContacts',
        'addedBy',
        'acceptedBy',
        'extraInfo',
      ]);

      if (getValuesFromAdditionalInfo.selectedContacts) {
        const selectedContacts =
          typeof selectedContacts === 'string'
            ? JSON.parse(getValuesFromAdditionalInfo.selectedContacts)
            : selectedContacts;
        _forEach(selectedContacts, (selectedContact) => {
          contacts[`${selectedContact._id}`] = selectedContact;
        });
      }

      if (getValuesFromAdditionalInfo.extraInfo) {
        const extraInfo =
          typeof getValuesFromAdditionalInfo.extraInfo === 'string'
            ? JSON.parse(getValuesFromAdditionalInfo.extraInfo)
            : getValuesFromAdditionalInfo.extraInfo;
        contacts[`${extraInfo._id}`] = extraInfo;
      }

      if (getValuesFromAdditionalInfo.addedBy) {
        const addedBy =
          typeof getValuesFromAdditionalInfo.addedBy === 'string'
            ? JSON.parse(getValuesFromAdditionalInfo.addedBy)
            : getValuesFromAdditionalInfo.addedBy;
        contacts[`${addedBy._id}`] = addedBy;
      }

      if (getValuesFromAdditionalInfo.acceptedBy) {
        const acceptedBy = typeof getValuesFromAdditionalInfo.acceptedBy
          ? JSON.parse(getValuesFromAdditionalInfo.acceptedBy)
          : getValuesFromAdditionalInfo.acceptedBy;
        contacts[`${acceptedBy._id}`] = acceptedBy;
      }

      _forEach(msg.recipients, (t) => {
        if (!contacts[t?.contact?._id]) {
          contacts[`${t?.contact?._id}`] = t.contact;
        }
      });
    }
    return contacts;
  }
  return {};
};

export const randomColor = (colors) => {
  return colors[Math.floor(Math.random() * colors.length)];
};
