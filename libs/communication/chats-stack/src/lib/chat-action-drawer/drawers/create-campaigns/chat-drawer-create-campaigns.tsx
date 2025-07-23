import React from 'react';
import {
  SHARED_SVGS,
  globalStyles,
  Strings,
  colors,
  Modal,
  InputText,
  TexWithTruncate,
  SHARED_PNGS,
  ToastNew,
} from '@zonofi/shared';
import {
  ActiveCampaignView,
  CampaignMessage,
  MultiToastType,
  CampaignActionType,
} from '@zonofi/seller-rtk-store';
import { ChatDrawerForViewCampaign } from './chat-drawer-view-campaigns';
import { ProductDetails } from './product-details';
import { COMMS_SVGS } from '../../../assets';
import { ChatDetailsHeader } from './chat-details-header';
import { DrawerWrapper } from '../../drawer-wrapper';
import './create-campaigns.scss';
import _, { template } from 'lodash';
import { Box, FormControlLabel, Radio, RadioGroup } from '@mui/material';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { Toast } from '@zonofi/seller-design-system';
import { Avatar } from '@zonofi/chats-web';
import { CampaignMobilePreview, processText } from './mobile-preview';
import {
  GetString,
  ZoDatePicker,
  ZoInputText,
  ZoInputTextArea,
  ZoSelect,
  ZoTimePicker,
} from '@zonofi/zo-components';
import { useChatActionCreateCampaign } from './hooks/chat-action-create-campaign';
import Switch from 'react-js-switch';
import { Templates, useTemplates } from '@zonofi/commerce-campaign-stack';
import {
  convertCamelCaseToRegularCase,
  getFileNameFromUrl,
} from '@zonofi/common';
import Icon from 'react-native-easy-icon';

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
    isSendEnable,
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
    textFieldWrapperRef,
    scheduleEnable,
    setScheduleEnable,
  } = useChatActionCreateCampaign();

  const {
    templateData,
    selectedTemplate_,
    setSelectedTemplate_,
    templates,
    isTemplatesLoading,
    languagePopup,
    setLanguagePopup,
    selectedLanguage,
    setSelectedLanguage,
    handleKeyEnter,
    isNoRecords,
  } = useTemplates(CampaignActionType.TEMPLATE_VIEW);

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
      <div className="campaign-form-card-content">
        <GetString
          text="Schedule Campaign"
          fontSize="14px"
          fontStyle="semibold"
          style={{ ...globalStyles.mT4 }}
        />
        <Switch
          value={scheduleEnable}
          backgroundColor={{ off: '#BFC0C2', on: '#3498db' }}
          borderColor={{ off: '#BFC0C2', on: '#3498db' }}
          size={30}
          onChange={() => {
            setScheduleEnable(!scheduleEnable);
          }}
        />
      </div>

      {scheduleEnable && (
        <>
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
      )}
    </>
  );

  const renderDateError = () => (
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
  );

  const renderUploadText = () => {
    if (
      selectedTemplate?.headerDetails?.campaignHeaderFormat === 'IMAGE' ||
      selectedProductView === 'LIST'
    ) {
      return 'Upload relevant campaign image*';
    } else if (
      selectedTemplate?.headerDetails?.campaignHeaderFormat === 'VIDEO'
    ) {
      return 'Upload relevant campaign video*';
    } else if (
      selectedTemplate?.headerDetails?.campaignHeaderFormat === 'DOCUMENT'
    ) {
      return 'Upload relevant campaign document*';
    } else {
      return '';
    }
  };

  const renderUploadFormats = () => {
    if (
      selectedTemplate?.headerDetails?.campaignHeaderFormat === 'IMAGE' ||
      selectedProductView === 'LIST'
    ) {
      return 'Accepted image formats: PNG and JPEG. Maximum file size: 5MB. Minimum image dimensions: 1280px * 720px';
    } else if (
      selectedTemplate?.headerDetails?.campaignHeaderFormat === 'VIDEO'
    ) {
      return 'Accepted video formats: MP4. Maximum video size: 16MB. Minimum video dimensions: 1280px * 720px';
    } else if (
      selectedTemplate?.headerDetails?.campaignHeaderFormat === 'DOCUMENT'
    ) {
      return 'Accepted file formats: PDF, XLSX and CSV Maximum file size: 100MB.';
    } else {
      return '';
    }
  };

  const renderCreateCampaignView = () => (
    <main className="chat-drawer-main create-campaign-container">
      {_.isUndefined(selectedCampaignId) ? (
        <ChatDetailsHeader
          onClose={onCloseActionDrawer}
          onGoBack={() => {
            onGoBack();
            cancelUpload();
          }}
        />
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
            <div className="content-container">
              <div className="content-left-container">
                {campaignEdit ? (
                  <div style={{ ...globalStyles.mT20 }}>
                    <ZoInputText
                      name="Campaign Name"
                      title="Campaign Name"
                      value={campaignName}
                      inputFieldProps={{
                        name: 'campaignName',
                        value: campaignName,
                        onChange: (e) => setCampaignName(e?.target?.value),
                        type: 'text',
                      }}
                      required={true}
                      onFocus={() => {}}
                      onBlur={() => {}}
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
                      text={campaignName ?? 'Campaign name appears here'}
                      fontStyle="regular"
                      fontSize="12px"
                      style={{ ...globalStyles.mT2_5 }}
                    />
                  </>
                )}

                {activeScreen === ActiveCampaignView.PREVIEW_VIEW &&
                  renderScheduler()}

                {campaignEdit ? (
                  <>
                    <GetString
                      text="Campaign Template"
                      fontStyle="semibold"
                      style={globalStyles.mT20}
                    />

                    {(selectedProductView === 'LIST' ||
                      selectedProductView === 'CUSTOM') &&
                    activeScreen !== ActiveCampaignView.PREVIEW_VIEW ? (
                      <>
                        <GetString
                          text={renderUploadText()}
                          fontStyle="regular"
                          style={{
                            ...globalStyles.font12,
                            lineHeight: '17px',
                            ...globalStyles.mT2,
                          }}
                        />
                        {renderUploadButton()}
                        <div
                          style={{
                            ...theme.fontConfig.regular,
                            ...(campaignEdit ? { color: '#8C8C8C' } : {}),
                            ...globalStyles.font12,
                            ...globalStyles.mT2_5,
                          }}
                        >
                          {renderUploadFormats()}
                        </div>
                      </>
                    ) : null}

                    {selectedTemplate?.messages &&
                      selectedTemplate?.messages?.length > 0 && (
                        <GetString
                          text="Select the values required for the message*"
                          fontSize="12px"
                          style={{ ...globalStyles.mT12 }}
                        />
                      )}

                    {selectedTemplate?.messages?.map((item, index) => {
                      const selectedItem = item;
                      if (textFieldWrapperRef.current && item?.isActive) {
                        const input =
                          textFieldWrapperRef.current.querySelector('input');
                        if (input) {
                          input.focus(); // Focus the input element directly
                        }
                      }
                      return (
                        // eslint-disable-next-line react/jsx-no-useless-fragment
                        <>
                          {item?.msgId?.includes('customTemplate') ? (
                            <>
                              <div
                                style={{
                                  ...globalStyles.displayFlex,
                                  ...globalStyles.flexRowAlCenter,
                                }}
                              >
                                <span
                                  className={`input_text__title ${
                                    item?.isActive
                                      ? 'input_label_text_focused'
                                      : ''
                                  }`}
                                  style={{ ...globalStyles.mR8, minWidth: 32 }}
                                >
                                  {`{{${index + 1}}}`}
                                  <span className="input_text__asterisk">
                                    *
                                  </span>
                                </span>
                                <div
                                  style={{
                                    minWidth: '90.2%',
                                    maxWidth: '90.2%',
                                    marginTop: 12,
                                  }}
                                >
                                  <ZoSelect
                                    value={
                                      Object.values(CampaignMessage)?.includes(
                                        item?.value as CampaignMessage
                                      )
                                        ? item?.value
                                        : item?.id ===
                                          CampaignMessage.CUSTOM_MESSAGE
                                        ? CampaignMessage.CUSTOM_MESSAGE
                                        : ''
                                    }
                                    options={Object.values(CampaignMessage)
                                      ?.filter(
                                        (x) =>
                                          !selectedTemplate?.messages
                                            ?.filter(
                                              (y) =>
                                                (y?.value as CampaignMessage.CUSTOM_MESSAGE) !==
                                                CampaignMessage.CUSTOM_MESSAGE
                                            )
                                            ?.map((z) => z?.value)
                                            ?.includes(x)
                                      )
                                      ?.map((option) => ({
                                        value: option,
                                        label: option,
                                      }))}
                                    placeholder="Select"
                                    onSelectValue={(value) => {
                                      const updatedData =
                                        selectedTemplate?.messages?.map((x) => {
                                          if (x?.msgId === item?.msgId) {
                                            return {
                                              ...x,
                                              id: value,
                                              value:
                                                value ===
                                                CampaignMessage.CUSTOM_MESSAGE
                                                  ? ''
                                                  : value,
                                              isActive: true,
                                            };
                                          }
                                          return x;
                                        });
                                      setData(updatedData ?? []);
                                    }}
                                    singleSelect={true}
                                    required={true}
                                    disabled={false}
                                    // focusInput={item?.isActive}
                                    onFocus={() => {
                                      const updatedData =
                                        selectedTemplate?.messages?.map((x) => {
                                          if (x?.msgId === item?.msgId) {
                                            return {
                                              ...x,
                                              isActive: true,
                                            };
                                          }
                                          return { ...x, isActive: false };
                                        });
                                      setData(updatedData ?? []);
                                    }}
                                    onBlur={() => {
                                      const updatedData =
                                        selectedTemplate?.messages?.map((x) => {
                                          return { ...x, isActive: false };
                                        });
                                      setData(updatedData ?? []);
                                    }}
                                  />
                                </div>
                              </div>

                              {item?.id === CampaignMessage.CUSTOM_MESSAGE && (
                                <Box
                                  key={item?.msgId || index}
                                  sx={{
                                    position: 'relative',
                                    width: '90.2%',
                                    maxWidth: '90.2%',
                                    marginLeft: '40px',
                                    marginTop: '12px',
                                  }}
                                >
                                  <ZoInputTextArea
                                    focusInput={item?.isActive}
                                    value={item?.value}
                                    placeholder={`Enter Text`}
                                    maxRows={4}
                                    onChange={(e) => {
                                      const updatedData =
                                        selectedTemplate?.messages?.map((x) => {
                                          // Match by msgId to ensure correct update
                                          if (x?.msgId === item?.msgId) {
                                            return {
                                              ...x,
                                              value: e.target.value?.replace(
                                                '\n',
                                                ''
                                              ),
                                              isActive: true,
                                            };
                                          }
                                          return { ...x, isActive: false };
                                        });
                                      setData(updatedData ?? []);
                                    }}
                                    inputFieldProps={{
                                      value: item?.value,
                                      maxLength: 250,
                                    }}
                                    inputTextAreaStyle={{
                                      height: 'auto',
                                      minHeight: '60px',
                                      overflow: 'scroll',
                                    }}
                                    required={true}
                                    onFocus={() => {
                                      const updatedData =
                                        selectedTemplate?.messages?.map((x) => {
                                          if (x?.msgId === item?.msgId) {
                                            return {
                                              ...x,
                                              isActive: true,
                                            };
                                          }
                                          return { ...x, isActive: false };
                                        });
                                      setData(updatedData ?? []);
                                    }}
                                    onBlur={() => {
                                      const updatedData =
                                        selectedTemplate?.messages?.map((x) => {
                                          return { ...x, isActive: false };
                                        });
                                      setData(updatedData ?? []);
                                    }}
                                  />
                                </Box>
                              )}
                            </>
                          ) : null}
                        </>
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
                    <div style={{ ...globalStyles.mB10 }}>
                      {renderPreview()}
                    </div>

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
                              Display products without prices for your buyers to
                              enquire about prices
                            </div>
                          </div>
                        }
                      />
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
                            value={campaignName}
                            inputFieldProps={{
                              name: 'Ad ID',
                              value: addId,
                              onChange: (e) => setAddId(e.target.value),
                              type: 'text',
                            }}
                            required={true}
                            onFocus={() => {}}
                            onBlur={() => {}}
                          />
                        </div>

                        <div
                          style={{
                            ...globalStyles.mT10,
                            width: '48%',
                          }}
                        >
                          <ZoInputText
                            name="Post ID"
                            title="Post ID"
                            value={campaignName}
                            inputFieldProps={{
                              name: 'Post ID',
                              value: postId,
                              onChange: (e) => setPostId(e.target.value),
                              type: 'text',
                            }}
                            required={true}
                            onFocus={() => {}}
                            onBlur={() => {}}
                          />
                        </div>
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
                  (activeScreen === ActiveCampaignView.PREVIEW_VIEW ||
                    activeScreen ===
                      ActiveCampaignView.CREATE_CAMPAIGN_VIEW) && (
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
                  uploadedFileDetails={uploadedFileDetails}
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
                    ? renderDateError()
                    : activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW
                    ? `${selectedProductIds?.length} Products Selected`
                    : activeScreen === ActiveCampaignView.CREATE_CAMPAIGN_VIEW
                    ? 'Select Products'
                    : ''}
                </div>
              </div>
            ) : activeScreen === ActiveCampaignView.CREATE_CAMPAIGN_VIEW ? (
              renderDateError()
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
                        cursor: isSendEnable ? 'pointer' : 'default',
                        backgroundColor: isSendEnable ? '#32A7E8' : '#999',
                      }}
                      onClick={() => {
                        if (isSendEnable) {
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
                    onClick={async () => {
                      if (isSendEnable) {
                        setSendNow(true);
                        fetchCreateCampaign(true, 'update', '');
                        await sendCampaigns();
                        setTimeout(() => {
                          onCloseActionDrawer();
                        }, 1000);
                      }
                    }}
                    style={{
                      ...theme.fontConfig.semiBold,
                      backgroundColor: isSendEnable ? '#32A7E8' : '#999',
                      cursor: isSendEnable ? 'pointer' : 'default',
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
                  ? 'Go to Preview'
                  : activeScreen === ActiveCampaignView.PREVIEW_VIEW
                  ? _.isEmpty(timings.startDate)
                    ? 'Publish Now'
                    : 'Save & Schedule'
                  : 'Continue to select Products'}

                {activeScreen !== ActiveCampaignView.PREVIEW_VIEW && (
                  <Icon
                    type={'font-awesome'}
                    name={'arrow-circle-right'}
                    color={'white'}
                    size={16}
                    style={{ marginLeft: 4, marginTop: 3 }}
                  />
                )}
              </div>

              {activeScreen === ActiveCampaignView.PRODUCT_SELECT_VIEW && (
                <div
                  className="save-campaign-button"
                  onClick={() => {
                    setCampaignEdit(false);
                    setActiveScreen(ActiveCampaignView.PREVIEW_VIEW);
                  }}
                  style={{
                    ...theme.fontConfig.semiBold,
                    width: 'auto',
                  }}
                >
                  Skip
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </main>
  );

  const renderPreview = () => {
    switch (
      selectedTemplate?.headerDetails?.campaignHeaderFormat ||
      selectedTemplate?.productView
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
                    getFileNameFromUrl(fileData?.uri ?? '')
                  }
                  truncateValue={36}
                  fontStyle="semibold"
                />
              </div>
            </div>
            {(!fileData?.uri?.startsWith('https') ||
              (selectedCampaignId && campaignEdit)) && (
              <div className="close-icon">
                <COMMS_SVGS.CloseCross
                  height={12}
                  color={colors.gray.primary}
                  onClick={cancelUpload}
                  style={{ cursor: 'pointer', zIndex: 999999999 }}
                />
              </div>
            )}
          </div>
        );
      case 'IMAGE':
      case 'LIST':
        return (
          <div className="uploaded-container">
            <img
              src={fileData?.uri ? fileData?.uri : fileData?.uri}
              alt=""
              style={{ width: '100%', height: '100%', borderRadius: 12 }}
            />
            {(!fileData?.uri?.startsWith('https') ||
              (selectedCampaignId && campaignEdit)) && (
              <div className="close-icon">
                <COMMS_SVGS.CloseCross
                  height={12}
                  color={colors.gray.primary}
                  onClick={cancelUpload}
                  style={{ cursor: 'pointer', zIndex: 999999999 }}
                />
              </div>
            )}
          </div>
        );
      case 'VIDEO':
        return (
          <div className="uploaded-container">
            <video
              controls
              src={fileData?.uri ? fileData?.uri : fileData?.uri}
              style={{ width: '100%', height: '100%', borderRadius: 12 }}
            >
              Your browser does not support the video tag.
            </video>
            {(!fileData?.uri?.startsWith('https') ||
              (selectedCampaignId && campaignEdit)) && (
              <div className="close-icon">
                <COMMS_SVGS.CloseCross
                  height={12}
                  color={colors.gray.primary}
                  onClick={cancelUpload}
                  style={{ cursor: 'pointer', zIndex: 999999999 }}
                />
              </div>
            )}
          </div>
        );

      default:
        return <div>No preview available for this document type.</div>;
    }
  };

  const renderUploadButton = () => {
    const message =
      selectedTemplate?.headerDetails?.campaignHeaderFormat === 'IMAGE' ||
      selectedTemplate?.productView === 'LIST'
        ? 'Click here to upload image'
        : selectedTemplate?.headerDetails?.campaignHeaderFormat === 'DOCUMENT'
        ? 'Click here to upload file'
        : 'Click here to upload video';
    const icon =
      selectedTemplate?.headerDetails?.campaignHeaderFormat === 'IMAGE' ||
      selectedTemplate?.productView === 'LIST' ? (
        <img src={SHARED_SVGS.PhotoIcon} />
      ) : selectedTemplate?.headerDetails?.campaignHeaderFormat ===
        'DOCUMENT' ? (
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
          <div className="uploaded-container">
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
          </div>
        ) : (
          <>{renderPreview()}</>
        )}
      </>
    ) : campaignEdit ? (
      <div
        className="upload-container"
        onClick={() => {
          openFileSelector();
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            marginBottom: '10px',
          }}
        >
          {icon}
          <GetString text={message} style={globalStyles.mT10} />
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
        templateData={templateData}
        selectedTemplate={selectedTemplate_}
        setSelectedTemplate={setSelectedTemplate_}
        templates={templates}
        isTemplatesLoading={isTemplatesLoading}
        languagePopup={languagePopup}
        setLanguagePopup={setLanguagePopup}
        selectedLanguage={selectedLanguage}
        setSelectedLanguage={setSelectedLanguage}
        handleKeyEnter={handleKeyEnter}
        isNoRecords={isNoRecords}
        fromThreads={true}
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
        return (
          <ChatDrawerForViewCampaign
            onCloseActionDrawer={onCloseActionDrawer}
            setActiveScreen={setActiveScreen}
            fetchCampaignDetails={fetchCampaignDetails}
            clearData={(text) => clearData(text)}
            setSelectedIds={setSelectedIds}
            fileData={fileData}
            selectedCampaignId={selectedCampaignId}
          />
        );
      case ActiveCampaignView.Campaign_List_View:
        return (
          <ChatDrawerForViewCampaign
            onCloseActionDrawer={onCloseActionDrawer}
            setActiveScreen={setActiveScreen}
            fetchCampaignDetails={fetchCampaignDetails}
            clearData={(text) => clearData(text)}
            setSelectedIds={setSelectedIds}
            fileData={fileData}
            selectedCampaignId={selectedCampaignId}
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
      {/* <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
      /> */}

      {toastMsg.toast && (
        <ToastNew
          open={toastMsg.toast}
          type={toastMsg.toastType as unknown as MultiToastType}
          onClose={() => {
            setToastMsg({ ...toastMsg, title: '', msg: '', toast: false });
          }}
          message={toastMsg.msg}
        />
      )}
    </DrawerWrapper>
  );
};
