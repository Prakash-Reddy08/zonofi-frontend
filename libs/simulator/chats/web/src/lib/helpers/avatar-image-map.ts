import { ChatSVGS } from '@zonofi/simulator-chats-common';
import { IssueTransactionType } from '@zonofi/simulator-store';

export const IssueAvatarMap: Record<IssueTransactionType, string> = {
  [IssueTransactionType.DISPATCH]: ChatSVGS.ChatAvatarDispatch,
  [IssueTransactionType.INVOICE]: ChatSVGS.ChatAvatarInvoice,
  [IssueTransactionType.ORDER]: ChatSVGS.ChatAvatarOrder,
  [IssueTransactionType.PAYMENT]: ChatSVGS.ChatAvatarPayment,
  [IssueTransactionType.UNKNOWN]: ChatSVGS.ChatAvatarGeneral,
};
