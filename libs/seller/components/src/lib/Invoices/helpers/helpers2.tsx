import React from 'react';
import {
  InvoicesMoreOptions,
  InvoicePaymentSummaryStatus,
} from '../types/enum';
import { SVGS } from '../../Assets';
import { SendReminder, WhatsappIcon, SmsIcon, MailIcon } from '../../Icons';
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
    icon: <RightShareArrow />,
    text: InvoicesMoreOptions.SHARE,
    action: () => {
      console.log('SHARE');
    },
  },
  {
    icon: <SendReminder />,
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
    Icon: MailIcon,
    type: 'EMAIL',
  },
  {
    tab: 'WhatsApp',
    lable: 'Share on WhatsApp',
    Icon: WhatsappIcon,
    type: 'WHATSAPP',
  },
  {
    tab: 'SMS',
    lable: 'Share on SMS',
    Icon: SmsIcon,
    type: 'SMS',
  },
  {
    tab: 'Other',
    lable: 'Other',
    Icon: '',
    type: 'OTHERS',
  },
];
