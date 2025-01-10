import React, { useContext, useRef, useState } from 'react';
import { ImageUpload } from './image-upload';
import { GetString, ZoDatePicker, ZoTimePicker } from '@zonofi/zo-components';
import {
  InputText,
  SHARED_SVGS,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import {
  MenuItem,
  OutlinedInput,
  Radio,
  Select,
  TextField,
  Box,
  Menu,
} from '@mui/material';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import { fileData } from '../hooks/useCreateCampaign';
import _ from 'lodash';
import './image-upload-modal-content.scss';
import Switch from 'react-js-switch';
import { CampaignActionType, CampaignMessage } from '@zonofi/seller-rtk-store';
import { convertCamelCaseToRegularCase } from '@zonofi/common';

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
interface DropdownOptions {
  [key: number]: HTMLElement | null;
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
  const textFieldWrapperRef = useRef<HTMLDivElement | null>(null);
  const [anchorEls, setAnchorEls] = useState<DropdownOptions>({});

  const handleDropdownClose = (index: number) => {
    setAnchorEls((prev) => ({ ...prev, [index]: null }));
  };

  const [openStates, setOpenStates] = useState<boolean[]>(
    campaignData?.messages?.map(() => false) || []
  );

  const handleOpen = (index: number) => {
    const updatedStates = [...openStates];
    updatedStates[index] = true;
    setOpenStates(updatedStates);
  };

  const handleClose = (index: number) => {
    const updatedStates = [...openStates];
    updatedStates[index] = false;
    setOpenStates(updatedStates);
  };

  React.useEffect(() => {
    if (textFieldWrapperRef.current) {
      const input = textFieldWrapperRef.current.querySelector('input'); // Find the input element
      if (input) {
        input.focus(); // Focus the input element directly
      }
    }
  }, [campaignData?.messages]);

  const handleMenuItemClick = (
    index: number,
    value: CampaignMessage,
    item: {
      id: string;
      value: string;
      msgId: string;
    }
  ) => {
    const updatedData = campaignData?.messages?.map((x) => {
      if (x?.msgId === item?.msgId) {
        return {
          ...x,
          id: value,
          value: value,
        };
      }
      return x;
    });
    setData(updatedData ?? []);
    onChange('messages', updatedData);
    handleDropdownClose(index);
  };

  const CustomTextFieldProps = {
    '& .MuiInputLabel-root': {
      color: '#1D1D22',
      fontSize: 14,
      fontFamily: theme.fontConfig.regular.fontFamily,
      transform: 'translate(14px, 12px) scale(1)',
      '&.Mui-focused': {
        fontFamily: theme.fontConfig.semiBold.fontFamily,
        color: '#1D1D22',
        fontSize: 12,
        transform: 'translate(14px, -6px) scale(0.75)',
      },
      '&.MuiInputLabel-shrink': {
        transform: 'translate(14px, -6px) scale(0.75)',
      },
    },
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

  const renderUploadButton = () => {
    return fileUploaded && !openUploadModal ? (
      <div className="image-modal-uploaded-container">
        {!_.isEmpty(error) ? (
          <>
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
          </>
        ) : (
          <>
            <img
              src={fileData?.uri ? fileData?.uri : campaignData.imageUri}
              alt=""
              style={{ width: '100%', height: '100%', borderRadius: 12 }}
            />
            <div className="close-icon">
              <img
                src={SHARED_SVGS.CrossIcon}
                onClick={cancelUpload}
                style={{ cursor: 'pointer', height: 12, width: 12 }}
              />
            </div>
          </>
        )}
      </div>
    ) : (
      <div
        className="image-modal-upload-container"
        onClick={() => {
          openFileSelector();
        }}
      >
        <img
          src={SHARED_SVGS.UploadFileIcon}
          alt=""
          style={{ ...globalStyles.mR8 }}
        />
        <div
          style={{
            ...theme.fontConfig.regular,
            ...globalStyles.font14,
          }}
        >
          Upload image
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
      {/* <GetString text="Campaign Details" fontStyle="semibold" /> */}
      <div className="campaign-form">
        <div className="campaign-form-card">
          <GetString
            text="Campaign Name"
            fontStyle="semibold"
            style={{ ...globalStyles.mT10 }}
          />
          <InputText
            name={'Campaign Name*'}
            onBlur={() => {}}
            placeholder="Enter"
            inputFieldProps={{
              value: campaignData.campaignName,
              onChange: (e) => onChange('campaignName', e.target.value),
            }}
          />
        </div>
        <div className="campaign-form-card">
          <GetString text="Template Details" fontStyle="semibold" />
          {campaignData.productView === 'LIST' && (
            <>
              <GetString
                text="Upload relevant campaign image*"
                fontStyle="regular"
              />
              {renderUploadButton()}
              <GetString
                text="Accepted file formats: PNG and JPEG. Maximum file size: 5MB. Minimum image dimensions: 1280px * 720px"
                fontSize="12px"
                fontColor="#8C8C8C"
              />
            </>
          )}

          <GetString
            text="Select the values required for the message"
            fontSize="12px"
          />
          {campaignData?.messages?.map((item, index) => {
            const selectedItem = item;

            return (
              <>
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenter,
                  }}
                >
                  <GetString
                    text={`{{${index + 1}}}*`}
                    fontSize="14px"
                    style={{ ...globalStyles.mR8, minWidth: 32 }}
                  />
                  <Select
                    key={item?.msgId || index} // Unique key for Select
                    labelId={`Enter {{${index + 1}}}`}
                    value={
                      Object.values(CampaignMessage)?.includes(
                        item?.value as CampaignMessage
                      )
                        ? item?.value
                        : item?.id === CampaignMessage.CUSTOM_MESSAGE
                        ? CampaignMessage.CUSTOM_MESSAGE
                        : ''
                    }
                    placeholder={`Select`}
                    onChange={(e) => {
                      const updatedData = campaignData?.messages?.map((x) => {
                        // Match by msgId for updates
                        if (x?.msgId === item?.msgId) {
                          return {
                            ...x,
                            id: e.target.value,
                            value:
                              e.target.value === CampaignMessage.CUSTOM_MESSAGE
                                ? ''
                                : e.target.value,
                          };
                        }
                        return x;
                      });
                      setData(updatedData ?? []);
                      onChange('messages', updatedData);
                    }}
                    displayEmpty
                    renderValue={(selected) =>
                      !_.isEmpty(item?.id) ? (
                        convertCamelCaseToRegularCase(selected) // Selected value
                      ) : (
                        <span style={{ color: '#8C8C8C' }}>Select</span>
                      )
                    }
                    input={
                      <OutlinedInput
                        notched={false}
                        sx={{ fontSize: 13, color: '#8C8C8C' }}
                        placeholder="Select"
                      />
                    }
                    onOpen={() => handleOpen(index)}
                    onClose={() => handleClose(index)}
                    className="text-input"
                    MenuProps={{
                      PaperProps: {
                        style: {
                          minWidth: '25%',
                          maxWidth: '25%',
                          fontSize: 13,
                          maxHeight: 378,
                        },
                      },
                    }}
                    IconComponent={(props) => (
                      <span
                        {...props}
                        style={{
                          cursor: 'pointer',
                          marginRight: 7,
                          ...(openStates[index] ? { marginTop: -8 } : {}),
                        }}
                      >
                        <img src={SHARED_SVGS.DownArrow} alt="dropdown-icon" />
                      </span>
                    )}
                    sx={{
                      minWidth: '90.2%',
                      maxWidth: '90.2%',
                      zIndex: 99999,
                      borderRadius: '6px',
                      fontSize: 14,
                      height: '42px',
                    }}
                  >
                    {Object.values(CampaignMessage)
                      ?.filter(
                        (x) =>
                          !campaignData?.messages
                            ?.filter(
                              (y) =>
                                (y?.value as CampaignMessage.CUSTOM_MESSAGE) !==
                                CampaignMessage.CUSTOM_MESSAGE
                            )
                            ?.map((z) => z?.value)
                            ?.includes(x)
                      )
                      ?.map((option) => (
                        <MenuItem key={option} value={option}>
                          {convertCamelCaseToRegularCase(option)}
                        </MenuItem>
                      ))}
                  </Select>
                </div>

                {item?.id === CampaignMessage.CUSTOM_MESSAGE && (
                  <Box
                    key={item?.msgId || index} // Ensure a unique key for React
                    sx={{
                      position: 'relative',
                      width: '90.2%',
                      maxWidth: '90.2%',
                      marginLeft: '40px',
                    }}
                    ref={textFieldWrapperRef}
                  >
                    <TextField
                      autoFocus
                      value={item?.value}
                      InputLabelProps={{
                        style: { fontSize: 14, lineHeight: '17px' },
                      }}
                      onChange={(e) => {
                        const updatedData = campaignData?.messages?.map((x) => {
                          // Match by msgId to ensure correct update
                          if (x?.msgId === item?.msgId) {
                            return {
                              ...x,
                              value: e.target.value,
                            };
                          }
                          return x;
                        });
                        setData(updatedData ?? []);
                        onChange('messages', updatedData);
                      }}
                      InputProps={{
                        sx: {
                          fontSize: 14,
                          color: '#1F1F1F',
                          height: '42px',
                        },
                      }}
                      placeholder={`Enter Text`}
                      variant="outlined"
                      fullWidth
                      className="text-input"
                      sx={CustomTextFieldProps}
                    />
                  </Box>
                )}
              </>
            );
          })}
        </div>

        <div className="campaign-form-card">
          <GetString text="Campaign Type" fontStyle="semibold" />
          <div
            className="campaign-form-radio-btn"
            style={
              campaignData.campaignType !== 'ORDER'
                ? { borderColor: '#D9D9D9', backgroundColor: '#ffffff' }
                : {}
            }
          >
            <Radio
              checked={campaignData.campaignType === 'ORDER'}
              size="small"
              value={'ORDER'}
              onChange={() => onChange('campaignType', 'ORDER')}
              style={{
                padding: '0px',
                color: `${
                  campaignData.campaignType !== 'ORDER' ? '#758195' : '#32A7E8'
                }`,
              }}
            />
            <div className="campaign-form-radio-text">
              <GetString text="Book Order" fontStyle="semibold" />
              <GetString
                text="Display products with prices for buyer to place Order"
                fontSize="14px"
              />
            </div>
          </div>

          {campaignData?.productView === 'LIST' && (
            <div
              className="campaign-form-radio-btn"
              style={
                campaignData.campaignType !== 'ENQUIRY'
                  ? { borderColor: '#D9D9D9', backgroundColor: '#ffffff' }
                  : {}
              }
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
              <div className="campaign-form-radio-text">
                <GetString text="Book Enquiries" fontStyle="semibold" />
                <GetString
                  text="Display products without prices for your buyers to enquire about prices"
                  fontSize="14px"
                />
              </div>
            </div>
          )}
        </div>

        {actionType === CampaignActionType.CAMPAIGN_EDIT && (
          <div className="campaign-preview-card">
            <div className="campaign-form-card-content">
              <GetString
                text="Schedule Campaign"
                fontSize="14px"
                fontStyle="semibold"
              />
              <Switch
                value={campaignData?.scheduleEnable}
                backgroundColor={{ off: '#BFC0C2', on: '#3498db' }}
                borderColor={{ off: '#BFC0C2', on: '#3498db' }}
                size={30}
                onChange={() => {
                  onChange('scheduleEnable', !campaignData?.scheduleEnable);
                }}
              />
            </div>
            {campaignData?.scheduleEnable && (
              <>
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.alignItemsCenter,
                    ...globalStyles.mT8,
                  }}
                >
                  <div style={{ ...globalStyles.mR16, width: '50%' }}>
                    <ZoDatePicker
                      label={'Start Date'}
                      disablePast
                      error={false}
                      onChange={(val) => {
                        onChange('startDate', val);
                      }}
                      value={campaignData?.startDate ?? ''}
                      placeholder="Select"
                      endAdornment={getImageIcon(
                        SHARED_SVGS.CalendarIcon,
                        '0px',
                        '15px'
                      )}
                      inputFieldProps={{ padding: '8px 10px' }}
                      dateFeildStyleProps={{ padding: '8px 10px' }}
                    />
                  </div>
                  <div>
                    <ZoTimePicker
                      label="Start Time"
                      placeholder="HH:MM AM/PM"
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

                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.alignItemsCenter,
                    ...globalStyles.mT8,
                  }}
                >
                  <div style={{ ...globalStyles.mR16, width: '50%' }}>
                    <ZoDatePicker
                      label={'End Date'}
                      disablePast
                      error={false}
                      onChange={(val) => {
                        onChange('endDate', val);
                      }}
                      value={campaignData?.endDate ?? ''}
                      placeholder="Select"
                      endAdornment={getImageIcon(
                        SHARED_SVGS.CalendarIcon,
                        '0px',
                        '15px'
                      )}
                      inputFieldProps={{ padding: '8px 10px' }}
                      dateFeildStyleProps={{ padding: '8px 10px' }}
                    />
                  </div>
                  <div>
                    <ZoTimePicker
                      label="End Time"
                      placeholder="HH:MM AM/PM"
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
              </>
            )}
          </div>
        )}

        <div className="campaign-form-card">
          <div className="campaign-form-card-content">
            <GetString
              text="Enable Click to WhatsApp Ads(CTWA)"
              fontSize="14px"
              fontStyle="semibold"
            />
            <Switch
              value={campaignData?.whatsAddEnabled}
              backgroundColor={{ off: '#BFC0C2', on: '#3498db' }}
              borderColor={{ off: '#BFC0C2', on: '#3498db' }}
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
              <InputText
                name={'Ad ID*'}
                onBlur={() => {}}
                title="Ad ID*"
                placeholder="Enter"
                inputFieldProps={{
                  value: campaignData.AddId,
                  onChange: (e) => onChange('AddId', e.target.value),
                }}
                containerStyles={{
                  ...globalStyles.mT10,
                  ...globalStyles.mR16,
                  width: '48%',
                }}
              />
              <InputText
                name={'Post ID*'}
                onBlur={() => {}}
                title="Post ID*"
                placeholder="Enter"
                inputFieldProps={{
                  value: campaignData.postId,
                  onChange: (e) => onChange('postId', e.target.value),
                }}
                containerStyles={{ ...globalStyles.mT10, width: '48%' }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
