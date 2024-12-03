import { ChatSVGS } from '@zonofi/chats-common';
import { IssueTransactionType } from '@zonofi/seller-rtk-store';

export const IssueAvatarMap: Record<IssueTransactionType, string> = {
  [IssueTransactionType.DISPATCH]: ChatSVGS.ChatAvatarDispatch,
  [IssueTransactionType.INVOICE]: ChatSVGS.ChatAvatarInvoice,
  [IssueTransactionType.ORDER]: ChatSVGS.ChatAvatarOrder,
  [IssueTransactionType.PAYMENT]: ChatSVGS.ChatAvatarPayment,
  [IssueTransactionType.UNKNOWN]: ChatSVGS.ChatAvatarGeneral,
};
