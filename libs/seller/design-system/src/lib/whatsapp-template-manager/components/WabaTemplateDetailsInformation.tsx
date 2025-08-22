import { WABACatalogueDetails } from '@zonofi/seller-rtk-store';
import { TexWithTruncate } from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';
import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

export const WabaTemplatesDetailsInformation: React.FC<any> = ({
  wabaTemplateList,
  catalogueDetails,
}: {
  wabaTemplateList: any;
  catalogueDetails: WABACatalogueDetails;
}) => {
  const [searchParams] = useSearchParams();
  const isCoexistence = searchParams.get('isCoexistence');
  useEffect(() => {
    console.log('isCoexistence', isCoexistence);
  }, [isCoexistence]);

  return (
    <div className="waba-templates-info-container">
      <div
        className={`waba-templates-info ${isCoexistence ? 'coexistance' : ''}`}
      >
        <div className="waba-templates-info-desc">
          <GetString text="WABA ID" fontSize="14px" fontColor="#8C8C8C" />

          <TexWithTruncate
            title={wabaTemplateList?.wabaId ?? '-'}
            truncateValue={20}
          />
        </div>
        <div className="waba-templates-info-desc">
          <GetString
            text="WhatsApp Number"
            fontSize="14px"
            fontColor="#8C8C8C"
          />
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
          <GetString
            text="Quality Rating"
            fontSize="14px"
            fontColor="#8C8C8C"
          />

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
          <GetString
            text="Sevice Provider"
            fontSize="14px"
            fontColor="#8C8C8C"
          />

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
      {isCoexistence === 'false' && (
        <div className="waba-catalogue-info">
          <div className="waba-catalogue-info-desc">
            <GetString
              text="Catalogue Name"
              fontSize="14px"
              fontColor="#8C8C8C"
            />

            <TexWithTruncate
              title={
                catalogueDetails?.catalogName &&
                catalogueDetails?.catalogName?.length > 0
                  ? catalogueDetails?.catalogName
                  : '-'
              }
              truncateValue={20}
            />
          </div>
          <div className="waba-catalogue-info-desc">
            <GetString
              text="Catalogue ID"
              fontSize="14px"
              fontColor="#8C8C8C"
            />
            <GetString
              text={(catalogueDetails?.catalogId ?? '-') || '-'}
              fontSize="16px"
            />
          </div>
          <div className="waba-catalogue-info-desc">
            <GetString
              text="Products Synced"
              fontSize="14px"
              fontColor="#8C8C8C"
            />

            <GetString
              text={catalogueDetails?.productsCount?.toString() ?? '-'}
              fontSize="16px"
            />
          </div>
          <div className="waba-catalogue-info-desc">
            <GetString
              text="Last Synced Date"
              fontSize="14px"
              fontColor="#8C8C8C"
            />

            <GetString text={'-'} fontSize="16px" />
          </div>
          <div className="waba-catalogue-info-desc">
            <GetString
              text="Catalogue Status"
              fontSize="14px"
              fontColor="#8C8C8C"
            />

            <GetString text={'-'} fontSize="16px" />
          </div>
          <div className="waba-catalogue-info-desc">
            <GetString text="" fontSize="14px" fontColor="#8C8C8C" />

            <GetString text={'-'} fontSize="16px" />
          </div>
        </div>
      )}
    </div>
  );
};
