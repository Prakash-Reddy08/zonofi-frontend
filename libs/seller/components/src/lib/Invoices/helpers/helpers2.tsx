import React from 'react';
import {
  InvoicesMoreOptions,
  InvoicePaymentSummaryStatus,
} from '../types/enum';
import { SVGS } from '../../Assets';
import { SendReminder } from '../../Icons';
import { Colors } from '../colors';
import { RightShareArrow } from './RightShareArrow';

export const getInvoicePaymentStatusAsset = (type: string) => {
  switch (type) {
    case InvoicePaymentSummaryStatus.Paid:
      return <img src={SVGS.SuccessTick} />;
    case InvoicePaymentSummaryStatus.PartiallyPaid:
      return <img src={SVGS.Unpaid} />;
    case InvoicePaymentSummaryStatus.UnPaid:
      return <img src={SVGS.Unpaid} />;
    case InvoicePaymentSummaryStatus.OverDue:
      return <img src={SVGS.OverDue} />;
    case InvoicePaymentSummaryStatus.Cancelled:
      return <img src={SVGS.CancelledIcon} />;
    default:
      return null;
  }
};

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

export const MoreOptionArray1 = [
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
    icon: SVGS.MailIcon,
    type: 'EMAIL',
  },
  {
    tab: 'WhatsApp',
    lable: 'Share on WhatsApp',
    icon: SVGS.Whatsapp,
    type: 'WHATSAPP',
  },
  {
    tab: 'SMS',
    lable: 'Share on SMS',
    icon: SVGS.SMS,
    type: 'SMS',
  },
  {
    tab: 'Other',
    lable: 'Other',
    icon: '',
    type: 'OTHERS',
  },
];
