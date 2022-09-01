import React from 'react';
import { MoreOptions, PaymentSummaryStatus } from './types/enum';
import successTick from '../../../src/Assets/success_tick.svg';
import unpaid from '../../../src/Assets/unpaid.svg';
import overdue from '../../../src/Assets/overdue.svg';
import cancelled from '../../../src/Assets/cancelled.svg';
import mail from '../../Assets/mail.svg';
import whatsapp from '../../Assets/whatsapp.svg';
import sms from '../../Assets/sms.svg';
import Switch from '../../Common/Components/Icons/Switch';
import SendReminder from '../../Common/Components/Icons/SendReminder';
import Help from '../../Common/Components/Icons/Help';
import { Colors } from './colors';
import { RightShareArrow } from './helpers/RightShareArrow';

export const getInvoicePaymentStatusAsset = (type: string) => {
  switch (type) {
    case PaymentSummaryStatus.Paid:
      return <img src={successTick} />;
    case PaymentSummaryStatus.PartiallyPaid:
      return <img src={unpaid} />;
    case PaymentSummaryStatus.UnPaid:
      return <img src={unpaid} />;
    case PaymentSummaryStatus.OverDue:
      return <img src={overdue} />;
    case PaymentSummaryStatus.Cancelled:
      return <img src={cancelled} />;
    default:
      return null;
  }
};

export const MoreOptionArray1 = [
  {
    icon: <Switch style={{ color: Colors.zonoWhite, marginRight: 9 }} />,
    text: MoreOptions.SWITCH_TO_PAY,
    action: () => {
      console.log('Switch');
    },
  },
  {
    icon: <Help style={{ color: Colors.zonoWhite, marginRight: 9 }} />,
    text: MoreOptions.HELP,
    action: () => {
      console.log('Help');
    },
  },
];

export const MoreOptionArray2 = [
  {
    icon: <RightShareArrow style={{ marginRight: 10 }} />,
    text: MoreOptions.SHARE,
    action: () => {
      console.log('SHARE');
    },
  },
  {
    icon: <SendReminder style={{ color: Colors.zonoWhite, marginRight: 9 }} />,
    text: MoreOptions.SEND_REMAINDER,
    action: () => {
      console.log('Help');
    },
  },
];

export const ShareOptions = [
  {
    tab: 'Mail',
    lable: 'Share on Mail',
    icon: mail,
    type: 'EMAIL',
  },
  {
    tab: 'WhatsApp',
    lable: 'Share on WhatsApp',
    icon: whatsapp,
    type: 'WHATSAPP',
  },
  {
    tab: 'SMS',
    lable: 'Share on SMS',
    icon: sms,
    type: 'SMS',
  },
  {
    tab: 'Other',
    lable: 'Other',
    icon: '',
    type: 'OTHERS',
  },
];
