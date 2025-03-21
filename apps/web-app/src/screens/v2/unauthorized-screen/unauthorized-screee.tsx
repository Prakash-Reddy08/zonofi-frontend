import React from 'react';
import './unauthorized-screen.scss';
import { SVGS } from '@zonofi/zono-money-design-system';
import { ZoButton } from '@zonofi/zo-components';
import { useAppSelector } from '@zonofi/zono-money-helpers';
import { getCustomerInvite } from '@zonofi/zono-money-store';
import { getConfigValue } from '@zonofi/common';
import { onClickBackToWhatsapp } from '@zonofi/zono-money-whatsapp-stack';
export const UnauthorizedScreen: React.FC = () => {
  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller, waConfig } = inviteDetails;
  return (
    <div className="error-screen-container">
      <div className="error-content">
        <img
          className="error-content-img"
          src={SVGS.Restricted}
          alt=""
          width={'172px'}
          height={'172px'}
        />

        <div className="error-content-body">
          <div className="error-content-body-message">
            <div className="font-primary-semibold error-content-body-message-header">
              User Restricted!
            </div>
            <div className="font-primary error-content-body-message-description">
              You don't have access to this link.
            </div>
          </div>
          <ZoButton
            label={'Back to Whatsapp'}
            onClick={() =>
              onClickBackToWhatsapp({
                whatsappPhoneNo: waConfig?.whatsappPhoneNo,
                workspaceId: seller?.workspaceId,
              })
            }
            className="error-content-body-button font-primary-regular"
          />
        </div>
      </div>
    </div>
  );
};
