import { TexWithTruncate } from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';
import React from 'react';

export const WabaTemplatesDetailsInformation: React.FC<any> = ({
  wabaTemplateList,
}) => {
  return (
    <div className="waba-templates-info">
      <div className="waba-templates-info-desc">
        <GetString
          text="WABA ID"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />

        <TexWithTruncate
          title={wabaTemplateList?.wabaId ?? '-'}
          truncateValue={20}
        />
      </div>
      <div className="waba-templates-info-desc">
        <GetString
          text="WhatsApp Number"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />
        <GetString
          text={
            wabaTemplateList?.whatsappPhoneNo
              ? `+${wabaTemplateList.whatsappPhoneNo.slice(0,2)} ${wabaTemplateList.whatsappPhoneNo.slice(2)}`
              : '-'
          }
        />
      </div>
      <div className="waba-templates-info-desc">

        <GetString
          text="Message Limit"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />

        <GetString text={wabaTemplateList?.messageLimit ?? '-'} />
      </div>
      <div className="waba-templates-info-desc">
        <GetString
          text="Quality Rating"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />

        <GetString text={wabaTemplateList?.qualityRating ?? '-'} />
      </div>
      <div className="waba-templates-info-desc">
        <GetString
          text="Sevice Provider"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />

        <GetString text={wabaTemplateList?.provider ?? '-'} />
      </div>
      <div className="waba-templates-info-desc">
        <GetString
          text="Status"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />

        <GetString
          style={{
            backgroundColor: '#CCEFE0',
            padding: '4px 8px',
            fontSize: '12px',
            color: '#135439',
            borderRadius: '4px',
          }}
          text={wabaTemplateList?.status ?? '-'}
        />
      </div>
    </div>
  );
};
