import { Button } from '@mui/material';
import { ThemeContext } from '@zonofi/shared';
import { DualButton } from '@zonofi/ui-components';
import React, { useContext } from 'react';

interface CampaignFooterProps {
  currentStep: string;
  onClick: () => any;
}

export const CampaignFooter: React.FC<CampaignFooterProps> = ({
  currentStep,
  onClick,
}) => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="create-campaign-drawer-footer">
      Campaign Footer
      {/* <Button
        size="medium"
        variant="contained"
        onClick={() => {}}
        // disabled={}
        style={{
          ...theme.fontConfig.semiBold,
          height: '36px',
          fontSize: '14px',
          color: 'white',
          padding: '8px 12px',
          borderRadius: '8px',
          backgroundColor: false ? 'grey' : '#32A7E8',
          boxShadow: 'none',
          textTransform: 'capitalize',
        }}
      >
        {}
      </Button> */}
      <DualButton
        primary={{
          text:
            currentStep === 'Details'
              ? 'Select Prodcuts'
              : currentStep === 'Products'
              ? 'Select Customers'
              : 'Publish Now',
          onClick: () => (currentStep !== 'Customers' ? onClick() : {}),
        }}
        secondary={
          currentStep === 'Customers'
            ? {
                text: 'Publish Later',
                onClick: () => {},
              }
            : undefined
        }
      />
    </div>
  );
};
