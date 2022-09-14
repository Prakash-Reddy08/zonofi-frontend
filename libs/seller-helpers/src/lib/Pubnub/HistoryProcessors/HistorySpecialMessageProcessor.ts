// @ts-nocheck
import moment from 'moment';
import * as Utils from '../Utils';
import { channelsOperations } from '../../State/Ducks/Channels';
import { contactsOperations } from '../../State/Ducks/Contacts';

export default class HistorySpecialMessageProcessor {
  constructor(
    msg,
    order,
    orders,
    groups,
    catalogues,
    contacts,
    groupMessagesMap,
    isFirstTime
  ) {
    this.msg = msg;
    this.order = order;
    this.orders = orders;
    this.catalogues = catalogues;
    this.groupMessagesMap = groupMessagesMap;
    this.catalogues = catalogues;
    this.contacts = contacts;
    this.groups = groups;
    // console.log(this.messagesMap);
    this.isFirstTime = isFirstTime;
  }

  handleGRPU = () => {
    console.log('entered history  group update ', this.msg);
    const { group } = this.msg;
    const { user } = group;

    // if (user) {
    //   group.name = user.firstName;
    // }

    let modifiedGroup = {
      groupID: group.channelID,
      name: group.name,
      avatar: group.profile_pic,
      updatedAt: moment().valueOf(),
    };

    let existingGroup = this.groups[group.channelID];
    // ||
    // channelsOperations.getGroupById(group.channelID);
    this.groups[group.channelID] = { ...existingGroup, ...modifiedGroup };

    let modifiedContact = { ...user, avatar: user.profile_pic };

    let existingContact =
      this.contacts[user.id] || contactsOperations.getContactById(user.id);
    this.contacts[user.id] = { ...existingContact, ...modifiedContact };
  };

  handleCTLG = () => {
    console.log('HANDLE CTLG', this.msg);
    const { catalogue } = this.msg;
    this.catalogues[`${this.msg.cataogueID}`] = catalogue;
  };

  handleCONF = () => {
    console.log('HANDLE CONF', this.msg);

    if (this.order) {
      this.order.dealStatus = 'A';
      this.order.confirmationTime = this.msg.createdAt;
    }
  };

  handleMODF = () => {
    // console.log('HANDLE NEGO', this.msg);
    // if (this.msg.channelID === this.dealChannel.channelID) {
    //   // multi product and single prouduct cases
    //   let items = [];
    //   let modifiedItems = [];
    //   let totalAmount;
    //   this.msg.additionalInfo.map((t) => {
    //     if (t.name === 'items') {
    //       items = JSON.parse(t.value);
    //     }
    //     if (t.name === 'totalAmount') {
    //       totalAmount = Number(t.value);
    //     }
    //   });
    //   if (items) {
    //     modifiedItems = this.dealChannel.transaction.items.map(
    //       (item, index) => {
    //         if (items && items[index]) {
    //           return {...item, ...items[index].new};
    //         } else {
    //           return {...item};
    //         }
    //       },
    //     );
    //   }
    //   this.dealChannel.transaction.predefinedAttributes = getMergedAttributes(
    //     this.dealChannel.transaction.predefinedAttributes,
    //     this.msg.additionalInfo,
    //   );
    //   if (items.length) {
    //     this.dealChannel.transaction.items = modifiedItems;
    //   }
    //   this.dealChannel.transaction.grandTotal = totalAmount;
    //   this.dealChannel.transaction.totalAmount = totalAmount;
    //   this.dealChannel.transaction.dealStatus = 'modified';
    // }
  };

  handleEXPI = () => {
    if (this.msg.channelID === this.order.channelID) {
      this.order.dealStatus = 'C';
      this.order.endDate = Number(this.msg.additionalInfo[0].value);
    }
  };

  handleEXPR = () => {
    if (this.msg.channelID === this.dealChannel.channelID) {
      this.order.dealStatus = 'C';
    }

    this.order.endDate = Number(this.msg.additionalInfo[0].value);
  };

  handleRJCT = () => {
    if (this.msg.channelID === this.order.channelID) {
      this.order.dealStatus = 'R';
    }
    // tempChannels.push(tempChannel);
  };

  handleINVO = () => {};

  handlePAID = () => {};

  handlePCON = () => {
    console.log('msghandlePCON', this.msg);
    // let paymentTransaction = JSON.parse(
    //   Utils.getValueByName(this.msg.additionalInfo, 'paymentTransaction'),
    // );

    // paymentTransaction['createdAt'] = Number(paymentTransaction.createdAt);
    // paymentTransaction['amount'] = Number(paymentTransaction.amount);

    // this.dealChannel.transaction.dealStatus = 'paid';
    // if (
    //   this.dealChannel.transaction.payment &&
    //   this.dealChannel.transaction.payment.length
    // ) {
    //   this.dealChannel.transaction.payment.push(paymentTransaction);
    // } else {
    //   this.dealChannel.transaction.payment = [paymentTransaction];
    // }
    // console.log('msghandlePCONend', this.dealChannel);
  };

  handleDCLN = () => {
    console.log('msghandleDCLN', this.msg);
    // this.order.transaction.isDispatched = true;
    this.order.dealStatus = 'S';

    console.log('this.order', this.order);
  };

  handleDCON = () => {
    console.log('msghandleDCON', this.msg);

    // this.order.transaction.isDelivered = true;
    this.order.dealStatus = 'D';

    console.log('this.dealChannel', this.dealChannel);
  };

  handleORDR = () => {
    console.log('order message');
  };

  execute = () => {
    // if (this.deal) console.log('BEFORE EXECUTE', this.deal.dealChannels.length);
    if (
      [
        'CONF',
        'EXPR',
        'RJCT',
        'PAID',
        'PCON',
        'DCLN',
        'DCON',
        'INVO',
        'MODF',
        'GRPU',
        'CTLG',
        'ORDR',
      ].includes(this.msg.messageType)
    ) {
      /* eslint no-eval: 0 */
      eval(`this.handle${this.msg.messageType}()`);
    }
    // if (this.deal) console.log('AFTER EXECUTE', this.deal.dealChannels.length);
  };

  formatPredefinedAttributes = (additionalInfo) => {
    const tempObj = {
      price: '',
      qty: '',
      deliveryDate: '',
      paymentDay: '',
      unit: '',
      unitForQuantity: '',
      sourceLocation: '',
    };

    const tempPredefinedAttributes = [];

    additionalInfo.forEach((item) => {
      if (item.name in tempObj) {
        tempPredefinedAttributes.push(item);
      }
    });
    return tempPredefinedAttributes;
  };
}
