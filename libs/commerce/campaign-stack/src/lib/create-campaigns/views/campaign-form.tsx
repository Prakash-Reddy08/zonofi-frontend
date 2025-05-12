import React, { useContext, useRef, useState } from 'react';
import { ImageUpload } from './image-upload';
import {
  GetString,
  ZoDatePicker,
  ZoInputText,
  ZoTimePicker,
} from '@zonofi/zo-components';
import {
  SHARED_PNGS,
  SHARED_SVGS,
  Strings,
  TexWithTruncate,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import { Radio, Tooltip } from '@mui/material';
import { CampaignDataProps } from '../CreateCampaigns';
import { fileData } from '../hooks/useCreateCampaign';
import _ from 'lodash';
import './image-upload-modal-content.scss';
import '../create-campaign.scss';
import Switch from 'react-js-switch';
import { CampaignActionType, CampaignMessage } from '@zonofi/seller-rtk-store';
import { CampaignTemplateDropDown } from './campaign-template-dropdown';
import { getFileNameFromUrl } from '@zonofi/common';

interface CampaignFormProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
  fileUploaded: boolean;
  fileData: fileData;
  openUploadModal: boolean;
  uploadedFileDetails?: File;
  fileSize: {
    size: number;
    unit: string;
  };
  error: string;
  openFileSelector: () => void;
  cancelUpload: () => void;
  currentStep: string;
  actionType: CampaignActionType;
}

export const CampaignForm: React.FC<CampaignFormProps> = ({
  campaignData,
  onChange,
  fileUploaded,
  fileData,
  openUploadModal,
  uploadedFileDetails,
  fileSize,
  error,
  openFileSelector,
  cancelUpload,
  currentStep,
  actionType,
}) => {
  const { theme } = useContext(ThemeContext);

  const getImageIcon = (src: string, marginLeft?: string, size?: string) => {
    return (
      <img
        alt="icon"
        src={src}
        width={size || '20px'}
        height={size || '20px'}
        style={{ marginLeft: marginLeft || '8px', cursor: 'pointer' }}
      />
    );
  };

  const renderPreview = () => {
    switch (
      campaignData?.headerDetails?.campaignHeaderFormat ||
      campaignData?.productView
    ) {
      case 'DOCUMENT':
        return (
          <div className="campaign-document-preview-box">
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <img
                src={SHARED_SVGS?.DocumentIcon}
                alt=""
                className="campaign-document-preview-box-icon"
              />

              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexColumn,
                  marginLeft: 10,
                }}
              >
                <TexWithTruncate
                  title={
                    uploadedFileDetails?.name ??
                    getFileNameFromUrl(campaignData?.imageUri ?? '')
                  }
                  truncateValue={36}
                  fontStyle="semibold"
                />
              </div>
            </div>
            <img
              src={SHARED_SVGS.CloseCrossIcon}
              onClick={cancelUpload}
              style={{ cursor: 'pointer', height: 12, width: 12 }}
            />
          </div>
        );
      case 'IMAGE':
      case 'LIST':
        return (
          <div
            className="image-modal-uploaded-container"
            style={{
              backgroundImage: `url(${
                fileData?.uri ? fileData?.uri : campaignData.imageUri
              })`,
            }}
          >
            <div className="close-icon">
              <img
                src={SHARED_SVGS.CloseCrossIcon}
                onClick={cancelUpload}
                style={{ cursor: 'pointer', height: 12, width: 12 }}
              />
            </div>
          </div>
        );
      case 'VIDEO':
        return (
          <div className="image-modal-uploaded-container">
            <video
              controls
              src={fileData?.uri ? fileData?.uri : campaignData.imageUri}
              style={{ width: '100%', height: '100%', borderRadius: 12 }}
            >
              Your browser does not support the video tag.
            </video>
            <div className="close-icon">
              <img
                src={SHARED_SVGS.CloseCrossIcon}
                onClick={cancelUpload}
                style={{
                  cursor: 'pointer',
                  height: 12,
                  width: 12,
                  zIndex: 9999999,
                }}
              />
            </div>
          </div>
        );

      default:
        return <div>No preview available for this document type.</div>;
    }
  };

  const renderUploadButton = () => {
    const message =
      campaignData?.headerDetails?.campaignHeaderFormat === 'IMAGE' ||
      campaignData?.productView === 'LIST'
        ? 'Upload file here or Browse'
        : campaignData?.headerDetails?.campaignHeaderFormat === 'DOCUMENT'
        ? 'Click here to upload file'
        : 'Click here to upload video';
    const icon =
      campaignData?.headerDetails?.campaignHeaderFormat === 'IMAGE' ||
      campaignData?.productView === 'LIST' ? (
        <img src={SHARED_SVGS.PhotoIcon} />
      ) : campaignData?.headerDetails?.campaignHeaderFormat === 'DOCUMENT' ? (
        <img src={SHARED_SVGS.FileUpload} style={{ height: 20, width: 20 }} />
      ) : (
        <img
          src={SHARED_PNGS.CampaignDefaultTemplateVideoDefault}
          style={{ height: 40 }}
        />
      );

    return fileUploaded && !openUploadModal ? (
      <>
        {!_.isEmpty(error) ? (
          <div
            className="image-modal-uploaded-container"
            style={{
              minHeight: 200,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                ...theme.fontConfig.semiBold,
                ...globalStyles.mB6,
                ...globalStyles.font14,
              }}
            >
              {uploadedFileDetails && uploadedFileDetails?.name}
            </div>

            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenterJcCenter,
              }}
            >
              <div
                style={{ ...{ color: '#9295A5' }, ...theme.fontConfig.italic }}
              >
                {`${fileSize.size} ${fileSize.unit} - `}
              </div>
              <div
                style={{
                  ...{ color: '#9295A5' },

                  ...{
                    ...theme.fontConfig.italic,
                    color: !_.isEmpty(error)
                      ? theme.status.danger
                      : theme.status.success,
                  },
                }}
              >
                {error}
              </div>
            </div>
            <div
              style={{
                backgroundColor: !_.isEmpty(error)
                  ? theme.status.danger
                  : theme.status.success,
                height: 3,
                borderRadius: 5,
                width: 150,
                alignSelf: 'center',
                marginTop: 10,
                marginBottom: 10,
              }}
            />
            <div
              style={{
                ...theme.fontConfig.bold,
                color: colors.vividSkyBlue.color,
                fontSize: 14,
              }}
              onClick={() => openFileSelector()}
            >
              Reupload File
            </div>
          </div>
        ) : (
          <>{renderPreview()}</>
        )}
      </>
    ) : (
      <div
        className="image-modal-upload-container-commerce"
        onClick={() => {
          openFileSelector();
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            gap: 8,
            alignItems: 'center',
          }}
        >
          <img
            src={SHARED_SVGS?.FileUpload}
            alt="fileUpload"
            width={24}
            height={24}
          />
          <GetString text={message} />
        </div>
      </div>
    );
  };

  const setData = (newData: { id: string; value: string; msgId: string }[]) => {
    const updatedArray =
      newData
        ?.map((x: any) => x?.value)
        ?.map((y) =>
          Object.values(CampaignMessage)?.includes(y) ? `{{${y}}}` : y
        ) ?? [];

    const components = campaignData?.template?.components?.map((x) => {
      if (x?.type === 'BODY') {
        const example = {
          ...x?.example,
          body_text: [updatedArray],
        };
        return {
          ...x,
          example,
        };
      } else {
        return x;
      }
    });

    const updatedTemplate = {
      ...campaignData?.template,
      components,
    };

    onChange('template', updatedTemplate);
  };

  return (
    <div className="campaign-form-wrapper">
      <div className="campaign-form">
        <div className="campaign-form-card">
          <ZoInputText
            name="Campaign Name"
            title="Campaign Name"
            value={campaignData.campaignName}
            inputFieldProps={{
              name: 'campaignName',
              value: campaignData.campaignName,
              onChange: (e) => onChange('campaignName', e.target.value),
              type: 'text',
            }}
            placeholder="Enter name"
            required={true}
            onFocus={() => {}}
            onBlur={() => {}}
            customZoInputContinaerTitle={{
              paddingBottom: 2,
              marginBottom: 2,
              fontWeight: 500,
              lineHeight: '20px',
              fontFamily: 'Segoe-UI-SemiBold',
            }}
            extraDescription={
              <div className="campaign-form-card-title">Name your campaign</div>
            }
          />
        </div>

        {(campaignData.productView === 'LIST' ||
          (campaignData.productView === 'CUSTOM' &&
            campaignData.headerDetails?.campaignHeaderFormat === 'IMAGE')) && (
          <div
            className="campaign-form-card"
            style={{
              ...(fileUploaded ? { flex: '0 0 auto', height: 400 } : {}),
            }}
          >
            <div>
              <GetString text="Header" fontStyle="semibold" />
              <GetString
                text="Add a title or choose which type of media you’ll use for this header"
                fontStyle="regular"
                style={{ color: '#8C8C8C' }}
              />
            </div>
            <div style={{ display: 'flex', gap: 1 }}>
              <Radio
                checked={true}
                size="small"
                value={'Image'}
                style={{
                  padding: '0px',
                  color: '#32A7E8',
                }}
              />
              <GetString text="Image" fontStyle="semibold" />
            </div>
            {renderUploadButton()}
            <GetString
              text="Accepted file formats: PNG and JPEG. Maximum file size: 5MB. Minimum image dimensions: 1280px * 720px"
              fontSize="12px"
              fontColor="#8C8C8C"
            />
          </div>
        )}

        {campaignData.productView === 'CUSTOM' &&
          campaignData.headerDetails?.campaignHeaderFormat === 'DOCUMENT' && (
            <div className="campaign-form-card">
              <GetString text="header" fontStyle="semibold" />
              <GetString
                text="Upload relevant campaign document*"
                fontStyle="regular"
              />
              {renderUploadButton()}
              <GetString
                text={Strings.UPLOAD_ORDER_FILE_TYPES}
                fontSize="12px"
                fontColor="#8C8C8C"
              />
            </div>
          )}

        {campaignData.productView === 'CUSTOM' &&
          campaignData.headerDetails?.campaignHeaderFormat === 'VIDEO' && (
            <div className="campaign-form-card">
              <GetString text="header" fontStyle="semibold" />
              <GetString
                text="Upload relevant campaign video*"
                fontStyle="regular"
              />
              {renderUploadButton()}
              <GetString
                text={
                  'Accepted file formats: MP4 and MOV, WebM. Maximum video size: 5MB. Minimum video dimensions: 1280px * 720px'
                }
                fontSize="12px"
                fontColor="#8C8C8C"
              />
            </div>
          )}

        {campaignData?.messages?.some((x) =>
          x?.msgId?.includes('customTemplate')
        ) ? (
          <div className="campaign-form-card">
            <GetString
              text="Template Body"
              fontStyle="semibold"
              style={{ marginBottom: -4 }}
            />
            <GetString
              text="Use the dropdown to select a variable or choose “Custom Message” to enter your own. Please ensure the sentence is correct in the template, as any mistakes may change the meaning and convey the message incorrectly."
              fontSize="14px"
              style={{ color: '#8c8c8c' }}
            />
            {campaignData?.messages?.map((item, index) => {
              return (
                <CampaignTemplateDropDown
                  item={item}
                  index={index}
                  campaignData={campaignData}
                  onChange={onChange}
                  setData={setData}
                />
              );
            })}
          </div>
        ) : null}

        <div className="campaign-form-card">
          <div>
            <GetString text="Campaign Type" fontStyle="semibold" />
            <GetString
              text="Choose how you want to showcase your products to customers"
              fontStyle="regular"
              style={{ color: '#8C8C8C' }}
            />
          </div>
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
              gap: '12px',
            }}
          >
            <div
              className="campaign-form-radio-btn"
              style={
                campaignData.campaignType !== 'ORDER'
                  ? { borderColor: '#D9D9D9' }
                  : { backgroundColor: '#ebf6fd' }
              }
            >
              <img
                src={SHARED_SVGS.BookOrderView}
                alt=""
                style={{ width: '100%' }}
              />
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlFlexStart,
                }}
              >
                <Radio
                  checked={campaignData.campaignType === 'ORDER'}
                  size="small"
                  value={'ORDER'}
                  onChange={() => onChange('campaignType', 'ORDER')}
                  style={{
                    padding: '0px',
                    color: `${
                      campaignData.campaignType !== 'ORDER'
                        ? '#758195'
                        : '#32A7E8'
                    }`,
                  }}
                />
                <div
                  className="campaign-form-radio-text"
                  onClick={() => onChange('campaignType', 'ORDER')}
                >
                  <GetString text="Book Order" fontStyle="semibold" />
                  <GetString
                    text="Display products with prices for buyer to place Order"
                    fontSize="12px"
                  />
                </div>
              </div>
            </div>

            <div
              className="campaign-form-radio-btn"
              style={
                campaignData.campaignType !== 'ENQUIRY'
                  ? { borderColor: '#D9D9D9' }
                  : { backgroundColor: '#ebf6fd' }
              }
            >
              <img
                src={SHARED_SVGS.BookEnquiries}
                alt=""
                style={{ width: '100%' }}
              />
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlFlexStart,
                }}
              >
                <Radio
                  checked={campaignData.campaignType === 'ENQUIRY'}
                  size="small"
                  value="ENQUIRY"
                  onChange={() => {
                    onChange('campaignType', 'ENQUIRY');
                  }}
                  style={{
                    padding: '0px',
                    color: `${
                      campaignData.campaignType !== 'ENQUIRY'
                        ? '#758195'
                        : '#32A7E8'
                    }`,
                  }}
                />
                <div
                  className="campaign-form-radio-text"
                  onClick={() => {
                    onChange('campaignType', 'ENQUIRY');
                  }}
                >
                  <GetString text="Book Enquiries" fontStyle="semibold" />
                  <GetString
                    text="Display products without prices for your buyers to enquire about prices"
                    fontSize="12px"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {actionType === CampaignActionType.CAMPAIGN_EDIT && (
          <div className="campaign-preview-card">
            <div className="campaign-form-card-content">
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenter,
                }}
              >
                <GetString
                  text="Schedule Campaign"
                  fontSize="14px"
                  fontStyle="semibold"
                />
                <GetString
                  text="Optional"
                  fontSize="12px"
                  style={{
                    backgroundColor: '#F0F0F0',
                    borderRadius: 4,
                    padding: 4,
                    ...globalStyles.mT4,
                    ...globalStyles.mL4,
                  }}
                />
              </div>

              <Switch
                value={campaignData?.scheduleEnable}
                backgroundColor={{ off: '#BFC0C2', on: '#2ABB7F' }}
                borderColor={{ off: '#BFC0C2', on: '#2ABB7F' }}
                size={30}
                onChange={() => {
                  onChange('scheduleEnable', !campaignData?.scheduleEnable);
                }}
              />
            </div>
            {campaignData?.scheduleEnable && (
              <>
                <div className="scheduler-tool-tip-info">
                  <img src={SHARED_SVGS.InfoIcon} />
                  <div
                    style={{
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexColumn,
                      ...globalStyles.mL12,
                    }}
                  >
                    <GetString
                      text={'Tip'}
                      fontStyle="semibold"
                      fontSize="12px"
                    />
                    <GetString
                      text={
                        'Always schedule campaign for 10:00 AM to reach early morning buyers and boost visibility.'
                      }
                      fontSize="12px"
                    />
                  </div>
                </div>
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenterJcSpaceBetn,
                    width: '100%',
                    gap: 8,
                  }}
                >
                  <div style={{ width: '30%' }}>
                    <ZoDatePicker
                      label={''}
                      disablePast
                      error={false}
                      onChange={(val) => {
                        onChange('startDate', val);
                      }}
                      isRequired={true}
                      title={'Activating on'}
                      value={campaignData?.startDate ?? ''}
                      placeholder="DD/MM/YYYY"
                      endAdornment={getImageIcon(
                        SHARED_SVGS.CalendarIcon,
                        '0px',
                        '15px'
                      )}
                      height={38}
                      inputFieldProps={{ padding: '8px 10px' }}
                      dateFeildStyleProps={{ padding: '8px 10px' }}
                    />
                  </div>
                  <div style={{ width: '20%', ...globalStyles.mT20 }}>
                    <ZoTimePicker
                      label=""
                      placeholder="HH:MM"
                      value={campaignData?.startTime ?? ''}
                      onChange={(newValue) => {
                        onChange('startTime', newValue);
                      }}
                      endAdornment={getImageIcon(SHARED_SVGS.TimeIcon, '0px')}
                      error={false}
                      inputFieldProps={{ padding: '8px 10px' }}
                    />
                  </div>

                  <div style={{ width: '30%' }}>
                    <ZoDatePicker
                      title={'Expiring on'}
                      label={''}
                      disablePast
                      error={false}
                      onChange={(val) => {
                        onChange('endDate', val);
                      }}
                      height={38}
                      isRequired={true}
                      value={campaignData?.endDate ?? ''}
                      placeholder="DD/MM/YYYY"
                      endAdornment={getImageIcon(
                        SHARED_SVGS.CalendarIcon,
                        '0px',
                        '15px'
                      )}
                      inputFieldProps={{ padding: '8px 10px' }}
                      dateFeildStyleProps={{ padding: '8px 10px' }}
                    />
                  </div>

                  <div style={{ width: '20%', ...globalStyles.mT20 }}>
                    <ZoTimePicker
                      label=""
                      placeholder="HH:MM"
                      value={campaignData?.endTime ?? ''}
                      onChange={(newValue) => {
                        onChange('endTime', newValue);
                      }}
                      endAdornment={getImageIcon(SHARED_SVGS.TimeIcon, '0px')}
                      error={false}
                      inputFieldProps={{ padding: '8px 10px' }}
                    />
                  </div>
                </div>

                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.alignItemsCenter,
                    ...globalStyles.mT8,
                  }}
                ></div>
              </>
            )}
          </div>
        )}

        <div className="campaign-form-card">
          <div className="campaign-form-card-content">
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <GetString
                text="Enable Click to WhatsApp Ads(CTWA)"
                fontSize="14px"
                fontStyle="semibold"
              />
              <GetString
                text="Optional"
                fontSize="12px"
                style={{
                  backgroundColor: '#F0F0F0',
                  borderRadius: 4,
                  padding: 4,
                  ...globalStyles.mT4,
                  ...globalStyles.mL4,
                }}
              />
            </div>

            <Switch
              value={campaignData?.whatsAddEnabled}
              backgroundColor={{ off: '#BFC0C2', on: '#2ABB7F' }}
              borderColor={{ off: '#BFC0C2', on: '#2ABB7F' }}
              size={30}
              onChange={() => {
                onChange('whatsAddEnabled', !campaignData?.whatsAddEnabled);
              }}
            />
          </div>
          <GetString
            text="Integrate with your Facebook ads. Use this data to track and optimize ad performance seamlessly."
            fontSize="12px"
            fontColor="#8C8C8C"
          />

          {campaignData?.whatsAddEnabled && (
            <div className="campaign-form-search-content">
              <div
                style={{
                  ...globalStyles.mT10,
                  ...globalStyles.mR16,
                  width: '48%',
                }}
              >
                <ZoInputText
                  name="Ad ID"
                  title="Ad ID"
                  value={campaignData.campaignName}
                  inputFieldProps={{
                    name: 'Ad ID',
                    value: campaignData.AddId,
                    onChange: (e) => onChange('AddId', e.target.value),
                    type: 'text',
                  }}
                  placeholder="Enter"
                  required={true}
                  onFocus={() => {}}
                  onBlur={() => {}}
                  extraTitle={
                    <div>
                      <Tooltip title="Add ID">
                        <img src={SHARED_SVGS?.InfoIconBlack} />
                      </Tooltip>
                    </div>
                  }
                />
              </div>
              <div style={{ ...globalStyles.mT10, width: '48%' }}>
                <ZoInputText
                  name="Post ID"
                  title="Post ID"
                  value={campaignData.campaignName}
                  inputFieldProps={{
                    name: 'Post ID',
                    value: campaignData.postId,
                    onChange: (e) => onChange('postId', e.target.value),
                    type: 'text',
                  }}
                  placeholder="Enter"
                  required={true}
                  onFocus={() => {}}
                  onBlur={() => {}}
                  extraTitle={
                    <div>
                      <Tooltip title="Post ID">
                        <img src={SHARED_SVGS?.InfoIconBlack} />
                      </Tooltip>
                    </div>
                  }
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
