import React, { RefObject, useEffect, useMemo, useState } from 'react';
import './parsing-loader.scss';
import { SHARED_LOTTIES } from '@zonofi/shared';
import { Player } from '@lottiefiles/react-lottie-player';

export const ParsingLoader: React.FC = () => {
  const [index, setIndex] = useState(0);

  const messages = useMemo(
    () => [
      '🔄 Processing your order request...',
      '📋 Loading customer details and catalog...',
      '🔍 Identifying products and quantities...',
      '💰 Calculating prices for your customer...',
      '🛒 Preparing cart details...',
      '✅ Almost ready! Generating your order...',
    ],
    []
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length); // loop back to 0
    }, 2000); // 3 seconds

    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <>
      <div className="parsing-loader-backdrop" />
      <div className="parsing-loader">
        <Player
          src={SHARED_LOTTIES.ParsingLoaderLottie}
          loop
          autoplay
          style={{
            width: 100,
          }}
        />
        <div className="parsing-loader-message">
          <span className="parsing-loader-message-title primary-font-semibold">
            {messages[index]}
          </span>
          <span className="parsing-loader-message-description primary-font-regular">
            Please wait...
          </span>
        </div>
      </div>
    </>
  );
};
