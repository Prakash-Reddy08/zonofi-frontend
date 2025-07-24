import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';

export const onClickBackToWhatsapp = ({
  whatsappPhoneNo,
  workspaceId,
}: {
  whatsappPhoneNo?: string;
  workspaceId?: string;
}) => {
  if (whatsappPhoneNo && whatsappPhoneNo?.trim()) {
    window.location.href = `https://wa.me/${whatsappPhoneNo}`;
  } else {
    window.location.href = `https://wa.me/${getConfigValue('WAPP_SELLER_HUB')}`;
  }
};

export const onClickRaiseRequest = ({
  title,
  whatsappPhoneNo,
  workspaceId,
}: {
  title?: string;
  whatsappPhoneNo?: string;
  workspaceId?: string;
}) => {
  const encodedMessage = encodeURIComponent(
    `I have a query related to ${title}`
  );
  if (whatsappPhoneNo && whatsappPhoneNo?.trim()) {
    window.location.href = `https://wa.me/${whatsappPhoneNo}?text=${encodedMessage}`;
  } else {
    window.location.href = `https://wa.me/${getConfigValue('WAPP_SELLER_HUB')}`;
  }
};
