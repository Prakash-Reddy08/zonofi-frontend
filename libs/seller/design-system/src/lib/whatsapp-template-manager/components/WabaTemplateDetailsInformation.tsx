import { TexWithTruncate } from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';
import React from 'react';

export const WabaTemplatesDetailsInformation: React.FC<any> = ({
  wabaTemplateList,
}) => {
  return (
    <div className="waba-templates-info">
      <div className="waba-templates-info-desc">
        <GetString text="WABA ID" fontSize="14px" fontColor="#8C8C8C" />

        <TexWithTruncate
          title={wabaTemplateList?.wabaId ?? '-'}
          truncateValue={20}
        />
      </div>
      <div className="waba-templates-info-desc">
        <GetString text="WhatsApp Number" fontSize="14px" fontColor="#8C8C8C" />
        <GetString
          text={
            wabaTemplateList?.whatsappPhoneNo
              ? `+${wabaTemplateList.whatsappPhoneNo.slice(
                  0,
                  2
                )} ${wabaTemplateList.whatsappPhoneNo.slice(2)}`
              : '-'
          }
          fontSize="16px"
        />
      </div>
      <div className="waba-templates-info-desc">
        <GetString text="Message Limit" fontSize="14px" fontColor="#8C8C8C" />

        <GetString
          text={
            wabaTemplateList?.refreshedMessageLimit ??
            wabaTemplateList?.messageLimit ??
            '-'
          }
          fontSize="16px"
        />
      </div>
      <div className="waba-templates-info-desc">
        <GetString text="Quality Rating" fontSize="14px" fontColor="#8C8C8C" />

        <GetString
          text={
            wabaTemplateList?.refreshedQualityRating ??
            wabaTemplateList?.qualityRating ??
            '-'
          }
          fontSize="16px"
        />
      </div>
      <div className="waba-templates-info-desc">
        <GetString text="Sevice Provider" fontSize="14px" fontColor="#8C8C8C" />

        <GetString text={wabaTemplateList?.provider ?? '-'} fontSize="16px" />
      </div>
      <div className="waba-templates-info-desc">
        <GetString text="Status" fontSize="14px" fontColor="#8C8C8C" />

        <GetString
          style={{
            backgroundColor: '#CCEFE0',
            padding: '4px 8px',
            fontSize: '12px',
            color: '#135439',
            borderRadius: '4px',
          }}
          text={
            wabaTemplateList?.status === 'WORKING'
              ? 'Active Now'
              : 'Unavailable'
          }
        />
      </div>
    </div>
  );
};
