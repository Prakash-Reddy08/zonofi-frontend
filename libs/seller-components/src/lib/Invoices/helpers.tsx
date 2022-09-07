import React from 'react';
import { InvoicesMoreOptions, InvoicePaymentSummaryStatus } from './types/enum';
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
    case InvoicePaymentSummaryStatus.Paid:
      return <img src={successTick} />;
    case InvoicePaymentSummaryStatus.PartiallyPaid:
      return <img src={unpaid} />;
    case InvoicePaymentSummaryStatus.UnPaid:
      return <img src={unpaid} />;
    case InvoicePaymentSummaryStatus.OverDue:
      return <img src={overdue} />;
    case InvoicePaymentSummaryStatus.Cancelled:
      return <img src={cancelled} />;
    default:
      return null;
  }
};

export const InvoicesMoreOptionArray1 = [
  {
    icon: <Switch style={{ color: Colors.zonoWhite, marginRight: 9 }} />,
    text: InvoicesMoreOptions.SWITCH_TO_PAY,
    action: () => {
      console.log('Switch');
    },
  },
  {
    icon: <Help style={{ color: Colors.zonoWhite, marginRight: 9 }} />,
    text: InvoicesMoreOptions.HELP,
    action: () => {
      console.log('Help');
    },
  },
];

export const MoreOptionArray2 = [
  {
    icon: <RightShareArrow style={{ marginRight: 10 }} />,
    text: InvoicesMoreOptions.SHARE,
    action: () => {
      console.log('SHARE');
    },
  },
  {
    icon: <SendReminder style={{ color: Colors.zonoWhite, marginRight: 9 }} />,
    text: InvoicesMoreOptions.SEND_REMAINDER,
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
