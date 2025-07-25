import React, { useRef } from 'react';
import './zono-money-simulator.scss';

interface ZonoMoneySimulatorProps {
  zonoMoneyUrl: string;
}

export const ZonoMoneySimulator: React.FC<ZonoMoneySimulatorProps> = ({
  zonoMoneyUrl,
}) => {
  const zonoMoneyRef = useRef<HTMLIFrameElement | null>(null);
  return (
    <div className="zono-money-simulator">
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
  );
};
