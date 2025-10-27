import { WABACatalogueDetails } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, TexWithTruncate, globalStyles } from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';
import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

export const WabaTemplatesDetailsInformation: React.FC<any> = ({
  wabaTemplateList,
  catalogueDetails,
  setOpenWabaDetailsDrawer,
}: {
  wabaTemplateList: any;
  catalogueDetails: WABACatalogueDetails;
  setOpenWabaDetailsDrawer: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const [searchParams] = useSearchParams();
  const isCoexistence = searchParams.get('isCoexistence');
  useEffect(() => {
    console.log('isCoexistence', isCoexistence);
  }, [isCoexistence]);

  const getLastSyncedAtDateInFormat = (
    lastSyncedAt: string | null | undefined
  ) => {
    if (!lastSyncedAt) {
      return '-'; // or return "", or whatever fallback you want
    }

    const date = new Date(lastSyncedAt);

    if (isNaN(date.getTime())) {
      console.warn('Invalid date value:', lastSyncedAt);
      return 'Invalid Date';
    }

    const options: Intl.DateTimeFormatOptions = {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    };

    return new Intl.DateTimeFormat('en-GB', options).format(date);
  };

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
            text="Service Provider"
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
        <div
          className="waba-templates-info-desc"
          style={{ ...globalStyles.flexRowAlCenter, gap: 8, cursor: 'pointer' }}
          onClick={() => {
            setOpenWabaDetailsDrawer(true);
          }}
        >
          <GetString
            text="Other details"
            fontSize="14px"
            fontColor="#32A7E8"
            fontStyle="semibold"
          />
          <img src={SHARED_SVGS.ArrowRightBlue} />
        </div>
      </div>
      {/* {isCoexistence === 'false' && (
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
              text={
                catalogueDetails?.catalogId &&
                catalogueDetails?.catalogId?.length > 0
                  ? catalogueDetails?.catalogId
                  : '-'
              }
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
              text={
                catalogueDetails?.productsCount
                  ? catalogueDetails?.productsCount?.toString()
                  : '-'
              }
              fontSize="16px"
            />
          </div>
          <div className="waba-catalogue-info-desc">
            <GetString
              text="Last Synced Date"
              fontSize="14px"
              fontColor="#8C8C8C"
            />

            <GetString
              text={getLastSyncedAtDateInFormat(catalogueDetails?.lastSyncedAt)}
              fontSize="16px"
            />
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

            <GetString text={''} fontSize="16px" />
          </div>
        </div>
      )} */}
    </div>
  );
};
