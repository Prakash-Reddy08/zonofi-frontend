import React from 'react';
import { ALL_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import { GetStatus, GetString } from '@zonofi/zo-components';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export const WabaTemplatesDetailsHeader: React.FC<any> = ({
  wabaTemplateList,
}) => {
  const navigate = useNavigate();
  return (
    <div className="waba-templates-details-header">
      <div className="waba-templates-details-header-back-button">
        <div className="waba-templates-details-header-back-button-container">
          <img
            src={SHARED_SVGS.LeftArrow}
            width={20}
            height={20}
            alt="back-button"
            className="waba-templates-details-header-back-button-img"
            onClick={() => {
              navigate(`${ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path}`);
            }}
          />
        </div>
        <span className="waba-templates-details-header-back-button-text">
          {wabaTemplateList?.displayName}
        </span>
        {wabaTemplateList?.isDefault && (
          <span className="waba-templates-details-header-back-button-status">
            Default
          </span>
        )}
        {/* <GetStatus
            text={'Default'}
            bgColor={'#D9D9D9'}
            fontColor={'#000000'}
          /> */}
      </div>
      <div>
        <Button
          variant="outlined"
          style={{
            borderColor: '#32A7E8',
            height: '34px',
            padding: '6px 12px',
          }}
          endIcon={<img src={SHARED_SVGS.DownArrowBlue} />}
        >
          <GetString
            text="Actions"
            fontColor="#32A7E8"
            fontSize="16px"
            fontStyle="semibold"
          />
        </Button>
      </div>
    </div>
  );
};
