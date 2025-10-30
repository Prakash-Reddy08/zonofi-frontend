import React, { useEffect } from 'react';
import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  DrawerWrapperNew,
  GetString,
  ZoButton,
  ZoInputText,
  ZoSelect,
} from '@zonofi/zo-components';
import './whatsapp-template-list-details.scss';
import {
  CustomSvg,
  SHARED_SVGS,
  TableSkeleton,
  ToastNew,
  globalStyles,
} from '@zonofi/shared';
import {
  WabaTemplateResponse,
  dispatch,
  getActionToastData,
  updateActionToastDataVisibility,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Button } from '@mui/material';
import _ from 'lodash';
import moment from 'moment';

interface WabaDetailsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  data: WabaTemplateResponse;
  apiResponseData: {
    fbmId: string;
    facebookPageId: string;
    catalogueName: string;
    catalogueID: string;
    productsSynced: string;
    lastSyncedDate: string;
    catalogueStatus: string;
    isCoexistence: boolean;
    wabaId: string;
    displayName: string;
  };
  editFBM: boolean;
  setEditFBM: React.Dispatch<React.SetStateAction<boolean>>;
  editCatalogue: boolean;
  setEditCatalogue: React.Dispatch<React.SetStateAction<boolean>>;
  setErrorMsg: React.Dispatch<
    React.SetStateAction<{
      FBMId: string;
      pageID: string;
      catalogueID: string;
    }>
  >;
  errorMsg: {
    FBMId: string;
    pageID: string;
    catalogueID: string;
  };
  onChange: (key: string, val: any) => void;
  isFbmLoading: boolean;
  onSaveFbm: () => void;
  isCatalogueSyncLoading: boolean;
  onSaveCatalogue: () => void;
  onSyncCatalogue: () => void;
  isDataLoading: boolean;
}

export const WabaDetailsDrawer: React.FC<WabaDetailsDrawerProps> = ({
  isOpen,
  onClose,
  data,
  apiResponseData,
  editFBM,
  setEditFBM,
  editCatalogue,
  setEditCatalogue,
  errorMsg,
  setErrorMsg,
  onChange,
  isFbmLoading,
  onSaveFbm,
  isCatalogueSyncLoading,
  onSaveCatalogue,
  onSyncCatalogue,
  isDataLoading,
}) => {
  const fbmIdRegex = /^\d{13,17}$/;
  const facebookPageIdRegex = /^\d{10,17}$/;

  const isNotCreatedFacebookAccount =
    _.isEmpty(apiResponseData.fbmId) ||
    _.isEmpty(apiResponseData.facebookPageId);

  const isNotCreatedCatalogue = _.isEmpty(apiResponseData.catalogueID);

  const resetFBAccountValues = () => {
    onChange('fbmId', apiResponseData.fbmId);
    onChange('facebookPageId', apiResponseData.facebookPageId);
  };

  const resetCatalogueValues = () => {
    onChange('catalogueName', apiResponseData.catalogueName);
    onChange('catalogueID', apiResponseData.catalogueID);
  };
  const actionToastData = useAppSelector(getActionToastData);

  const renderCatalogueRemainDetails = () => (
    <>
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenter,
        }}
      >
        <div className="waba-details-drawer-content-wrapper-item">
          <GetString
            text="Products Synced"
            fontSize="12px"
            fontColor="#8C8C8C"
          />
          <GetString
            text={apiResponseData?.productsSynced?.toString() ?? '-'}
            fontSize="14px"
          />
        </div>

        <div className="waba-details-drawer-content-wrapper-item">
          <GetString
            text="Last Synced Date"
            fontSize="12px"
            fontColor="#8C8C8C"
          />
          <GetString
            text={
              apiResponseData?.lastSyncedDate
                ? moment
                    .utc(apiResponseData?.lastSyncedDate)
                    .tz('Asia/Kolkata')
                    .format('DD MMM YYYY, hh:mm A')
                : '-'
            }
            fontSize="14px"
          />
        </div>
      </div>

      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenter,
        }}
      >
        <div className="waba-details-drawer-content-wrapper-item">
          <GetString
            text="Catalogue Status"
            fontSize="12px"
            fontColor="#8C8C8C"
          />
          <GetString
            style={{
              backgroundColor:
                apiResponseData?.catalogueStatus === 'synced'
                  ? '#CCEFE0'
                  : '#F7CFC5',
              padding: '4px 8px',
              fontSize: '12px',
              color: '#000',
              borderRadius: '4px',
            }}
            text={
              apiResponseData?.catalogueStatus === 'synced'
                ? 'Active Now'
                : 'Sync Failed'
            }
          />
        </div>

        <div className="waba-details-drawer-content-wrapper-item">
          <Button
            variant="outlined"
            style={{
              borderColor: isNotCreatedCatalogue ? '#D9D9D9' : '#32A7E8',
              height: '34px',
              borderRadius: '4px',
            }}
            disabled={isNotCreatedCatalogue}
            startIcon={
              <img
                src={
                  isNotCreatedCatalogue
                    ? SHARED_SVGS.RefreshIconGrey
                    : SHARED_SVGS.RefreshIconBlue
                }
                alt=""
              />
            }
            onClick={() => {
              if (!isNotCreatedCatalogue) {
                onSyncCatalogue();
              }
            }}
          >
            <GetString
              text="Re-Sync"
              fontColor={isNotCreatedCatalogue ? '#8C8C8C' : '#32A7E8'}
              fontSize="16px"
              fontStyle="semibold"
              style={{ textTransform: 'none' }}
            />
          </Button>
        </div>
      </div>
    </>
  );

  const renderVerified = () => {
    return (
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenter,
          gap: 8,
        }}
      >
        <GetString
          text="Verified"
          fontColor="#2ABB7F"
          fontSize="12px"
          fontStyle="semibold"
          style={{ width: 'max-content' }}
        />
        <img
          src={SHARED_SVGS.AcceptTick}
          alt=""
          style={{ width: 16, height: 16 }}
        />
      </div>
    );
  };

  const renderInvalid = () => {
    return (
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenter,
          gap: 8,
        }}
      >
        <GetString
          text="Invalid"
          fontColor="#DD360C"
          fontSize="12px"
          fontStyle="semibold"
          style={{ width: 'max-content' }}
        />
        <img
          src={SHARED_SVGS.ErrorIcon}
          alt=""
          style={{ width: 15, height: 13.8 }}
        />
      </div>
    );
  };

  const resetValues = () => {
    setEditCatalogue(false);
    setEditFBM(false);
    setErrorMsg({
      FBMId: '',
      catalogueID: '',
      pageID: '',
    });
  };
  return (
    <DrawerWrapperNew
      open={isOpen}
      onClose={() => {
        onClose();
        resetValues();
      }}
      width={'40%'}
    >
      <div className="add-waba-account-drawer">
        <div className="add-waba-account-drawer-header">
          <span className="add-waba-account-drawer-header-name font-16-bold-tertiary">
            WABA Details
          </span>
          <img
            src={Z_SVGS.DrawerClose}
            alt="close-drawer"
            width={16}
            height={16}
            onClick={() => {
              onClose();
              resetValues();
            }}
          />
        </div>

        <div className="waba-details-drawer-content">
          <div className="waba-details-drawer-content-header">
            <div className="waba-details-drawer-content-header-icon">
              <img
                src={SHARED_SVGS.ServiceIcon}
                alt=""
                style={{ height: 23.75, width: 23.75 }}
              />
            </div>
            <div>
              <GetString
                text="Service Provider"
                fontColor="#262626"
                fontStyle="semibold"
                fontSize="16px"
              />
              <GetString
                text="View WhatsApp provider, limits, and quality status."
                fontColor="#8C8C8C"
                fontSize="12px"
              />
            </div>
          </div>
          <div className="waba-details-drawer-content-line" />
          <div className="waba-details-drawer-content-wrapper">
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <div className="waba-details-drawer-content-wrapper-item">
                <GetString
                  text="Sevice Provider"
                  fontSize="12px"
                  fontColor="#8C8C8C"
                />

                <GetString text={data?.provider ?? '-'} fontSize="16px" />
              </div>

              <div className="waba-details-drawer-content-wrapper-item">
                <GetString
                  text="Project ID"
                  fontSize="12px"
                  fontColor="#8C8C8C"
                />

                <GetString text={data?.projectId ?? '-'} fontSize="14px" />
              </div>
            </div>

            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <div className="waba-details-drawer-content-wrapper-item">
                <GetString
                  text="WhatsApp Number"
                  fontSize="12px"
                  fontColor="#8C8C8C"
                />
                <GetString
                  text={
                    data?.whatsappPhoneNo
                      ? `+${data.whatsappPhoneNo.slice(
                          0,
                          2
                        )} ${data.whatsappPhoneNo.slice(2)}`
                      : '-'
                  }
                  fontSize="14px"
                />
              </div>

              <div className="waba-details-drawer-content-wrapper-item">
                <GetString
                  text="Message Limit"
                  fontSize="12px"
                  fontColor="#8C8C8C"
                />

                <GetString
                  text={
                    data?.refreshedMessageLimit ?? data?.messageLimit ?? '-'
                  }
                  fontSize="14px"
                />
              </div>
            </div>

            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <div className="waba-details-drawer-content-wrapper-item">
                <GetString
                  text="Quality Rating"
                  fontSize="12px"
                  fontColor="#8C8C8C"
                />

                <GetString
                  text={
                    data?.refreshedQualityRating ?? data?.qualityRating ?? '-'
                  }
                  fontSize="14px"
                />
              </div>

              <div className="waba-details-drawer-content-wrapper-item">
                <GetString text="Status" fontSize="12px" fontColor="#8C8C8C" />

                <GetString
                  style={{
                    backgroundColor: '#CCEFE0',
                    padding: '4px 8px',
                    fontSize: '12px',
                    color: '#135439',
                    borderRadius: '4px',
                  }}
                  text={
                    data?.status === 'WORKING' ? 'Active Now' : 'Unavailable'
                  }
                />
              </div>
            </div>

            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <div className="waba-details-drawer-content-wrapper-item">
                <GetString text="WABA ID" fontSize="12px" fontColor="#8C8C8C" />
                <GetString
                  text={apiResponseData?.wabaId ?? '-'}
                  fontSize="14px"
                />
              </div>

              <div className="waba-details-drawer-content-wrapper-item">
                <GetString
                  text="Display Name"
                  fontSize="12px"
                  fontColor="#8C8C8C"
                />
                <GetString
                  text={apiResponseData?.displayName ?? '-'}
                  fontSize="14px"
                />
              </div>
            </div>

            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <div className="waba-details-drawer-content-wrapper-item">
                <GetString
                  text="WABA Type"
                  fontSize="12px"
                  fontColor="#8C8C8C"
                />
                <GetString
                  text={
                    apiResponseData?.isCoexistence
                      ? 'Co-existence'
                      : 'Cloud API'
                  }
                  fontSize="14px"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="waba-details-drawer-content">
          <div className="waba-details-drawer-content-header">
            <div className="waba-details-drawer-content-header-icon">
              <img
                src={SHARED_SVGS.FacebookIconNew}
                alt=""
                style={{ height: 23.75, width: 23.75 }}
              />
            </div>
            <div>
              <GetString
                text="Facebook Account"
                fontColor="#262626"
                fontStyle="semibold"
                fontSize="16px"
              />
              <GetString
                text="View, modify your linked Facebook Business and Page details."
                fontColor="#8C8C8C"
                fontSize="12px"
              />
            </div>

            {!editFBM && !isNotCreatedFacebookAccount && (
              <div
                onClick={() => {
                  setEditFBM(true);
                }}
                style={{ marginLeft: 'auto' }}
              >
                <Button
                  variant="outlined"
                  style={{
                    borderColor: '#32A7E8',
                    height: '34px',
                    borderRadius: '4px',
                  }}
                  startIcon={
                    <CustomSvg
                      svg={SHARED_SVGS.EditIcon}
                      colors={{ fill: '#32A7E8' }}
                      height={20}
                      width={20}
                    />
                  }
                >
                  <GetString
                    text="Edit"
                    fontColor="#32A7E8"
                    fontSize="16px"
                    fontStyle="semibold"
                    style={{ textTransform: 'none' }}
                  />
                </Button>
              </div>
            )}
          </div>
          <div className="waba-details-drawer-content-line" />
          {isDataLoading ? (
            <TableSkeleton columnCount={2} rowCount={2} />
          ) : (
            <div className="waba-details-drawer-content-wrapper">
              {isNotCreatedFacebookAccount && !editFBM ? (
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexColAlCenterJcCenter,
                    margin: 'auto',
                  }}
                >
                  <GetString
                    text="No account connected."
                    fontSize="14px"
                    fontColor="#595959"
                    fontStyle="semibold"
                  />
                  <GetString
                    text="Connect your FB Business and Page."
                    fontSize="12px"
                    fontColor="#8C8C8C"
                  />
                  <Button
                    variant="outlined"
                    style={{
                      borderColor: '#32A7E8',
                      height: '34px',
                      borderRadius: '4px',
                      ...globalStyles.mT16,
                    }}
                    startIcon={<img src={SHARED_SVGS.ConnectBlueIcon} alt="" />}
                    onClick={() => {
                      setEditFBM(true);
                    }}
                  >
                    <GetString
                      text="Connect FBM"
                      fontColor="#32A7E8"
                      fontSize="16px"
                      fontStyle="semibold"
                      style={{ textTransform: 'none' }}
                    />
                  </Button>
                </div>
              ) : editFBM ? (
                <>
                  <ZoInputText
                    title="Facebook Business Manager ID"
                    placeholder="Enter Id"
                    disabled={false}
                    showIcon={!_.isEmpty(errorMsg?.FBMId)}
                    error={!_.isEmpty(errorMsg?.FBMId)}
                    helperText={errorMsg?.FBMId}
                    helperTextProps={{
                      style: {
                        color: 'red',
                      },
                    }}
                    inputFieldProps={{
                      name: 'Facebook Business Manager ID',
                      value: data?.fbmId,
                      onChange: (e: { target: { value: string } }) => {
                        const value = e.target.value.replace(/\D/g, '');
                        const fbmIdRegex = /^\d{13,17}$/; // accepts 13–17 digits
                        if (!fbmIdRegex.test(value)) {
                          setErrorMsg({
                            ...errorMsg,
                            FBMId:
                              'Invalid FBM ID. Please check and try again.',
                          });
                        } else {
                          setErrorMsg({
                            ...errorMsg,
                            FBMId: '',
                          });
                        }
                        onChange('fbmId', value);
                      },
                      maxLength: 17,
                    }}
                    required={true}
                    endAdornment={
                      !_.isEmpty(errorMsg?.FBMId) ? (
                        renderInvalid()
                      ) : fbmIdRegex.test(data?.fbmId ?? '') ? (
                        renderVerified()
                      ) : (
                        <div />
                      )
                    }
                    name="Facebook Business Manager ID"
                    onBlur={() => {}}
                  />

                  <ZoInputText
                    title="Page ID"
                    placeholder="Enter Id"
                    disabled={false}
                    showIcon={!_.isEmpty(errorMsg?.pageID)}
                    error={!_.isEmpty(errorMsg?.pageID)}
                    helperText={errorMsg?.pageID}
                    helperTextProps={{
                      style: {
                        color: 'red',
                      },
                    }}
                    inputFieldProps={{
                      name: 'Page ID',
                      value: data?.facebookPageId,
                      onChange: (e: { target: { value: string } }) => {
                        const value = e.target.value.replace(/\D/g, '');
                        const facebookPageIdRegex = /^\d{10,17}$/; // 10–17 digits
                        if (!facebookPageIdRegex.test(value)) {
                          setErrorMsg({
                            ...errorMsg,
                            pageID:
                              'Invalid Page ID. Please check and try again.',
                          });
                        } else {
                          setErrorMsg({
                            ...errorMsg,
                            pageID: '',
                          });
                        }
                        onChange('facebookPageId', value);
                      },
                      maxLength: 17,
                    }}
                    required={true}
                    endAdornment={
                      !_.isEmpty(errorMsg?.pageID) ? (
                        renderInvalid()
                      ) : facebookPageIdRegex.test(
                          data?.facebookPageId ?? ''
                        ) ? (
                        renderVerified()
                      ) : (
                        <div />
                      )
                    }
                    name="Page ID"
                    onBlur={() => {}}
                  />
                  <div
                    style={{
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexRowAlCenter,
                      gap: 8,
                    }}
                  >
                    <div style={{ width: '48%' }}>
                      <ZoButton
                        className="font-semiBold"
                        style={{
                          width: '100%',
                          color: '#32A7E8',
                          backgroundColor: '#fff',
                          border: '1px solid #32A7E8',
                        }}
                        label="Cancel"
                        variant="primaryDanger"
                        size="medium"
                        shape="squared"
                        startIcon={
                          <img src={SHARED_SVGS.CrossIconCircleBlue} alt="" />
                        }
                        onClick={() => {
                          resetFBAccountValues();
                          setEditFBM(false);
                        }}
                      />
                    </div>
                    <div
                      style={{ position: 'relative', flex: 1, width: '48%' }}
                    >
                      <ZoButton
                        className="font-semiBold"
                        style={{ width: '100%' }}
                        label={isFbmLoading ? '' : 'Save'}
                        variant="primary"
                        size="medium"
                        shape="squared"
                        startIcon={
                          isFbmLoading ? null : (
                            <img src={SHARED_SVGS.WhiteTick} />
                          )
                        }
                        isLoading={isFbmLoading}
                        // disabled={isLoading || isLoadingProduct}
                        onClick={() => {
                          onSaveFbm();
                        }}
                      />
                    </div>
                  </div>
                </>
              ) : (
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenter,
                  }}
                >
                  <div className="waba-details-drawer-content-wrapper-item">
                    <GetString
                      text="FBM ID"
                      fontSize="12px"
                      fontColor="#8C8C8C"
                    />
                    <GetString
                      text={apiResponseData?.fbmId ?? '-'}
                      fontSize="14px"
                    />
                  </div>

                  <div className="waba-details-drawer-content-wrapper-item">
                    <GetString
                      text="Page ID"
                      fontSize="12px"
                      fontColor="#8C8C8C"
                    />
                    <GetString
                      text={apiResponseData?.facebookPageId ?? '-'}
                      fontSize="14px"
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
        {!apiResponseData?.isCoexistence && (
          <div className="waba-details-drawer-content">
            <div className="waba-details-drawer-content-header">
              <div className="waba-details-drawer-content-header-icon">
                <img
                  src={SHARED_SVGS.CatalogueSync}
                  alt=""
                  style={{ height: 23.75, width: 23.75 }}
                />
              </div>
              <div>
                <GetString
                  text="Catalogue Sync"
                  fontColor="#262626"
                  fontStyle="semibold"
                  fontSize="16px"
                />
                <GetString
                  text="View, edit catalogue name or ID, and track sync status."
                  fontColor="#8C8C8C"
                  fontSize="12px"
                />
              </div>

              {!editCatalogue && !isNotCreatedCatalogue && (
                <div
                  onClick={() => {
                    setEditCatalogue(true);
                  }}
                  style={{ marginLeft: 'auto' }}
                >
                  <Button
                    variant="outlined"
                    style={{
                      borderColor: '#32A7E8',
                      height: '34px',
                      borderRadius: '4px',
                    }}
                    startIcon={
                      <CustomSvg
                        svg={SHARED_SVGS.EditIcon}
                        colors={{ fill: '#32A7E8' }}
                        height={20}
                        width={20}
                      />
                    }
                  >
                    <GetString
                      text="Edit"
                      fontColor="#32A7E8"
                      fontSize="16px"
                      fontStyle="semibold"
                      style={{ textTransform: 'none' }}
                    />
                  </Button>
                </div>
              )}
            </div>
            <div className="waba-details-drawer-content-line" />
            {isDataLoading ? (
              <TableSkeleton columnCount={2} rowCount={2} />
            ) : (
              <div className="waba-details-drawer-content-wrapper">
                {isNotCreatedCatalogue && !editCatalogue ? (
                  <div
                    style={{
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexColAlCenterJcCenter,
                      margin: 'auto',
                    }}
                  >
                    <GetString
                      text="No catalogue synced."
                      fontSize="14px"
                      fontColor="#595959"
                      fontStyle="semibold"
                    />
                    <GetString
                      text="Enable sync to connect and fetch products."
                      fontSize="12px"
                      fontColor="#8C8C8C"
                    />
                    <Button
                      variant="outlined"
                      style={{
                        borderColor: '#32A7E8',
                        height: '34px',
                        borderRadius: '4px',
                        ...globalStyles.mT16,
                      }}
                      startIcon={
                        <img src={SHARED_SVGS.RefreshIconBlue} alt="" />
                      }
                      onClick={() => {
                        onSyncCatalogue();
                      }}
                    >
                      <GetString
                        text="Sync Catalogue"
                        fontColor="#32A7E8"
                        fontSize="16px"
                        fontStyle="semibold"
                        style={{ textTransform: 'none' }}
                      />
                    </Button>
                  </div>
                ) : editCatalogue ? (
                  <>
                    {isNotCreatedCatalogue ? (
                      <ZoInputText
                        title="Catalogue Name"
                        placeholder="Enter name"
                        disabled={false}
                        showIcon={false}
                        error={false}
                        // helperText={}
                        // helperTextProps={{
                        //   style: {
                        //     color: 'red',
                        //   },
                        // }}
                        inputFieldProps={{
                          name: 'Catalogue Name',
                          value: data?.catalogueName,
                          onChange: (e: { target: { value: string } }) => {
                            onChange('catalogueName', e.target.value);
                          },
                        }}
                        required={false}
                        name="Catalogue Name"
                        onBlur={() => {}}
                      />
                    ) : (
                      <div className="waba-details-drawer-content-wrapper-item">
                        <GetString
                          text="Catalogue Name"
                          fontSize="12px"
                          fontColor="#8C8C8C"
                        />
                        <GetString
                          text={apiResponseData?.catalogueName ?? '-'}
                          fontSize="14px"
                        />
                      </div>
                    )}

                    <ZoInputText
                      title="Catalogue ID"
                      placeholder="Enter Id"
                      disabled={false}
                      showIcon={!_.isEmpty(errorMsg?.catalogueID)}
                      error={!_.isEmpty(errorMsg?.catalogueID)}
                      helperText={errorMsg?.catalogueID}
                      helperTextProps={{
                        style: {
                          color: 'red',
                        },
                      }}
                      inputFieldProps={{
                        name: 'Catalogue ID',
                        value: data?.catalogueID,
                        onChange: (e: { target: { value: string } }) => {
                          const whatsappCatalogIdRegex = /^[A-Za-z0-9]{15,20}$/;
                          if (!whatsappCatalogIdRegex.test(e.target.value)) {
                            console.error('Invalid WhatsApp Catalogue ID');
                            setErrorMsg({
                              ...errorMsg,
                              pageID:
                                'Invalid Catalogue ID. Please enter a valid one and try again.',
                            });
                          } else {
                            setErrorMsg({
                              ...errorMsg,
                              pageID: '',
                            });
                          }
                          onChange('catalogueID', e.target.value);
                        },
                        maxLength: 20,
                      }}
                      required={true}
                      endAdornment={
                        !_.isEmpty(errorMsg?.catalogueID) ? (
                          renderInvalid()
                        ) : facebookPageIdRegex.test(
                            data?.catalogueID ?? ''
                          ) ? (
                          renderVerified()
                        ) : (
                          <div />
                        )
                      }
                      name="Catalogue ID"
                      onBlur={() => {}}
                    />
                    {renderCatalogueRemainDetails()}
                    <div
                      style={{
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexRowAlCenter,
                        gap: 8,
                      }}
                    >
                      <div style={{ width: '48%' }}>
                        <ZoButton
                          className="font-semiBold"
                          style={{
                            width: '100%',
                            color: '#32A7E8',
                            backgroundColor: '#fff',
                            border: '1px solid #32A7E8',
                          }}
                          label="Cancel"
                          variant="primaryDanger"
                          size="medium"
                          shape="squared"
                          startIcon={
                            <img src={SHARED_SVGS.CrossIconCircleBlue} alt="" />
                          }
                          onClick={() => {
                            resetCatalogueValues();
                            setEditCatalogue(false);
                          }}
                        />
                      </div>
                      <div
                        style={{ position: 'relative', flex: 1, width: '48%' }}
                      >
                        <ZoButton
                          className="font-semiBold"
                          style={{ width: '100%' }}
                          label={isCatalogueSyncLoading ? '' : 'Save'}
                          variant="primary"
                          size="medium"
                          shape="squared"
                          startIcon={
                            isCatalogueSyncLoading ? null : (
                              <img src={SHARED_SVGS.WhiteTick} />
                            )
                          }
                          isLoading={isFbmLoading}
                          // disabled={isLoading || isLoadingProduct}
                          onClick={() => {
                            onSaveCatalogue();
                          }}
                        />
                      </div>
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
                      <div className="waba-details-drawer-content-wrapper-item">
                        <GetString
                          text="Catalogue Name"
                          fontSize="12px"
                          fontColor="#8C8C8C"
                        />
                        <GetString
                          text={apiResponseData?.catalogueName ?? '-'}
                          fontSize="14px"
                        />
                      </div>

                      <div className="waba-details-drawer-content-wrapper-item">
                        <GetString
                          text="Catalogue ID"
                          fontSize="12px"
                          fontColor="#8C8C8C"
                        />
                        <GetString
                          text={apiResponseData?.catalogueID ?? '-'}
                          fontSize="14px"
                        />
                      </div>
                    </div>
                    {renderCatalogueRemainDetails()}
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </div>
      {actionToastData.visibility && (
        <ToastNew
          open={actionToastData.visibility}
          type={actionToastData.type}
          onClose={() => dispatch(updateActionToastDataVisibility(false))}
          message={actionToastData.title}
        />
      )}
    </DrawerWrapperNew>
  );
};
