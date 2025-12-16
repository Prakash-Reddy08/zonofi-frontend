import React, { useContext, useRef, useState } from 'react';
import { ImageUpload } from './image-upload';
import {
  GetString,
  ZoDatePicker,
  ZoInputText,
  ZoSelect,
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
import { fileData } from '../hooks/useCreateCampaign';
import _ from 'lodash';
import './image-upload-modal-content.scss';
import '../create-campaign.scss';
import Switch from 'react-js-switch';
import {
  CampaignActionType,
  CampaignMessage,
  CampaignDataProps,
  RepeatTypeEnum,
  FrequencyWeekDay,
  TriggerOnWeekDay,
  FrequencyWeekDays,
  TriggerFinders,
  AdSource,
  useAppSelector,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import { CampaignTemplateDropDown } from './campaign-template-dropdown';
import { getConfigValue, getFileNameFromUrl } from '@zonofi/common';
import dayjs from 'dayjs';
import { BotList } from './bot-list';
import { TeamMembers } from './team-members';
import { TemMemberListState } from '../hooks/useTeamMembers';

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
  getCampaignFrequencyText: () => string;
  setOpenTeamMemberDrawer?: React.Dispatch<React.SetStateAction<boolean>>;
  openTeamMemberDrawer?: boolean;
  teamMembers?: TemMemberListState[];
  setTeamMembers: React.Dispatch<React.SetStateAction<TemMemberListState[]>>;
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
  getCampaignFrequencyText,
  openTeamMemberDrawer,
  setOpenTeamMemberDrawer,
  teamMembers,
  setTeamMembers,
}) => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [copied, setCopied] = useState(false);
  const apiEndpoint = getConfigValue('API_ENDPOINT');
  const link = `${apiEndpoint}hub/commerce-v2/webhooks/leadgen/indiamart/${workspaceId}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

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
                src={SHARED_SVGS.TrashIconNew}
                onClick={cancelUpload}
                style={{ cursor: 'pointer', height: 16, width: 16 }}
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
                src={SHARED_SVGS.TrashIconNew}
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
            customZoInputContainerTitle={{
              paddingBottom: 2,
              marginBottom: 2,
              fontWeight: 500,
              lineHeight: '20px',
              fontSize: '16px',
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
              <GetString text="Header" fontStyle="semibold" fontSize="16px" />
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
                  'Accepted video formats: MP4 Maximum video size: 16MB. Minimum video dimensions: 1280px * 720px'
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
              fontSize="16px"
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

        {/* <div className="campaign-form-card">
          <div>
            <GetString
              text="Campaign Type"
              fontStyle="semibold"
              fontSize="16px"
            />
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
        </div> */}

        {actionType === CampaignActionType.CAMPAIGN_EDIT &&
          campaignData?.adSource !== AdSource.INDIAMART &&
          campaignData?.adSource !== AdSource.CTWA &&
          campaignData?.audienceType !== 'events' &&
          _.isNull(campaignData?.eventTriggers) && (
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
                    fontSize="16px"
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
                  backgroundColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
                  borderColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
                  color={campaignData?.scheduleEnable ? '#FFFFFF' : '#8C8C8C'}
                  size={34}
                  onChange={() => {
                    onChange('scheduleEnable', !campaignData?.scheduleEnable);
                    onChange('campaignFrequencyEnable', false);
                  }}
                />
              </div>
              <GetString
                text={
                  'If the campaign is not scheduled, it will be published immediately, and customers will receive the campaign message to place their orders right away.'
                }
                fontSize="14px"
                fontColor="#8C8C8C"
              />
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
                      ...globalStyles.flexRowAlCenter,
                      width: '100%',
                      gap: 8,
                      ...globalStyles.mT10,
                    }}
                  >
                    <div style={{ width: '18%' }}>
                      <GetString text={'Activating on:'} fontSize="12px" />
                    </div>

                    <div style={{ width: '30%', ...globalStyles.mR10 }}>
                      <ZoDatePicker
                        label={''}
                        disablePast
                        error={false}
                        onChange={(val) => {
                          onChange('startDate', val);
                        }}
                        isRequired={true}
                        title={''}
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
                    <div style={{ width: '30%' }}>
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
                  </div>
                </>
              )}
            </div>
          )}

        {actionType === CampaignActionType.CAMPAIGN_EDIT &&
          campaignData?.adSource !== AdSource.INDIAMART &&
          campaignData?.adSource !== AdSource.CTWA &&
          _.isNull(campaignData?.eventTriggers) && (
            <div className="campaign-preview-card">
              <div className="campaign-form-card-content">
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenter,
                  }}
                >
                  <GetString
                    text="Campaign Recurrence"
                    fontSize="16px"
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
                  value={campaignData?.campaignFrequencyEnable}
                  backgroundColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
                  borderColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
                  color={
                    campaignData?.campaignFrequencyEnable
                      ? '#FFFFFF'
                      : '#8C8C8C'
                  }
                  size={34}
                  onChange={() => {
                    onChange(
                      'campaignFrequencyEnable',
                      !campaignData?.campaignFrequencyEnable
                    );
                    onChange('scheduleEnable', false);
                  }}
                />
              </div>
              <GetString
                text={
                  'Enable recurrence to auto-publish this campaign on selected dates.'
                }
                fontSize="14px"
                fontColor="#8C8C8C"
              />

              {campaignData?.campaignFrequencyEnable && (
                <>
                  <div
                    style={{
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexRowAlCenter,
                      width: '100%',
                      gap: 8,
                      ...globalStyles.mT10,
                    }}
                  >
                    <div style={{ width: '18%' }}>
                      <GetString text={'Start Date:'} fontSize="12px" />
                    </div>

                    <div style={{ width: '30%', ...globalStyles.mR10 }}>
                      <ZoDatePicker
                        label={''}
                        disablePast
                        error={false}
                        onChange={(val) => {
                          onChange('campaignFrequency', {
                            ...campaignData?.campaignFrequency,
                            startDate: val,
                          });
                        }}
                        isRequired={true}
                        title={''}
                        value={campaignData?.campaignFrequency?.startDate ?? ''}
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
                    <div style={{ width: '30%' }}>
                      <ZoTimePicker
                        label=""
                        placeholder="HH:MM"
                        value={campaignData?.campaignFrequency?.startTime ?? ''}
                        onChange={(newValue) => {
                          onChange('campaignFrequency', {
                            ...campaignData?.campaignFrequency,
                            startTime: newValue,
                          });
                        }}
                        endAdornment={getImageIcon(SHARED_SVGS.TimeIcon, '0px')}
                        error={false}
                        inputFieldProps={{ padding: '8px 10px' }}
                      />
                    </div>
                  </div>

                  <div
                    style={{
                      height: '1px',
                      width: '100%',
                      backgroundColor: '#D9D9D9',
                      ...globalStyles.mT10,
                    }}
                  />

                  <div
                    style={{
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexRowAlCenter,
                      width: '100%',
                      gap: 8,
                      ...globalStyles.mT10,
                    }}
                  >
                    <div style={{ width: '18%' }}>
                      <GetString text={'Repeat Every:'} fontSize="12px" />
                    </div>

                    <div style={{ width: '30%', ...globalStyles.mR10 }}>
                      <ZoInputText
                        name=""
                        value={campaignData.campaignFrequency?.repeatFrequency}
                        inputFieldProps={{
                          name: '',
                          value:
                            campaignData.campaignFrequency?.repeatFrequency,
                          onChange: (e) =>
                            onChange('campaignFrequency', {
                              ...campaignData.campaignFrequency,
                              repeatFrequency: e?.target?.value?.toString(),
                            }),
                          type: 'number',
                        }}
                        min={1}
                        max={99}
                        maxLength={2}
                        placeholder=""
                        required={true}
                        onFocus={() => {}}
                        onBlur={() => {}}
                        customZoInputContainerTitle={{
                          paddingBottom: 2,
                          marginBottom: 2,
                          fontWeight: 500,
                          lineHeight: '20px',
                          fontFamily: 'Segoe-UI-SemiBold',
                        }}
                      />
                    </div>

                    <div style={{ width: '30%' }}>
                      <ZoSelect
                        title=""
                        value={campaignData?.campaignFrequency?.repeatType}
                        options={Object.values(RepeatTypeEnum).map((item) => ({
                          label: item,
                          value: item,
                        }))}
                        placeholder=""
                        onSelectValue={(selctedValue) => {
                          onChange('campaignFrequency', {
                            ...campaignData?.campaignFrequency,
                            repeatType: selctedValue,
                          });
                        }}
                        required={true}
                      />
                    </div>
                  </div>
                  {campaignData?.campaignFrequency?.repeatType ===
                    RepeatTypeEnum.WEEK && (
                    <div
                      style={{
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexRowAlCenter,
                        ...globalStyles.mT4,
                        marginLeft: '19.6%',
                      }}
                    >
                      {FrequencyWeekDay?.map((item) => (
                        <GetString
                          text={item?.label}
                          fontSize="14px"
                          onClick={() => {
                            const isIncludes =
                              campaignData?.campaignFrequency?.weekDays?.includes(
                                item?.value
                              );

                            const weekDays = isIncludes
                              ? campaignData?.campaignFrequency?.weekDays?.replace(
                                  item?.value,
                                  ''
                                )
                              : campaignData?.campaignFrequency?.weekDays +
                                item?.value;
                            onChange('campaignFrequency', {
                              ...campaignData?.campaignFrequency,
                              weekDays: weekDays ?? '',
                            });
                          }}
                          style={{
                            ...globalStyles.pT4,
                            borderRadius: '50px',
                            ...globalStyles.mR8,
                            height: '30px',
                            width: '30px',
                            boxSizing: 'border-box',
                            cursor: 'pointer',
                            textAlign: 'center',
                            backgroundColor:
                              campaignData?.campaignFrequency?.weekDays?.includes(
                                item?.value
                              )
                                ? '#32A7E8'
                                : 'transparent',
                            ...(campaignData?.campaignFrequency?.weekDays?.includes(
                              item?.value
                            )
                              ? {}
                              : { border: '1px solid #D9D9D9' }),
                          }}
                          fontColor={
                            campaignData?.campaignFrequency?.weekDays?.includes(
                              item?.value
                            )
                              ? '#fff'
                              : '#000'
                          }
                        />
                      ))}
                    </div>
                  )}

                  {campaignData?.campaignFrequency?.repeatType ===
                    RepeatTypeEnum.MONTH && (
                    <>
                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.flexRowAlCenter,
                          width: '100%',
                          gap: 8,
                          ...globalStyles.mT10,
                        }}
                      >
                        <div
                          style={{
                            width: '18%',
                            gap: '12px',
                            ...globalStyles.displayFlex,
                            ...globalStyles.flexRowAlCenter,
                          }}
                        >
                          <Radio
                            checked={
                              campaignData.campaignFrequency?.isTriggerOnDay
                            }
                            size="small"
                            value={
                              campaignData.campaignFrequency?.isTriggerOnDay
                            }
                            onChange={() =>
                              onChange('campaignFrequency', {
                                ...campaignData.campaignFrequency,
                                isTriggerOnDay: true,
                                weekDays: '',
                              })
                            }
                            style={{
                              padding: '0px',
                              color: `${
                                !campaignData.campaignFrequency?.isTriggerOnDay
                                  ? '#758195'
                                  : '#32A7E8'
                              }`,
                            }}
                          />
                          <div
                            className="campaign-form-radio-text"
                            onClick={() =>
                              onChange('campaignFrequency', {
                                ...campaignData.campaignFrequency,
                                isTriggerOnDay: true,
                                weekDays: '',
                              })
                            }
                          >
                            <GetString text="On Day" fontStyle="semibold" />
                          </div>
                        </div>

                        <div style={{ width: '30%' }}>
                          <ZoInputText
                            name=""
                            value={campaignData.campaignFrequency?.triggerOnDay}
                            inputFieldProps={{
                              name: '',
                              value:
                                campaignData.campaignFrequency?.triggerOnDay,
                              onChange: (e) =>
                                onChange('campaignFrequency', {
                                  ...campaignData.campaignFrequency,
                                  triggerOnDay: e?.target?.value?.toString(),
                                }),
                              type: 'number',
                            }}
                            min={1}
                            max={99}
                            maxLength={2}
                            placeholder=""
                            required={true}
                            disabled={
                              !campaignData.campaignFrequency?.isTriggerOnDay
                            }
                            onFocus={() => {}}
                            onBlur={() => {}}
                            customZoInputContainerTitle={{
                              paddingBottom: 2,
                              marginBottom: 2,
                              fontWeight: 500,
                              lineHeight: '20px',
                              fontFamily: 'Segoe-UI-SemiBold',
                            }}
                          />
                        </div>
                      </div>

                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.flexRowAlCenter,
                          width: '100%',
                          gap: 8,
                          ...globalStyles.mT10,
                        }}
                      >
                        <div
                          style={{
                            width: '18%',
                            gap: '12px',
                            ...globalStyles.displayFlex,
                            ...globalStyles.flexRowAlCenter,
                          }}
                        >
                          <Radio
                            checked={
                              !campaignData.campaignFrequency?.isTriggerOnDay
                            }
                            size="small"
                            value={
                              campaignData.campaignFrequency?.isTriggerOnDay
                            }
                            onChange={() =>
                              onChange('campaignFrequency', {
                                ...campaignData.campaignFrequency,
                                isTriggerOnDay: false,
                                weekDays: 'Monday',
                              })
                            }
                            style={{
                              padding: '0px',
                              color: `${
                                campaignData.campaignFrequency?.isTriggerOnDay
                                  ? '#758195'
                                  : '#32A7E8'
                              }`,
                            }}
                          />
                          <div
                            className="campaign-form-radio-text"
                            onClick={() => {
                              onChange('campaignFrequency', {
                                ...campaignData.campaignFrequency,
                                isTriggerOnDay: false,
                                weekDays: 'Monday',
                              });
                            }}
                          >
                            <GetString text="On the" fontStyle="semibold" />
                          </div>
                        </div>

                        <div style={{ width: '30%', ...globalStyles.mR10 }}>
                          <ZoSelect
                            title=""
                            value={
                              campaignData?.campaignFrequency?.triggerOnWeekDay
                            }
                            disabled={
                              campaignData?.campaignFrequency?.isTriggerOnDay
                            }
                            options={TriggerOnWeekDay}
                            placeholder=""
                            onSelectValue={(selctedValue) => {
                              onChange('campaignFrequency', {
                                ...campaignData?.campaignFrequency,
                                triggerOnWeekDay: selctedValue,
                              });
                            }}
                            required={true}
                          />
                        </div>
                        <div style={{ width: '30%' }}>
                          <ZoSelect
                            title=""
                            value={campaignData?.campaignFrequency?.weekDays}
                            options={FrequencyWeekDays}
                            placeholder=""
                            disabled={
                              campaignData?.campaignFrequency?.isTriggerOnDay
                            }
                            onSelectValue={(selctedValue) => {
                              onChange('campaignFrequency', {
                                ...campaignData?.campaignFrequency,
                                weekDays: selctedValue,
                              });
                            }}
                            required={true}
                          />
                        </div>
                      </div>
                    </>
                  )}

                  <div
                    style={{
                      height: '1px',
                      width: '100%',
                      backgroundColor: '#D9D9D9',
                      ...globalStyles.mT10,
                    }}
                  />
                  <div
                    style={{
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexRowAlCenter,
                      width: '100%',
                      gap: 8,
                      ...globalStyles.mT10,
                      ...globalStyles.mB10,
                    }}
                  >
                    <div style={{ width: '18%' }}>
                      <GetString text={'End Date:'} fontSize="12px" />
                    </div>

                    <div style={{ width: '30%', ...globalStyles.mR10 }}>
                      <ZoDatePicker
                        title={''}
                        label={''}
                        disablePast
                        error={false}
                        onChange={(val) => {
                          onChange('campaignFrequency', {
                            ...campaignData?.campaignFrequency,
                            endDate: val,
                          });
                        }}
                        height={38}
                        isRequired={true}
                        value={campaignData?.campaignFrequency?.endDate ?? ''}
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
                  </div>
                  {campaignData?.campaignFrequency?.startDate &&
                  !_.isEmpty(campaignData?.campaignFrequency?.startDate) ? (
                    <div className="scheduler-tool-tip-info">
                      <img
                        src={SHARED_SVGS.InfoIcon}
                        style={{ height: 16, width: 16, ...globalStyles.mR4 }}
                      />

                      <GetString
                        text={getCampaignFrequencyText()}
                        fontSize="12px"
                      />
                    </div>
                  ) : null}
                </>
              )}
            </div>
          )}

        {actionType === CampaignActionType.CAMPAIGN_EDIT && (
          <div>
            {campaignData?.adSource !== AdSource.INDIAMART
              ? campaignData?.whatsAddEnabled && (
                  <div
                    className="campaign-ctwa-view"
                    style={{
                      height: 'max-content',
                      padding: 16,
                      boxSizing: 'border-box',
                    }}
                  >
                    <GetString
                      text="Associate to Facebook Ad and Post"
                      fontSize="16px"
                      fontStyle="semibold"
                    />
                    <GetString
                      text="Pick from manual selection, Facebook ad data, or smart segmentation to reach the right customers effectively."
                      fontSize="12px"
                      fontColor="#8C8C8C"
                    />

                    <div
                      style={{
                        ...globalStyles.mT10,
                        width: '100%',
                      }}
                    >
                      <ZoInputText
                        name="Facebook Ad ID"
                        title="Facebook Ad ID"
                        value={campaignData.campaignName}
                        inputFieldProps={{
                          name: 'Facebook Ad ID',
                          placeholder: 'Enter your Facebook Ad ID',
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
                    <div style={{ ...globalStyles.mT10, width: '100%' }}>
                      <ZoInputText
                        name="Facebook Post ID"
                        title="Facebook Post ID"
                        value={campaignData.campaignName}
                        inputFieldProps={{
                          name: 'Facebook Post ID',
                          value: campaignData.postId,
                          placeholder: 'Enter your Facebook Post ID',
                          onChange: (e) => onChange('postId', e.target.value),
                          type: 'text',
                        }}
                        placeholder="Enter"
                        required={false}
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
                )
              : campaignData?.adSource === AdSource.INDIAMART && (
                  <div className="campaign-form-card">
                    <div>
                      <GetString
                        text="India Mart"
                        fontSize="16px"
                        fontStyle="semibold"
                      />
                      <GetString
                        text="Easily connect your IndiaMART account with ZöTok to receive and manage leads in real time. Automate notifications, speed up responses, and engage customers—all from one platform."
                        fontSize="12px"
                        fontColor="#8C8C8C"
                      />

                      <div className="campaign-adSource-copy-link">
                        <div className="campaign-adSource-copy-link__box">
                          <GetString
                            text={link}
                            fontSize="14px"
                            fontColor="#333"
                            className="campaign-adSource-copy-link__text"
                          />
                          <button
                            className="campaign-adSource-copy-link__button"
                            onClick={handleCopy}
                          >
                            {copied ? 'Copied!' : 'Copy Link'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
          </div>
        )}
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
                  text="Assign Team Member"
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
                value={campaignData?.teamMemberEnable}
                backgroundColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
                borderColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
                color={campaignData?.teamMemberEnable ? '#FFFFFF' : '#8C8C8C'}
                size={30}
                onChange={() => {
                  onChange('teamMemberEnable', !campaignData?.teamMemberEnable);
                }}
              />
            </div>
            <GetString
              text={
                'Enable this to automatically assign a team member to new customers in this campaign.'
              }
              fontSize="14px"
              fontColor="#8C8C8C"
            />

            {campaignData?.teamMemberEnable && (
              <TeamMembers
                campaignData={campaignData}
                onChange={onChange}
                setOpenTeamMemberDrawer={setOpenTeamMemberDrawer}
                openTeamMemberDrawer={openTeamMemberDrawer}
                teamMembers={teamMembers}
                setTeamMembers={setTeamMembers}
                actionType={actionType}
              />
            )}
          </div>
        )}

        {actionType === CampaignActionType.CAMPAIGN_EDIT &&
          _.isNull(campaignData?.eventTriggers) && (
            <div className="campaign-preview-card">
              <div className="campaign-form-card-content">
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenter,
                  }}
                >
                  <GetString
                    text="Assign Bot"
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
                  value={campaignData?.botEnable}
                  backgroundColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
                  borderColor={{ off: '#F0F0F0', on: '#2ABB7F' }}
                  color={campaignData?.botEnable ? '#FFFFFF' : '#8C8C8C'}
                  size={30}
                  onChange={() => {
                    onChange('botEnable', !campaignData?.botEnable);
                  }}
                />
              </div>
              <GetString
                text={
                  'Assign a bot and let it do the talking for your campaign.'
                }
                fontSize="14px"
                fontColor="#8C8C8C"
              />

              {campaignData?.botEnable && (
                <BotList campaignData={campaignData} onChange={onChange} />
              )}
            </div>
          )}
      </div>
    </div>
  );
};
