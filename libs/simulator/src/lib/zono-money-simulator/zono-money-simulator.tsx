import React, { useRef } from 'react';
import './zono-money-simulator.scss';
import { JTBD_SVGS } from '../assets';
// import { JTBD_PNGS } from '../assets';

interface ZonoMoneySimulatorProps {
  onClose: () => void;
  zonoMoneyUrl: string;
}

export const ZonoMoneySimulator: React.FC<ZonoMoneySimulatorProps> = ({
  onClose,
  zonoMoneyUrl,
}) => {
  const zonoMoneyRef = useRef<HTMLIFrameElement | null>(null);
  return (
    <div className="zono-money-simulator">
      <div className="zono-money-simulator-header">
        <span className="zono-money-simulator-header-text tertiary-font-medium">
          mobile.zotok.ai
        </span>
        <img
          src={JTBD_SVGS.CloseGreyIcon}
          alt=""
          className="zono-money-simulator-header-close"
          onClick={onClose}
        />
      </div>
      <div className="zono-money-simulator-body">
        <iframe
          src={zonoMoneyUrl}
          ref={zonoMoneyRef}
          title="Zono Money App"
          width="100%"
          height="100%"
          frameBorder="0"
          allowFullScreen
        />
      </div>
      <img
        src={''}
        // src={JTBD_PNGS.ZonoMoneySimulatorFooter}
        alt=""
        className="zono-money-simulator-footer"
      />
    </div>
  );
};
