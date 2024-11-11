import { SVGS } from '../assets';
import { OrderTypeSourceEnum } from '../types';

export const getOrderSvg = (type: string) => {
  switch (type) {
    case OrderTypeSourceEnum.WHATSAPP_ORDER:
      return <SVGS.WhatsappOrder />;
    case OrderTypeSourceEnum.EMAIL_ORDER:
      return <SVGS.EmailOrder />;
    case OrderTypeSourceEnum.MANUAL_ORDER:
      return <SVGS.ManualOrder />;
    case OrderTypeSourceEnum.SALESMAN_ORDER:
      return <SVGS.SalesmanOrder />;
    case OrderTypeSourceEnum.UPLOAD_ORDER:
      return <SVGS.UploadOrder />;
  }
};
