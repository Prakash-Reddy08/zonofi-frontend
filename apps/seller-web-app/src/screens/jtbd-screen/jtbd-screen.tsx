import React from 'react';
import { SHARED_PNGS } from '@zonofi/shared';
import './jtbd-screen.scss';
import { JtbdHighlightCard } from '@zonofi/seller-components';
import { useJTBDScreen } from './hooks/use-jtbd-screen';

export const JTBDScreen = () => {
  const { JTBD_HIGHLIGHTS } = useJTBDScreen();
  return (
    <div
      className="jtbd-screen-container primary-font-regular"
      onClick={(e) => {
        e.stopPropagation();
      }}
    >
      <div className="jtbd-screen-container-content">
        <div
          className="jtbd-screen-container-header"
          style={{
            background: `url(${SHARED_PNGS.WelcomeScreenMask})`,
          }}
        >
          <div className="jtbd-screen-container-header-left">
            <div className="jtbd-screen-container-header-left-text">
              <span className="modal-guidance primary-font-bold">
                User Guidance
              </span>
              <span className="modal-heading primary-font-bold">
                Increase Sales Reach by 5-15% using GenAI on WhatsApp
              </span>
              <span className="modal-description primary-font-semibold">
                Get Started with any one of the following to enable GenAI for
                your business.
              </span>
            </div>
          </div>
          <div className="jtbd-screen-container-header-right">
            <img
              src={SHARED_PNGS.WelcomeScreenImage}
              alt=""
              className="header-image"
            />
          </div>
        </div>
        <div className="jtbd-screen-container-body">
          {JTBD_HIGHLIGHTS.map((item) => {
            return <JtbdHighlightCard item={item} />;
          })}
        </div>
      </div>
    </div>
  );
};
