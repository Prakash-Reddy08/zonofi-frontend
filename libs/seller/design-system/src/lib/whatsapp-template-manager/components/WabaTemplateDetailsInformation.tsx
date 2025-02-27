import { TexWithTruncate } from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';
import React from 'react';

export const WabaTemplatesDetailsInformation: React.FC = () => {
  return (
    <div className="waba-templates-info">
      <div className="waba-templates-info-desc">
        <GetString
          text="WABA ID"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />

        <TexWithTruncate title={'89892899302392323'} truncateValue={20} />
      </div>
      <div className="waba-templates-info-desc">
        <GetString
          text="WhatsApp Number"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />

        <GetString text={'+91 75683 70625'} />
      </div>
      <div className="waba-templates-info-desc">
        <GetString
          text="Message Limit"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />

        <GetString text={'500'} />
      </div>
      <div className="waba-templates-info-desc">
        <GetString
          text="Quality Rating"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />

        <GetString text={'Green'} />
      </div>
      <div className="waba-templates-info-desc">
        <GetString
          text="Sevice Provider"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />

        <GetString text={'Redington Group'} />
      </div>
      <div className="waba-templates-info-desc">
        <GetString
          text="Status"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />

        <GetString style={{backgroundColor:'#CCEFE0', padding:'4px 8px', fontSize:'12px', color:'#135439', borderRadius:'4px'}} text={'Active Now'} />
      </div>
    </div>
  );
};
