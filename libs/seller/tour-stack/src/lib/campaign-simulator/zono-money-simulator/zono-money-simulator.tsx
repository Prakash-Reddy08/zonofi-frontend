import React, { useRef } from 'react';
import './zono-money-simulator.scss';
// import { SHARED_PNGS } from '@zonofi/shared';

interface ZonoMoneySimulatorProps {
  zonoMoneyUrl: string;
}

export const ZonoMoneySimulator: React.FC<ZonoMoneySimulatorProps> = ({
  zonoMoneyUrl,
}) => {
  const zonoMoneyRef = useRef<HTMLIFrameElement | null>(null);
  return (
    <div className="zono-money-simulator">
      <img
        src={''}
        // src={SHARED_PNGS.ZonoMoneySimulatorHeader}
        alt=""
        className="zono-money-simulator-header"
      />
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
        // src={SHARED_PNGS.ZonoMoneySimulatorFooter}
        alt=""
        className="zono-money-simulator-footer"
      />
    </div>
  );
};
