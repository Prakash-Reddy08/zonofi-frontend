import CheckboxCheckedSVG from './checkbox-checked-pharma-blue.svg';
import CheckboxCheckedZonoBlueSVG from './checkbox-checked-zono-blue.svg';
import CheckboxNeutralSVG from './checkbox-neutral.svg';
import CheckboxNeutralZonoBlueSVG from './checkbox-neutral-zono-blue.svg';

import CheckboxUncheckedSVG from './checkbox-unchecked.svg';
import { Environment } from '@zonofi/shared';
import Expired from './expired.svg';
import Active from './active.svg';
import ComingSoon from './comming-soon.svg';
import { getConfigValue } from '@zonofi/common';
import ZotokCircle from './zotok-circle.svg';
import Approval from './approval.svg';
import EmptyTable from './empty-table.svg';
import DownloadBlue from './downloadBlue.svg';
import DownloadGrey from './downloadGrey.svg';
import DownloadBlack from './download-black.svg';
import ChatAvatarOrder from './chat-avatar-order.svg';
import ChatAvatarDispatch from './chat-avatar-dispatch.svg';
import ChatAvatarGeneral from './chat-avatar-general.svg';
import ChatAvatarInvoice from './chat-avatar-invoice.svg';
import ChatAvatarPayment from './chat-avatar-payment.svg';
import MessageInfoSent from './message-info-sent.svg';
import MessageInfoNotSent from './message-info-not-sent.svg';
import MessageInfoDelivered from './message-info-delivered.svg';
import MessageInfoNotDelivered from './message-info-not-delivered.svg';
import MessageInfoSeen from './message-info-seen.svg';
import AccordionImage from './accordion.svg';
import AccordionDownImage from './accordionActive.svg';
import GroupIconFallback from './GroupIconFallback.svg';
import KanbanMenu from './kanban-menu.svg';
import RedirectBlack from './redirect-black.svg';
import { COMMS_SVGS_COMPONENTS } from './comms-svgs.components';
const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

export const COMMS_SVGS = {
  GroupIconFallback,
  CheckboxCheckedSVG: isPharmConnect
    ? CheckboxCheckedSVG
    : CheckboxCheckedZonoBlueSVG,
  CheckboxCheckedZonoBlueSVG,
  CheckboxNeutralSVG: isPharmConnect
    ? CheckboxNeutralSVG
    : CheckboxNeutralZonoBlueSVG,
  CheckboxUncheckedSVG,
  Expired,
  Active,
  ComingSoon,
  ZotokCircle,
  Approval,
  DownloadBlack,
  DownloadBlue,
  DownloadGrey,
  EmptyTable,
  ChatAvatarOrder,
  ChatAvatarDispatch,
  ChatAvatarGeneral,
  ChatAvatarInvoice,
  ChatAvatarPayment,
  MessageInfoSent,
  MessageInfoNotSent,
  MessageInfoDelivered,
  MessageInfoNotDelivered,
  MessageInfoSeen,
  AccordionImage,
  AccordionDownImage,
  KanbanMenu,
  RedirectBlack,
  ...COMMS_SVGS_COMPONENTS,
};
