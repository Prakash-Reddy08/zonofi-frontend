import React, { useContext, useRef, useState } from 'react';
import { ImageUpload } from './image-upload';
import { GetString, ZoInputTextArea } from '@zonofi/zo-components';
import {
  InputText,
  SHARED_SVGS,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import {
  ListItemText,
  MenuItem,
  OutlinedInput,
  Radio,
  Select,
  TextField,
  Popover,
  Box,
} from '@mui/material';
import { useUploadImage } from '../hooks/useUploadImg';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import { fileData } from '../hooks/useCreateCampaign';
import _ from 'lodash';
import './image-upload-modal-content.scss';
import Switch from 'react-js-switch';
import { Option } from 'lucide-react';
import { CampaignMessage } from '@zonofi/seller-rtk-store';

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
}) => {
  const { theme } = useContext(ThemeContext);

  const [anchorEl, setAnchorEl] = useState(null);
  const inputRef = useRef(null);

  const handleArrowClick = (event: any) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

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
          {campaignData.productView === 'LIST' && (
            <>
              <GetString text="Campaign Image*" fontStyle="semibold" />
              <GetString
                text="Accepted file formats: PNG and JPEG. Maximum file size: 5MB. Minimum image dimensions: 1280px * 720px"
                fontSize="12px"
                fontColor="#8C8C8C"
              />
              {renderUploadButton()}

              <GetString
                text="Select the values required for the message:"
                fontStyle="semibold"
              />
            </>
          )}
          {campaignData?.messages?.map((item, index) =>
            item?.id === CampaignMessage.CUSTOM_MESSAGE ? (
              <Box
                sx={{ position: 'relative', width: '100%', maxWidth: '100%' }}
                key={item?.msgId || index}
              >
                <TextField
                  value={
                    item?.value === 'custom_message'
                      ? `Enter {{${index + 1}}}`
                      : item?.value
                  }
                  onChange={(e) => {
                    const newData = campaignData?.messages?.map((x) => {
                      if (x?.msgId === item?.msgId) {
                        return {
                          ...x,
                          value: e.target.value,
                        };
                      } else {
                        return x;
                      }
                    });
                    setData(newData ?? []);
                    onChange('messages', newData);
                  }}
                  InputProps={{
                    endAdornment: (
                      <span
                        style={{
                          pointerEvents: 'auto',
                          marginLeft: '8px',
                          cursor: 'pointer',
                        }}
                        onClick={handleArrowClick}
                      >
                        {' '}
                        <img src={SHARED_SVGS.DownArrow} />
                      </span>
                    ),
                    sx: { fontSize: 14, color: '#1F1F1F' },
                  }}
                  placeholder={`Enter {{${index + 1}}}`}
                  variant="outlined"
                  fullWidth
                  sx={{
                    minWidth: '100%',
                    maxWidth: '100%',
                    zIndex: 99999,
                    fontSize: 14,
                    borderRadius: '6px',
                  }}
                />
                <Popover
                  open={open}
                  anchorEl={anchorEl}
                  onClose={handleClose}
                  anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'left',
                  }}
                  transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                  }}
                  PaperProps={{
                    style: {
                      minWidth: '27.7%',
                      maxWidth: '27.7%',
                      fontSize: 13,
                      height: 'auto',
                      minHeight: 'auto',
                      zIndex: 9988993993445,
                      marginLeft: 30,
                      marginTop: 16,
                      width: '27.7%',
                      maxHeight: '378px',
                      overflowY: 'auto',
                    },
                  }}
                >
                  {Object.values(CampaignMessage)?.map((option) => {
  
                    return (
                      <MenuItem
                        key={option}
                        value={option}
                        onClick={() => {
                          const updatedData = campaignData?.messages?.map((x, idx) => {
                            if (idx === index) {
                              return {
                                ...x,
                                id: option,
                                value: option,
                              };
                            }
                            return x;
                          });
                        
                          console.log('Updated Data:', updatedData, item?.msgId, index);
                          setData(updatedData ?? []);
                          onChange('messages', updatedData);
                          handleClose();
                        }}
                      >
                        <ListItemText
                          disableTypography
                          primary={option}
                          sx={{ fontSize: 13 }}
                        />
                      </MenuItem>
                    );
                  })}
                </Popover>
              </Box>
            ) : (
              <Select
                labelId={`Enter {{${index + 1}}}`}
                name={`Enter {{${index + 1}}}`}
                id={''}
                key={''}
                required={false}
                value={
                  item?.value === 'custom_message'
                    ? `Enter {{${index + 1}}}`
                    : item?.value
                }
                onOpen={() => {}}
                onFocus={() => {
                  // setDropDownFocus({
                  //   id: x?.id,
                  //   focus: true,
                  // })
                }}
                onChange={(e) => {
                  const updatedData = campaignData?.messages?.map((x, idx) => {
                    if (idx === index) {
                      return {
                        ...x,
                        id: e.target.value,
                        value: e.target.value,
                      };
                    }
                    return x;
                  });
                
                  console.log('Updated Data:', updatedData, item?.msgId, index);
                  setData(updatedData ?? []);
                  onChange('messages', updatedData);
                }}
                input={
                  <OutlinedInput
                    label={
                      item?.value && _.isEmpty(item?.value)
                        ? `Enter {{${index + 1}}}`
                        : ''
                    }
                    sx={{ fontSize: 13, color: '#8C8C8C' }}
                    placeholder={`Enter {{${index + 1}}}`}
                  />
                }
                MenuProps={{
                  PaperProps: {
                    style: {
                      minWidth: '27.7%',
                      maxWidth: '27.7%',
                      fontSize: 13,
                      height: 'auto',
                      minHeight: 'auto',
                      maxHeight: 378,
                      zIndex: 9988993993445,
                      marginBottom: 20,
                    },
                  },
                }}
                IconComponent={(props) => (
                  <span {...props} style={{ pointerEvents: 'none' }}>
                    <img src={SHARED_SVGS.DownArrow} />
                  </span>
                )}
                style={{
                  minWidth: '100%',
                  maxWidth: '100%',
                  zIndex: 99999,
                  borderRadius: '6px',
                  fontSize: 14,
                  // maxLength: 40,
                }}
              >
                {Object.values(CampaignMessage) &&
                  Object.values(CampaignMessage)?.map((option) => (
                    <MenuItem key={option} value={option}>
                      <ListItemText
                        disableTypography
                        primary={option}
                        sx={{ fontSize: 13, margin: 0 }}
                      />
                    </MenuItem>
                  ))}
              </Select>
            )
          )}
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
        </div>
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
