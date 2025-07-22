import React from 'react';
import { SimulatorLayout } from '../simulator-layout/simulator-layout';
import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import './campaign-jtbd-facebook-simulator-screen.scss';
import { useNavigate } from 'react-router-dom';

export const CampaignJTBDFacebookSimulatorScreen: React.FC = () => {
  const navigate = useNavigate();
  return (
    <SimulatorLayout
      leftHeading={'Post Ad for CTWA'}
      leftHeadingIcon={<img src={SHARED_SVGS.LeftArrowBlack} alt="" />}
      leftBodyHeading={'View Campaign'}
      leftBodyDescription={
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries,"
      }
      rightHeading={'Buyer Journey on Facebook'}
      rightBody={
        <div className="campaign-jtbd-facebook-simulator-screen-body-content">
          <img
            src={SHARED_PNGS.FacebookPhone}
            alt=""
            onClick={() => {
              navigate(-1);
            }}
          />
        </div>
      }
    />
  );
};
