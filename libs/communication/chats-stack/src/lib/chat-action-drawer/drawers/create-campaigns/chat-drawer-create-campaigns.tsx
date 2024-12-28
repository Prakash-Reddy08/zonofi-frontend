import React from 'react';
import {
  SHARED_SVGS,
  globalStyles,
  Strings,
  colors,
  Modal,
  InputText,
} from '@zonofi/shared';
import { ActiveCampaignView, CampaignMessage } from '@zonofi/seller-rtk-store';
import { ChatDrawerForViewCampaign } from './chat-drawer-view-campaigns';
import { ProductDetails } from './product-details';
import { COMMS_SVGS } from '../../../assets';
import { ChatDetailsHeader } from './chat-details-header';
import { DrawerWrapper } from '../../drawer-wrapper';
import './create-campaigns.scss';
import _, { template } from 'lodash';
import {
  Box,
  FormControlLabel,
  Menu,
  Radio,
  RadioGroup,
  Select,
  TextField,
  MenuItem,
  OutlinedInput,
} from '@mui/material';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { Toast } from '@zonofi/seller-design-system';
import { Avatar } from '@zonofi/chats-web';
import { CampaignMobilePreview, processText } from './mobile-preview';
import { GetString, ZoDatePicker, ZoTimePicker } from '@zonofi/zo-components';
import { useChatActionCreateCampaign } from './hooks/chat-action-create-campaign';
import Switch from 'react-js-switch';
import { Templates } from '@zonofi/commerce-campaign-stack';
import { convertCamelCaseToRegularCase } from '@zonofi/common';

interface ChatDrawerForCreateCampaign {}

export interface SelectedProduct {
  id: number;
  moq: number;
}

export const ChatDrawerForCreateCampaign: React.FC<
  ChatDrawerForCreateCampaign
> = () => {
  const {
    theme,
    actionDrawer,
    isUserPermittedToEditCampaign,
    isUserPermittedToPublishCampaign,
    handleMouseDown,
    fetchCreateCampaign,
    sendCampaigns,
    fetchCampaignDetails,
    openFileSelector,
    isSaveDisabled,
    setSendNow,
    campaignEdit,
    setCampaignEdit,
    openUploadModal,
    error,
    onCloseActionDrawer,
    handlePaste,
    setCustomerLockedMsg,
    onGoBack,
    fileData,
    campaignName,
    campaignDescription,
    selectedProductIds,
    setSelectedProductIds,
    activeScreen,
    setActiveScreen,
    selectedCampaignId,
    campaignByIdResponse,
    goBack,
    resetValues,
    selectedProductView,
    setSelectedProductView,
    setCampaignName,
    setCampaignDescription,
    selectedCampaignType,
    setSelectedCampaignType,
    imageRef,
    base64Uri,
    handleMouseMove,
    handleMouseUp,
    handleWheel,
    imgRef,
    setFileUploaded,
    fileUploaded,
    translateY,
    translateX,
    scale,
    cropperRef,
    cropperWidth,
    cropperHeight,
    cancelUpload,
    setOpenUploadModal,
    clearData,
    currentChannel,
    setSelectedIds,
    isContinueEnable,
    fileSize,
    uploadedFileDetails,
    setToastMsg,
    toastMsg,
    whatsAddEnabled,
    setWhatsAddEnabled,
    addId,
    setAddId,
    postId,
    setPostId,
    setSelectedTemplate,
    selectedTemplate,
    setData,
    handleMenuItemClick,
    handleDropdownClick,
    handleDropdownClose,
    anchorEls,
    handleOpen,
    handleClose,
    openStates,
    setTimings,
    timings,
    workspace,
    dateError,
  } = useChatActionCreateCampaign();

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

  const renderUploadModal = () => {
    return (
      <div className="uploaded-container">
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexColumn,
            width: '100%',
          }}
        >
          <div
            style={{
              ...theme.fontConfig.semiBold,
              color: 'rgb(71, 85, 105)',
              ...globalStyles.font18,
              alignSelf: 'center',
              zIndex: 10,
              cursor: 'default',
            }}
          >
            Drag the image to adjust
          </div>
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
              alignSelf: 'flex-end',
              marginTop: -20,
              cursor: 'pointer',
            }}
            onClick={() => openFileSelector()}
          >
            <img src={SHARED_SVGS.ReturnIcon} alt="" />
            <div
              className="comms-font-size-regular"
              style={{
                ...theme.fontConfig.semiBold,
                color: colors.vividSkyBlue.color,
                ...globalStyles.mL2,
              }}
            >
              Retake
            </div>
          </div>
        </div>

        <div
          ref={imageRef}
          style={{
            position: 'relative',
            marginTop: 30,
            overflow: 'hidden',
            height: '40vh',
            borderRadius: 12,
          }}
        >
          <TransformWrapper
            initialScale={1}
            minScale={0.5}
            maxScale={3}
            limitToBounds={false}
            doubleClick={{ disabled: true }}
          >
            {({ zoomIn, zoomOut, resetTransform, ...rest }) => (
              <>
                <TransformComponent>
                  <img
                    src={base64Uri}
                    alt="Draggable Zoomable"
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                    onMouseDown={handleMouseDown}
                    onWheel={handleWheel}
                    ref={imgRef}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      cursor: 'grab',
                      transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
                    }}
                    draggable={true}
                  />
                </TransformComponent>
                <div
                  data-testid="cropper"
                  className="cropper"
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                  onMouseDown={handleMouseDown}
                  onWheel={handleWheel}
                  ref={cropperRef}
                  style={{ height: cropperHeight, width: cropperWidth }}
                />
                <div className="campaign-zoom-container">
                  <div
                    className="campaign-zoom-button"
                    onClick={() => zoomOut()}
                  >
                    <img src={SHARED_SVGS.MinusIcon} alt="" />
                  </div>

                  <div
                    className="campaign-zoom-button"
                    onClick={() => zoomIn()}
                  >
                    <img src={SHARED_SVGS.IconPlus} alt="" />
                  </div>
                </div>
              </>
            )}
          </TransformWrapper>
        </div>
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenterJcCenter,
            ...globalStyles.mT20,
          }}
        >
          <div
            style={{
              width: '48%',
              border: `1px dashed ${theme.secondary}`,
              ...globalStyles.pT12,
              ...globalStyles.pB12,
              ...globalStyles.borderRd6,
              ...globalStyles.mR10,
              cursor: 'pointer',
            }}
            onClick={() => {
              cancelUpload();
              setOpenUploadModal(false);
            }}
          >
            <div
              style={{
                ...theme.fontConfig.bold,
                fontSize: 16,
                color: theme.secondary,
              }}
            >
              Cancel
            </div>
          </div>
          <div
            style={{
              width: '48%',
              ...globalStyles.pT12,
              ...globalStyles.pB12,
              ...globalStyles.borderRd6,
              cursor: 'pointer',
              background: `linear-gradient(90deg, ${Object.values(
                theme.gradientButton
              )})`,
            }}
            onClick={() => {
              setFileUploaded(true);
              setOpenUploadModal(false);
            }}
          >
            <div
              style={{
                ...theme.fontConfig.bold,
                fontSize: 16,
                color: theme.primary,
              }}
            >
              Save
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderScheduler = () => (
    <>
      <GetString
        text="Schedule Campaign"
        fontStyle="semibold"
        style={globalStyles.mT20}
      />
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.alignItemsCenter,
          ...globalStyles.mT16,
        }}
      >
        <div style={{ ...globalStyles.mR16 }}>
          <ZoDatePicker
            label={'Start Date'}
            disablePast
            error={false}
            onChange={(val) => {
              setTimings({ ...timings, startDate: val });
            }}
            value={timings.startDate ?? ''}
            placeholder="Select"
            endAdornment={getImageIcon(SHARED_SVGS.CalendarIcon, '0px', '15px')}
            inputFieldProps={{ padding: '8px 10px' }}
            dateFeildStyleProps={{ padding: '8px 10px' }}
          />
        </div>
        <div>
          <ZoTimePicker
            label="Start Time"
            placeholder="HH:MM AM/PM"
            value={timings.startTime ?? ''}
            onChange={(newValue) => {
              setTimings({ ...timings, startTime: newValue });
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
          ...globalStyles.mT14,
        }}
      >
        <div style={{ ...globalStyles.mR16 }}>
          <ZoDatePicker
            label={'End Date'}
            disablePast
            error={false}
            onChange={(val) => {
              setTimings({ ...timings, endDate: val });
            }}
            value={timings.endDate ?? ''}
            placeholder="Select"
            endAdornment={getImageIcon(SHARED_SVGS.CalendarIcon, '0px', '15px')}
            inputFieldProps={{ padding: '8px 10px' }}
            dateFeildStyleProps={{ padding: '8px 10px' }}
          />
        </div>
        <div>
          <ZoTimePicker
            label="End Time"
            placeholder="HH:MM AM/PM"
            value={timings.endTime ?? ''}
            onChange={(newValue) => {
              setTimings({ ...timings, endTime: newValue });
            }}
            endAdornment={getImageIcon(SHARED_SVGS.TimeIcon, '0px')}
            error={false}
            inputFieldProps={{ padding: '8px 10px' }}
          />
        </div>
      </div>
    </>
  );

  const renderCreateCampaignView = () => (
    <main className="chat-drawer-main create-campaign-container">
      {_.isUndefined(selectedCampaignId) ? (
        <ChatDetailsHeader onClose={onCloseActionDrawer} onGoBack={onGoBack} />
      ) : activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW ? (
        <ChatDetailsHeader
          onClose={onCloseActionDrawer}
          title={'Edit Products'}
          subTitle={campaignByIdResponse?.data?.data?.campaignName ?? ''}
          onGoBack={() => {
            goBack();
          }}
        />
      ) : campaignEdit ? (
        <ChatDetailsHeader
          onClose={onCloseActionDrawer}
          title={'Edit Template'}
          subTitle={campaignByIdResponse?.data?.data?.campaignName ?? ''}
          onGoBack={() => {
            resetValues();
            setCampaignEdit(false);
          }}
        />
      ) : (
        <ChatDetailsHeader
          onClose={onCloseActionDrawer}
          onGoBack={() => {
            setActiveScreen(ActiveCampaignView.Campaign_List_View);
          }}
        />
      )}

      <div
        className="create-campaign-container"
        style={{
          ...(activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW
            ? { backgroundColor: '#fff' }
            : {}),
        }}
      >
        {activeScreen === ActiveCampaignView.CREATE_CAMPAIGN_VIEW ||
        activeScreen === ActiveCampaignView.PREVIEW_VIEW ? (
          <div className="content-section">
            {/* <div
              className="comms-font-size-regular"
              style={{ ...theme.fontConfig.semiBold, lineHeight: '17px' }}
            >
              Campaign Details
            </div> */}
            <div className="content-container">
              <div className="content-left-container">
                {selectedProductView === 'LIST' &&
                  activeScreen !== ActiveCampaignView.PREVIEW_VIEW && (
                    <>
                      <div
                        style={{
                          ...(campaignEdit
                            ? theme.fontConfig.semiBold
                            : theme.fontConfig.regular),
                          ...(campaignEdit
                            ? globalStyles.font14
                            : globalStyles.font12),
                          ...(!campaignEdit ? { color: '#8C8C8C' } : {}),
                          lineHeight: '17px',
                        }}
                      >
                        Campaign Image
                      </div>
                      <div
                        style={{
                          ...theme.fontConfig.regular,
                          ...(campaignEdit ? { color: '#8C8C8C' } : {}),
                          ...globalStyles.font12,
                          ...globalStyles.mT2_5,
                        }}
                      >
                        {Strings.CAMPAIGN_FILE_FORMAT_TEXT}
                      </div>
                      {renderUploadButton()}
                    </>
                  )}
                {activeScreen === ActiveCampaignView.PREVIEW_VIEW &&
                  renderScheduler()}
                {campaignEdit ? (
                  <div style={globalStyles.mT20}>
                    <TextField
                      variant="outlined"
                      inputProps={{
                        style: { fontSize: 14 },
                        maxLength: 200,
                      }}
                      InputLabelProps={{
                        style: { fontSize: 14, lineHeight: '17px' },
                      }}
                      label={'Campaign Name'}
                      name={'Campaign Name*'}
                      id={'name'}
                      key={'name'}
                      placeholder={'Enter campaign title'}
                      required={true}
                      onChange={(e) => setCampaignName(e?.target?.value)}
                      value={campaignName}
                      disabled={false}
                      className="text-input"
                      style={{
                        fontFamily: theme.fontConfig.regular.fontFamily,
                        height: 44,
                        width: '100%',
                      }}
                      sx={CustomTextFieldProps}
                      InputProps={{
                        sx: {
                          borderRadius: '6px',
                          height: '42px',
                          ...theme.fontConfig.regular,
                          fontSize: 14,
                        },
                        className: 'comms-font-size-regular',
                        startAdornment: null,
                        endAdornment: null,
                      }}
                      error={false}
                      helperText={null}
                    />
                  </div>
                ) : (
                  <>
                    <GetString
                      text={'Campaign Name'}
                      fontStyle="regular"
                      fontSize="12px"
                      fontColor={'#8C8C8C'}
                      style={{ ...globalStyles.mT20 }}
                    />
                    <GetString
                      text={
                        campaignByIdResponse?.data?.data?.campaignName ??
                        'Campaign name appears here'
                      }
                      fontStyle="regular"
                      fontSize="12px"
                      style={{ ...globalStyles.mT2_5 }}
                    />
                  </>
                )}

                {campaignEdit ? (
                  <>
                    <GetString
                      text="Template Details"
                      fontStyle="semibold"
                      style={globalStyles.mT20}
                    />
                    <GetString
                      text="Select the values required for the message"
                      fontSize="12px"
                      fontColor="#8C8C8C"
                      style={{ ...globalStyles.mT2_5 }}
                    />
                    {selectedTemplate?.messages?.map((item, index) => {
                      const selectedItem = item;
                      return item?.id === CampaignMessage.CUSTOM_MESSAGE ? (
                        <Box
                          key={item?.msgId || index} // Ensure a unique key for React
                          sx={{
                            position: 'relative',
                            width: '100%',
                            maxWidth: '100%',
                            marginTop: '12px',
                          }}
                        >
                          <TextField
                            variant="outlined"
                            InputLabelProps={{
                              style: { fontSize: 14, lineHeight: '17px' },
                            }}
                            value={
                              item?.value === 'custom_message'
                                ? ``
                                : item?.value
                            }
                            onChange={(e) => {
                              const updatedData =
                                selectedTemplate?.messages?.map((x) => {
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
                            }}
                            className="text-input"
                            InputProps={{
                              endAdornment: (
                                <span
                                  style={{
                                    pointerEvents: 'auto',
                                    marginLeft: '8px',
                                    cursor: 'pointer',
                                  }}
                                  onClick={(event) =>
                                    handleDropdownClick(index, event)
                                  }
                                >
                                  <img src={SHARED_SVGS.DownArrow} />
                                </span>
                              ),
                              className: 'comms-font-size-regular',
                              sx: {
                                fontSize: 14,
                                color: '#1F1F1F',
                                height: '42px',
                                ...theme.fontConfig.regular,
                              },
                            }}
                            placeholder={`Enter {{${index + 1}}}`}
                            fullWidth
                            sx={CustomTextFieldProps}
                          />

                          <Menu
                            anchorEl={anchorEls[index]}
                            open={Boolean(anchorEls[index])}
                            onClose={() => handleDropdownClose(index)}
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
                                maxHeight: '378px',
                                overflowY: 'auto',
                                marginTop: 14,
                                marginLeft: 32,
                              },
                            }}
                          >
                            {Object.values(CampaignMessage)?.map(
                              (option, optionIndex) => (
                                <MenuItem
                                  key={optionIndex}
                                  onClick={() =>
                                    handleMenuItemClick(index, option, item)
                                  }
                                >
                                  {convertCamelCaseToRegularCase(option)}
                                </MenuItem>
                              )
                            )}
                          </Menu>
                        </Box>
                      ) : (
                        <Select
                          key={item?.msgId || index} // Unique key for Select
                          labelId={`Enter {{${index + 1}}}`}
                          value={
                            item?.value === 'custom_message' ? `` : item?.value
                          }
                          onChange={(e) => {
                            const updatedData = selectedTemplate?.messages?.map(
                              (x) => {
                                // Match by msgId for updates
                                if (x?.msgId === item?.msgId) {
                                  return {
                                    ...x,
                                    id: e.target.value,
                                    value:
                                      e.target.value ===
                                      CampaignMessage.CUSTOM_MESSAGE
                                        ? ''
                                        : e.target.value,
                                  };
                                }
                                return x;
                              }
                            );

                            setData(updatedData ?? []);
                          }}
                          className="text-input"
                          input={
                            <OutlinedInput
                              label={`Enter {{${index + 1}}}`}
                              sx={{ fontSize: 13, color: '#8C8C8C' }}
                              placeholder={`Enter {{${index + 1}}}`}
                            />
                          }
                          onOpen={() => handleOpen(index)}
                          onClose={() => handleClose(index)}
                          MenuProps={{
                            PaperProps: {
                              style: {
                                minWidth: '27.7%',
                                maxWidth: '27.7%',
                                fontSize: 13,
                                maxHeight: 378,
                              },
                            },
                            sx: {
                              fontSize: 14,
                              color: '#1F1F1F',
                              height: '42px',
                              ...theme.fontConfig.regular,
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
                              <img
                                src={SHARED_SVGS.DownArrow}
                                alt="dropdown-icon"
                              />
                            </span>
                          )}
                          sx={{
                            minWidth: '100%',
                            maxWidth: '100%',
                            zIndex: 99999,
                            borderRadius: '6px',
                            fontSize: 14,
                            height: '42px',
                            marginTop: '12px',
                          }}
                        >
                          {Object.values(CampaignMessage)?.map((option) => (
                            <MenuItem key={option} value={option}>
                              {convertCamelCaseToRegularCase(option)}
                            </MenuItem>
                          ))}
                        </Select>
                      );
                    })}
                  </>
                ) : (
                  <>
                    <GetString
                      text="Template Details"
                      fontStyle="regular"
                      fontSize="12px"
                      fontColor={'#8C8C8C'}
                      style={{ ...globalStyles.mT20 }}
                    />
                    <GetString
                      text={`🏠 ${workspace?.spaceName}`}
                      fontStyle="semibold"
                      style={{ ...globalStyles.mT4 }}
                    />
                    {processText(
                      {
                        messages: selectedTemplate?.messages,
                        templateDescription:
                          selectedTemplate?.templateDescription ?? '',
                      },
                      theme
                    )}
                  </>
                )}
                {campaignEdit ? (
                  <>
                    <div
                      style={{
                        ...theme.fontConfig.semiBold,
                        lineHeight: '16px',
                        ...globalStyles.mB6,
                        ...globalStyles.mT20,
                        ...globalStyles.font14,
                      }}
                    >
                      Campaign Type
                    </div>
                    <RadioGroup
                      row
                      name="campaign-type-radio"
                      value={selectedCampaignType}
                      defaultValue={selectedCampaignType}
                      onChange={(e) =>
                        setSelectedCampaignType(e?.target?.value)
                      }
                    >
                      <FormControlLabel
                        value="ORDER"
                        style={{ alignItems: 'flex-start' }}
                        control={
                          <Radio
                            style={{
                              zIndex: 20,
                              fontSize: 20,
                              color: '#32A7E8',
                            }}
                            checked={selectedCampaignType === 'ORDER'}
                          />
                        }
                        label={
                          <div
                            style={{ ...globalStyles.flexColumn, marginTop: 8 }}
                          >
                            <div
                              style={{
                                ...theme.fontConfig.semiBold,
                                ...globalStyles.font14,

                                lineHeight: '19px',
                              }}
                            >
                              Book Order
                            </div>
                            <div
                              style={{
                                ...theme.fontConfig.regular,
                                ...globalStyles.font12,
                                color: '#8C8C8C',
                              }}
                            >
                              Display products with prices for your buyers to
                              place orders
                            </div>
                          </div>
                        }
                      />
                      {selectedProductView === 'LIST' && (
                        <FormControlLabel
                          value="ENQUIRY"
                          style={{ alignItems: 'flex-start' }}
                          control={
                            <Radio
                              style={{
                                zIndex: 20,
                                fontSize: 20,
                                color: '#32A7E8',
                              }}
                              checked={selectedCampaignType === 'ENQUIRY'}
                            />
                          }
                          label={
                            <div
                              style={{
                                ...globalStyles.flexColumn,
                                marginTop: 8,
                              }}
                            >
                              <div
                                style={{
                                  ...theme.fontConfig.semiBold,
                                  ...globalStyles.font14,

                                  lineHeight: '19px',
                                }}
                              >
                                Book Enquires
                              </div>
                              <div
                                style={{
                                  ...theme.fontConfig.regular,
                                  ...globalStyles.font12,
                                  color: '#8C8C8C',
                                }}
                              >
                                Display products without prices for your buyers
                                to enquire about prices
                              </div>
                            </div>
                          }
                        />
                      )}
                    </RadioGroup>
                  </>
                ) : (
                  <>
                    <GetString
                      text={'Campaign Type'}
                      fontStyle="regular"
                      fontSize="12px"
                      fontColor={'#8C8C8C'}
                      style={{ marginTop: 16 }}
                    />
                    <GetString
                      text={
                        campaignByIdResponse?.data?.data?.type === 'ENQUIRY'
                          ? `Book Enquires (Display products without prices for your buyers to
                      enquire about prices)`
                          : `Book Order (Display products with prices for your buyers to
                      place orders)`
                      }
                      fontStyle="regular"
                      fontSize="12px"
                      style={{ lineHeight: '21px' }}
                    />
                  </>
                )}

                {!_.isUndefined(selectedCampaignId) &&
                  (campaignEdit ? (
                    renderScheduler()
                  ) : (
                    <>
                      <div
                        style={{
                          ...globalStyles.displayFlex,
                        }}
                      >
                        <div style={{ width: '50%' }}>
                          <GetString
                            text={'Start Date'}
                            fontColor="#afafaf"
                            fontSize="12px"
                            style={{ ...globalStyles.mT12 }}
                          />

                          <GetString
                            text={
                              !_.isEmpty(timings?.startDate)
                                ? `${timings?.startDate?.format(
                                    'YYYY-MM-DD'
                                  )} ${
                                    !_.isEmpty(timings?.startTime)
                                      ? timings?.startTime?.format('HH:mm:ss')
                                      : '00:00:00'
                                  }`
                                : '-'
                            }
                            fontSize="12px"
                            fontStyle="regular"
                            style={{ lineHeight: '21px' }}
                          />
                        </div>
                        <div>
                          <GetString
                            text={'End Date'}
                            fontColor="#afafaf"
                            fontSize="12px"
                            style={{ ...globalStyles.mT12 }}
                          />

                          <GetString
                            text={
                              !_.isEmpty(timings?.endDate)
                                ? `${timings?.endDate?.format('YYYY-MM-DD')} ${
                                    !_.isEmpty(timings?.endDate)
                                      ? timings?.endDate?.format('HH:mm:ss')
                                      : '00:00:00'
                                  }`
                                : '-'
                            }
                            fontSize="12px"
                            fontStyle="regular"
                            style={{ lineHeight: '21px' }}
                          />
                        </div>
                      </div>
                    </>
                  ))}

                {campaignEdit ? (
                  <div style={{ ...globalStyles.mT20 }}>
                    <div className="campaign-form-card-content">
                      <GetString
                        text="Enable Click to WhatsApp Ads(CTWA)"
                        fontSize="14px"
                        fontStyle="semibold"
                      />
                      <Switch
                        value={whatsAddEnabled}
                        backgroundColor={{ off: '#BFC0C2', on: '#3498db' }}
                        borderColor={{ off: '#BFC0C2', on: '#3498db' }}
                        size={30}
                        onChange={() => {
                          setWhatsAddEnabled(!whatsAddEnabled);
                        }}
                      />
                    </div>
                    <GetString
                      text="Integrate with your Facebook ads. Use this data to track and optimize ad performance seamlessly."
                      fontSize="12px"
                      style={globalStyles.mT6}
                      fontColor="#8C8C8C"
                    />

                    {whatsAddEnabled && (
                      <div className="campaign-form-search-content">
                        <InputText
                          name={'Ad ID*'}
                          onBlur={() => {}}
                          title="Ad ID*"
                          placeholder="Enter"
                          inputFieldProps={{
                            value: addId,
                            onChange: (e) => setAddId(e.target.value),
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
                            value: postId,
                            onChange: (e) => setPostId(e.target.value),
                          }}
                          containerStyles={{
                            ...globalStyles.mT10,
                            width: '48%',
                          }}
                        />
                      </div>
                    )}
                  </div>
                ) : (
                  <div style={globalStyles.displayFlex}>
                    {addId && !_.isEmpty(addId) && (
                      <div style={{ width: '50%' }}>
                        <GetString
                          text={'Ad ID'}
                          fontColor="#afafaf"
                          fontSize="12px"
                          style={{ ...globalStyles.mT12 }}
                        />

                        <GetString
                          text={addId ?? ''}
                          fontSize="12px"
                          fontStyle="regular"
                          style={{ lineHeight: '21px' }}
                        />
                      </div>
                    )}

                    {postId && !_.isEmpty(postId) && (
                      <div>
                        <GetString
                          text={'Post ID'}
                          fontColor="#afafaf"
                          fontSize="12px"
                          style={{ ...globalStyles.mT12 }}
                        />

                        <GetString
                          text={postId ?? ''}
                          fontSize="12px"
                          fontStyle="regular"
                          style={{ lineHeight: '21px' }}
                        />
                      </div>
                    )}
                  </div>
                )}

                {!campaignEdit &&
                  activeScreen === ActiveCampaignView.PREVIEW_VIEW && (
                    <>
                      <GetString
                        text={'Total Products'}
                        fontColor="#afafaf"
                        fontSize="12px"
                        style={{ ...globalStyles.mT12 }}
                      />

                      <GetString
                        text={selectedProductIds?.length?.toString() ?? ''}
                        fontSize="12px"
                        fontStyle="regular"
                        style={{ lineHeight: '21px' }}
                      />
                    </>
                  )}
              </div>
              <div className="content-right-container">
                <CampaignMobilePreview
                  fileData={fileData}
                  campaignName={
                    campaignEdit
                      ? campaignName
                      : campaignByIdResponse?.data?.data?.campaignName ??
                        'Campaign name appears here'
                  }
                  selectedTemplate={selectedTemplate}
                  selectedProductView={selectedProductView}
                  error={error}
                  fileUploaded={fileUploaded}
                  openUploadModal={openUploadModal}
                />
                {/* <ChatMobileLayout>
                  <TemplatePreviewBubble />
                </ChatMobileLayout> */}
              </div>
            </div>
          </div>
        ) : (
          <ProductDetails
            setSelectedIds={setSelectedProductIds}
            selectedIds={selectedProductIds}
          />
        )}
      </div>
      <div
        className="footer-container"
        style={{
          justifyContent: 'space-between',
        }}
      >
        {fileData?.uri?.startsWith('https') || selectedCampaignId ? (
          <>
            {!campaignEdit ? (
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenter,
                }}
              >
                <div
                  className="footer-left-content"
                  style={theme.fontConfig.semiBold}
                >
                  {activeScreen === ActiveCampaignView.CREATE_CAMPAIGN_VIEW &&
                  selectedCampaignId
                    ? `${selectedProductIds?.length} Products Selected`
                    : activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW
                    ? `${selectedProductIds?.length} Products Selected`
                    : activeScreen === ActiveCampaignView.CREATE_CAMPAIGN_VIEW
                    ? 'Select Products'
                    : ''}
                </div>
              </div>
            ) : activeScreen === ActiveCampaignView.CREATE_CAMPAIGN_VIEW ? (
              <div>
                {!_.isEmpty(dateError) && (
                  <GetString
                    text={`${dateError}*`}
                    fontColor="#d2340a"
                    style={{ fontStyle: 'italic', ...globalStyles.mL14 }}
                    fontSize="12px"
                  />
                )}
              </div>
            ) : (
              <div />
            )}
            <div style={{ display: 'flex', alignItems: 'center' }}>
              {activeScreen !== ActiveCampaignView.PRODUCT_SELECT_VIEW &&
                (campaignEdit ? (
                  <>
                    <div
                      className="edit-campaign-button"
                      style={theme.fontConfig.semiBold}
                      onClick={() => {
                        resetValues();
                        setCampaignEdit(false);
                      }}
                    >
                      Cancel
                    </div>
                    <div
                      className="save-campaign-button"
                      style={{
                        ...theme.fontConfig.semiBold,
                        cursor: isSaveDisabled ? 'default' : 'pointer',
                        backgroundColor: isSaveDisabled ? '#999' : '#32A7E8',
                      }}
                      onClick={() => {
                        if (!isSaveDisabled) {
                          setSendNow(false);
                          fetchCreateCampaign(false, 'update', 'details');
                          setCampaignEdit(false);
                        }
                      }}
                    >
                      Save
                    </div>
                  </>
                ) : (
                  isUserPermittedToEditCampaign && (
                    <div
                      className="edit-campaign-button"
                      style={theme.fontConfig.semiBold}
                      onClick={() => setCampaignEdit(true)}
                    >
                      Edit Template
                    </div>
                  )
                ))}

              {!campaignEdit &&
                (activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW ? (
                  <>
                    <div
                      className="edit-campaign-button"
                      style={theme.fontConfig.semiBold}
                      onClick={() => {
                        setSelectedProductIds(
                          campaignByIdResponse?.data?.data?.productVariants?.map(
                            (x) => x?.productVariants?.[0]?.id
                          ) ?? []
                        );
                        setActiveScreen(
                          ActiveCampaignView.CREATE_CAMPAIGN_VIEW
                        );
                      }}
                    >
                      Cancel
                    </div>
                    <div
                      className="save-campaign-button"
                      style={theme.fontConfig.semiBold}
                      onClick={() => {
                        setSendNow(false);
                        fetchCreateCampaign(false, 'update', 'product');
                      }}
                    >
                      Save
                    </div>
                  </>
                ) : (
                  isUserPermittedToEditCampaign && (
                    <div
                      className="edit-campaign-button"
                      style={theme.fontConfig.semiBold}
                      onClick={() =>
                        setActiveScreen(ActiveCampaignView.PRODUCT_SELECT_VIEW)
                      }
                    >
                      Edit Products
                    </div>
                  )
                ))}

              {activeScreen !== ActiveCampaignView.PRODUCT_SELECT_VIEW &&
                !campaignEdit &&
                isUserPermittedToPublishCampaign && (
                  <div
                    className="save-campaign-button"
                    onClick={() => {
                      setSendNow(true);
                      fetchCreateCampaign(true, 'update', '');
                      sendCampaigns();
                    }}
                    style={{
                      ...theme.fontConfig.semiBold,
                      backgroundColor: isContinueEnable ? '#32A7E8' : '#999',
                      cursor: isContinueEnable ? 'pointer' : 'default',
                      ...globalStyles.mR10,
                    }}
                  >
                    Send
                  </div>
                )}
            </div>
          </>
        ) : (
          <>
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <div
                className="footer-left-content"
                style={theme.fontConfig.semiBold}
              >
                {activeScreen === ActiveCampaignView.CREATE_CAMPAIGN_VIEW ? (
                  `Select Products`
                ) : activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW ? (
                  `${selectedProductIds?.length} Products Selected`
                ) : activeScreen === ActiveCampaignView.PREVIEW_VIEW ? (
                  <div>
                    {!_.isEmpty(dateError) && (
                      <GetString
                        text={`${dateError}*`}
                        fontColor="#d2340a"
                        style={{ fontStyle: 'italic' }}
                        fontSize="12px"
                      />
                    )}
                  </div>
                ) : (
                  ''
                )}
              </div>
            </div>
            <div style={globalStyles.displayFlex}>
              <div
                className="save-campaign-button"
                style={{
                  ...theme.fontConfig.semiBold,
                  backgroundColor: isContinueEnable ? '#32A7E8' : '#999',
                  cursor: isContinueEnable ? 'pointer' : 'default',
                  width: 'auto',
                  ...(activeScreen === ActiveCampaignView.PREVIEW_VIEW
                    ? { paddingLeft: 8, paddingRight: 8 }
                    : {}),
                }}
                onClick={() => {
                  if (!currentChannel?.isLockedCustomer) {
                    if (isContinueEnable) {
                      if (
                        activeScreen === ActiveCampaignView.CREATE_CAMPAIGN_VIEW
                      ) {
                        setActiveScreen(ActiveCampaignView.PRODUCT_SELECT_VIEW);
                      } else if (
                        activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW
                      ) {
                        setCampaignEdit(false);
                        setActiveScreen(ActiveCampaignView.PREVIEW_VIEW);
                      } else if (
                        activeScreen == ActiveCampaignView.PREVIEW_VIEW
                      ) {
                        if (_.isEmpty(timings.startDate)) {
                          fetchCreateCampaign(true, 'create', '');
                        } else {
                          fetchCreateCampaign(false, 'create', '');
                        }
                      }
                    }
                  } else {
                    setCustomerLockedMsg();
                  }
                }}
              >
                {activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW
                  ? 'Preview'
                  : activeScreen === ActiveCampaignView.PREVIEW_VIEW
                  ? _.isEmpty(timings.startDate)
                    ? 'Publish Now'
                    : 'Schedule Now'
                  : ' Continue'}
              </div>
              {_.isEmpty(timings.startDate) &&
                activeScreen == ActiveCampaignView.PREVIEW_VIEW && (
                  <div
                    className="save-campaign-button"
                    style={{
                      ...theme.fontConfig.semiBold,
                      backgroundColor: isContinueEnable ? '#32A7E8' : '#999',
                      cursor: isContinueEnable ? 'pointer' : 'default',
                      width: 'auto',
                    }}
                    onClick={() => {
                      if (!currentChannel?.isLockedCustomer) {
                        if (isContinueEnable) {
                          fetchCreateCampaign(false, 'create', '');
                        }
                      } else {
                        setCustomerLockedMsg();
                      }
                    }}
                  >
                    Publish Later
                  </div>
                )}
            </div>
          </>
        )}
      </div>
    </main>
  );

  const renderEmptyView = () => {
    return (
      <main className="empty-container">
        <ChatDetailsHeader onClose={onCloseActionDrawer} />
        <div className="empty-campaigns-container">
          <div className="heading" style={theme.fontConfig.semiBold}>
            No campaign yet!
          </div>
          <div className="description" style={theme.fontConfig.regular}>
            No campaign has been created yet. Please create a campaign and send
            it to the customer.
          </div>
          <div
            className="create-button comms-font-size-regular"
            style={theme.fontConfig.semiBold}
            onClick={() => {
              setSelectedIds([]);
              setActiveScreen(ActiveCampaignView.TEMPLATE_VIEW);
            }}
          >
            {fileData?.uri?.startsWith('https') || selectedCampaignId
              ? 'Modify Campaign'
              : ' Create Campaign'}
          </div>
        </div>
      </main>
    );
  };
  const renderUploadButton = () => {
    return fileUploaded && !openUploadModal ? (
      <div className="uploaded-container">
        {!_.isEmpty(error) ? (
          <>
            <div
              style={{
                ...theme.fontConfig.semiBold,
                ...globalStyles.mB6,
              }}
              className="comms-font-size-regular"
            >
              {uploadedFileDetails?.name}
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
              src={fileData?.uri}
              alt=""
              style={{ width: '100%', height: '100%', borderRadius: 12 }}
            />
            {!fileData?.uri?.startsWith('https') ||
              (selectedCampaignId && campaignEdit && (
                <div className="close-icon">
                  <COMMS_SVGS.CloseCross
                    height={12}
                    color={colors.gray.primary}
                    onClick={cancelUpload}
                    style={{ cursor: 'pointer' }}
                  />
                </div>
              ))}
          </>
        )}
      </div>
    ) : // cancelUpload();

    campaignEdit ? (
      <div
        className="upload-container"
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
          }}
          className="comms-font-size-regular"
        >
          Upload image
        </div>
      </div>
    ) : (
      <div className="upload-container">
        <img
          src={SHARED_SVGS.Image}
          alt="Uploaded"
          style={{
            width: '100%',
            height: '100%',
            // borderRadius: 16,
          }}
        />
      </div>
    );
  };

  const renderTemplateView = () => (
    <main className="chat-drawer-main create-campaign-container">
      <ChatDetailsHeader
        onClose={onCloseActionDrawer}
        onGoBack={onGoBack}
        activeSreen={activeScreen}
      />
      <Templates
        setSelectedTemplate_={setSelectedTemplate}
        goBack={() => {
          setActiveScreen(ActiveCampaignView.CREATE_CAMPAIGN_VIEW);
        }}
      />
    </main>
  );

  const renderView = (selectedView: ActiveCampaignView) => {
    switch (selectedView) {
      case ActiveCampaignView.TEMPLATE_VIEW:
        return renderTemplateView();
      case ActiveCampaignView.CREATE_CAMPAIGN_VIEW:
      case ActiveCampaignView.PRODUCT_SELECT_VIEW:
      case ActiveCampaignView.PREVIEW_VIEW:
        return renderCreateCampaignView();
      case ActiveCampaignView.EMPTY_VIEW:
        return renderEmptyView();
      case ActiveCampaignView.Campaign_List_View:
        return (
          <ChatDrawerForViewCampaign
            onCloseActionDrawer={onCloseActionDrawer}
            setActiveScreen={setActiveScreen}
            fetchCampaignDetails={fetchCampaignDetails}
            clearData={(text) => clearData(text)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <DrawerWrapper
      open={actionDrawer.open}
      onClose={onCloseActionDrawer}
      width={'62%'}
    >
      {renderView(activeScreen)}
      <Modal
        open={openUploadModal}
        onClickClose={() => setOpenUploadModal(false)}
        modalContent={renderUploadModal()}
        customModalStyle={{
          width: '48%',
          height: '65%',
          borderRadius: 16,
          minWidth: 480,
          minHeight: 440,
          padding: 50,
          paddingRight: 70,
          paddingLeft: 70,
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      />
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
      />
    </DrawerWrapper>
  );
};
