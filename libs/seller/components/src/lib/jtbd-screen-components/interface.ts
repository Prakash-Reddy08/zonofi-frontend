import { JTBDStatus } from '@zonofi/seller-rtk-store';

export interface WelcomeHighlight {
  heading: string;
  description: string;
  imageClass: string;
  imageUrl: string;
  status: JTBDStatus;
  btnText: string;
  pending?: boolean;
  onBtnClick: () => void;
}
