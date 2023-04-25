import _isEmpty from 'lodash/isEmpty';

// removed seller store

// import { workspacesOperations } from '@zonofi/seller-store';

export const NotificationMessages = (msg, type = '') => {
  console.log('NotificationMessages', msg);
  let workspace;
  // if (msg.data.workspaceId) {
  //   workspace = workspacesOperations.getWorkspaceById(msg.data.workspaceId);
  // }

  // console.log('workspace in notification messages', workspace);

  let contact;

  let contactName;

  // if(msg.dealID){
  // if (deal.sender._id === deal.owner._id) {
  contact = msg.user;
  contactName = msg.user.firstName;
  // } else {
  //   contact = Contacts.byPK(deal.sender.mobile);
  // }

  let templateTextParams = {
    name: `${contactName}`,
  };

  console.log('templateTextParams', templateTextParams);

  if (['WSIS', 'WSMC', 'CLMC'].includes(msg.messageType)) {
    let messageType = msg.messageType;
    let messageContent = '';

    if (type === 'fcm') {
      messageContent = {
        ONBD: 'Say Hello!',
      };

      if (messageType === 'WSIS') {
        if (msg.data.isTeams) {
          //Team invite sent
          messageContent = `You have received invite to join the team of ${msg.data.firmName}. Accept the invite to join the team and start participating in the team activities.`;
        } else {
          // Principal invite sent
          // messageContent = `Your firm ${workspace.spaceName} has received new connection request from ${msg.data.firmName}. Accept the invite to activate the connection.`;
        }
      } else if (messageType === 'WSMC') {
        if (msg.data.isTeams) {
          //Team invite accepted
          // messageContent = `${msg.data.userName} has accepted the team invite and joined your ${workspace.spaceName} team on ZONO`;
        } else {
          // Principal invite accepted
          messageContent = `${msg.data.firmName} has accepted the connection request and the connection is active now.`;
        }
      } else if (messageType === 'CLMC') {
        if (msg.messageSubType === 'CLMA') {
          // member added
          messageContent = `You have been added to the channel ${msg.data.channelName} by the admin of your team`;
        } else {
          messageContent = `${msg.user.firstName} created a channel ${msg.data.channelName}`;
        }
      } else if (messageType === 'VOTC') {
        messageContent = `New vouchers are loaded in the system for your firm ${msg.data.partyWorkspaceName} by ${msg.data.spaceName}`;
      } else if (messageType === 'LEDG') {
        messageContent =
          'Uploaded Ledger - New ledger transactions are uploaded';
      } else if (messageType === 'CHEQ') {
        messageContent =
          'Updated cheque scroll - New cheque scrolls are updated in system';
      } else if (messageType === 'WSMR') {
        messageContent = `${msg.data.userName} has been removed from the team`;
      } else if (messageType === 'WSMU') {
        messageContent = msg?.data?.role
          ? `${msg.data.userName} is an admin now`
          : '';
      } else if (messageType === 'CLMR') {
        messageContent = `${msg.data.userName} has been removed from the channel`;
      } else if (messageType === 'CLMU') {
        messageContent = msg?.data?.role
          ? `${msg.data.userName} is an admin now`
          : '';
      }
    } else {
      messageContent = {
        ONBD: 'Say Hello!',
      };
      // messageContent = {
      //   ACPT: message,
      //   EXPR: message,
      //   NEGO: message,
      //   MODF: message,
      //   CONF: message,
      //   RJCT: message,
      //   INVO: message,
      //   DCLN: message,
      //   DCON: message,
      //   PCON: message,
      //   PAID: message,
      //   ONBD: "Say Hello!"
      //};
    }
    console.log('message Content', messageContent);
    return messageContent;
  } else if (msg.contentType === 'image') {
    return 'Photo';
  } else if (msg.contentType === 'video') {
    return 'Video';
  } else if (msg.location && msg.location.length > 0) {
    return 'Location';
  } else {
    console.log('msg.text', msg.text);
    return msg.text;
  }
};

export const NotificationTitle = (msg, type = '') => {
  console.log('NotificationTitle', msg);
  const contact = msg.user;
  let senderName = '';
  let title = '';
  console.log('additionalInfo', msg.additionalInfo);

  if (!_isEmpty(contact)) {
    if (type === 'fcm') {
      senderName = contact.firstName;
    }
  } else if (type === 'fcm') {
    senderName = `${msg.user.firstName}`;
  }

  if (msg.messageType === 'ONBD') {
    title = senderName + ' has joined Zono';
  } else if (msg.messageType === 'WSIS') {
    if (msg.data.isTeams) {
      title = `New Team invite from ${senderName}`;
    } else {
      title = `New Principal invite from ${senderName}`;
    }
  } else if (msg.messageType === 'WSMC') {
    if (msg.data.isTeams) {
      title = `${senderName} accepted team invite`;
    } else {
      title = `${senderName} accepted principal Invite`;
    }
  } else if (msg.messageType === 'CLMC') {
    if (msg.messageSubType === 'CLMA') {
      title = `You have been added to the channel ${msg.data.channelName}`;
    }
  } else if (msg.messageType === 'VOTC') {
    title = senderName + ' has joined Zono';
  } else if (msg.messageType === 'LEDG') {
    title = 'New Ledger Data loaded';
  } else if (msg.messageType === 'CHEQ') {
    title = 'New cheques scrolls loaded';
  } else if (msg.messageType === 'WSMR') {
    title = 'Revoked access';
  } else if (msg.messageType === 'WSMU') {
    title = 'Promote as admin';
  } else if (msg.messageType === 'CLMU') {
    title = 'Promote as admin';
  } else if (msg.messageType === 'CLMR') {
    title = 'Revoked access';
  } else {
    title = '';
    if (contact) {
      title += senderName;
    } else {
      title += 'Zono';
    }
  }

  return title;
};
