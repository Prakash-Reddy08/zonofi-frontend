import React, { useContext } from 'react';
import { Button } from '@mui/material';
import { ThemeContext } from '@zonofi/shared';
import { SVGS } from '@zonofi/zono-money-design-system';
import './order-successfull.scss';
import { useAppSelector } from '@zonofi/zono-money-helpers';
import { getCustomerInvite } from '@zonofi/zono-money-store';
import { getConfigValue } from '@zonofi/common';
import { useSearchParams } from 'react-router-dom';
import { onClickBackToWhatsapp } from '@zonofi/zono-money-whatsapp-stack';

export const OrderSuccessfull: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const inviteDetails = useAppSelector(getCustomerInvite);
  const [params] = useSearchParams();
  const skuCount = Number(params?.get('skuCount'));
  const { seller, waConfig } = inviteDetails;
  const successType = params?.get('successType');

  return (
    <div
      className="order_successfull"
      style={{ background: '#fff', ...theme.fontConfig.regular }}
    >
      <div className="icon">
        <img className="svg-icon" height={120} src={SVGS.OrderSuccess} />
      </div>
      <div className="content">
        <h4 style={{ ...theme.fontConfig.condensedSemiBold }}>
          {successType === 'orderUpdated'
            ? 'Order updated successfully!'
            : 'Order submitted successfully!'}
        </h4>
        {skuCount !== 0 && (
          <p>
            {successType === 'order'
              ? `Your order for ${skuCount} SKU's has been submitted to ${seller?.name}.`
              : ''}
          </p>
        )}
      </div>
      <div className="btn_section">
        <Button
          disableRipple
          disableFocusRipple
          disableElevation
          sx={{ all: 'unset' }}
          className="backto_whatsapp"
          style={{ ...theme.fontConfig.condensedSemiBold }}
          onClick={() =>
            onClickBackToWhatsapp({
              whatsappPhoneNo: waConfig?.whatsappPhoneNo,
              workspaceId: seller?.workspaceId,
            })
          }
        >
          Back to WhatsApp
        </Button>
      </div>
    </div>
  );
};
