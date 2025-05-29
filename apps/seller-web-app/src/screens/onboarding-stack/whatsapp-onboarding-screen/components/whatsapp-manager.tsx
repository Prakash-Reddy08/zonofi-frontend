import React, { useEffect, useRef, useState } from 'react';
import { Typography } from '@mui/material';
import { EmptyView, Z_SVGS } from '@zonofi/seller-design-system';
import { WhatsAppAccountManagerProps } from '../whatsapp-account-manager-screen';
import { Spinner } from '@zonofi/commerce-common';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ConnectedUsersStatusEnum,
  dispatch,
  getActiveChecklistItemIndex,
  getActiveTourModuleIndex,
  getActiveTourTooltipIndex,
  GetConnectedUsersApiResponse,
  getIsTourActive,
  getToken,
  getTourDataFromFirbase,
  getUserId,
  getWorkspaceId,
  updateActiveTourTooltipIndex,
  updateShowChecklistCompletionModal,
  useAppSelector,
  getUserData,
} from '@zonofi/seller-rtk-store';
import { WabaSetupDrawer } from '@zonofi/seller-components';

import {
  ALL_ROUTES,
  AllInclusiveTable,
  CustomBeacon,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  finService,
  globalStyles,
} from '@zonofi/shared';
import { GetString, KebabMenu, ZoButton } from '@zonofi/zo-components';
import './waba-connection-status.scss';
import { Tooltip } from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { WABACreateDropdown } from './waba-create-dropdown';
import { fetchEventSource } from '@microsoft/fetch-event-source';
import { getConfigValue } from '@zonofi/common';
import { updateTourProgress } from '@zonofi/seller-tour-stack';

interface ERPEventResponse {
  sellerWorkspaceId: string;
  data: Data;
  eventType: string;
  entityName: string;
}

interface Data {
  fileName: string;
  workspaceId: string;
  erpSyncBatchId: string;
  message: string;
  requestId: string;
}

export interface UsageData {
  marketingCentralBalance: number;
  marketingTemplateCredit: number;
  utilityCentralBalance: number;
  utilityTemplateCredit: number;
  authCentralBalance: number;
  authTemplateCredit: number;
  serviceCentralBalance: number;
  serviceTemplateCredit: number;
}

export interface WABAAccount {
  wabaId: string;
  displayName: string;
  whatsappNumber: string;
  messageLimit: number;
  serviceProvider: string;
  status: string;
}

export interface PersonalAccount {
  accountName: string;
  mobileNumber: string;
  status: string;
}

const WhatsAppManager: React.FC<WhatsAppAccountManagerProps> = ({
  isWabaOpen,
  isLinkWhatsappOpen,
  setIsWabaOpen,
  setIsLinkWhatsappOpen,
  connectedUserData,
  isDataLoading,
  isLinkWahaLoading,
  wabaColumns,
  wahaColumns,
  fetchDeletedUserEntry,
  makeWabaAsDefaultApi,
  disconnectWahaUser,
  updateWahaQrCodeApi,
  setWarningModal,
}) => {
  const dropdownRef = useRef(null);
  const [popup, setPopup] = React.useState(false);
  const [wabaSetupStarted, setWabaSetupStarted] = useState(false);
  const [wabaSetupDone, setWabaSetupDone] = useState(false);
  const [wabaSetupFailed, setWabaSetupFailed] = useState(false);

  const [isWabaSetupDrawerOpen, setIsWabaSetupDrawerOpen] = useState(false);

  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);
  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const isTourActive = useAppSelector(getIsTourActive);
  const activeChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);
  const userId = useAppSelector(getUserId);

  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state;
  const usageData: UsageData = {
    marketingCentralBalance: 0.0,
    marketingTemplateCredit: 0.0,
    utilityCentralBalance: 0.0,
    utilityTemplateCredit: 0.0,
    authCentralBalance: 0.0,
    authTemplateCredit: 0.0,
    serviceCentralBalance: 0.0,
    serviceTemplateCredit: 0.0,
  };

  const UsageCard: React.FC<{ title: string; amount: number }> = ({
    title,
    amount,
  }) => (
    <div className="whatsapp-manager__usage-card">
      <Typography variant="subtitle2">{title}</Typography>
      <Typography className="amount">₹{amount.toFixed(2)}</Typography>
    </div>
  );

  const getStatus = (status: ConnectedUsersStatusEnum) => {
    switch (status) {
      case ConnectedUsersStatusEnum.FAILED:
        return 'Failed';
      case ConnectedUsersStatusEnum.SCAN_QR_CODE:
        return 'Scan';
      case ConnectedUsersStatusEnum.STARTING:
        return 'Starting';
      case ConnectedUsersStatusEnum.STOPPED:
        return 'Failed';
      case ConnectedUsersStatusEnum.active:
      case ConnectedUsersStatusEnum.WORKING:
        return 'Active Now';
      default:
        return status;
    }
  };

  const getBackgroundColor = (status: ConnectedUsersStatusEnum) => {
    switch (status) {
      case ConnectedUsersStatusEnum.FAILED:
      case ConnectedUsersStatusEnum.STOPPED:
        return '#F7CFC5';
      case ConnectedUsersStatusEnum.SCAN_QR_CODE:
      case ConnectedUsersStatusEnum.STARTING:
        return '#FFEBC2';
      case ConnectedUsersStatusEnum.WORKING:
      case ConnectedUsersStatusEnum.active:
        return '#CCEFE0';
      default:
        return '#CCEFE0';
    }
  };

  const getColor = (status: ConnectedUsersStatusEnum) => {
    switch (status) {
      case ConnectedUsersStatusEnum.FAILED:
      case ConnectedUsersStatusEnum.STOPPED:
        return '#631805';
      case ConnectedUsersStatusEnum.SCAN_QR_CODE:
      case ConnectedUsersStatusEnum.STARTING:
        return '#734D00';
      case ConnectedUsersStatusEnum.WORKING:
      case ConnectedUsersStatusEnum.active:
        return '#135439';
      default:
        return '#135439';
    }
  };

  const getStatusTag = (status: ConnectedUsersStatusEnum) => {
    const backgroundColor = getBackgroundColor(status);
    const color = getColor(status);

    return (
      <div className="whatsappManager_statusSec">
        <div
          style={{
            backgroundColor,
            color,
            borderRadius: '4px',
            height: 24,
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenterJcCenter,
            ...globalStyles.pL8,
            ...globalStyles.pR8,
            width: 'fit-content',
          }}
        >
          <GetString
            text={getStatus(status)}
            fontColor={color}
            fontSize="12px"
          />
        </div>
        <div className="statusTooltip">
          {status === ConnectedUsersStatusEnum.FAILED && (
            <Tooltip title="Reason for Failed" arrow>
              <InfoOutlinedIcon
                fontSize="small"
                style={{ color: '#32A7E8', width: '14px' }}
              />
            </Tooltip>
          )}
        </div>
      </div>
    );
  };

  const wabakebabMenuOptions = (
    status: ConnectedUsersStatusEnum,
    id: string
  ) => {
    const isActive =
      status === ConnectedUsersStatusEnum.active ||
      status === ConnectedUsersStatusEnum.WORKING;
    return [
      ...(isActive
        ? [
            {
              text: 'Make As Default',
              icon: SHARED_SVGS.RightBlack,
              onClick: (sessionId) => {
                makeWabaAsDefaultApi(id, true);
              },
            },
          ]
        : []),
      {
        text: isActive ? 'Disconnect' : 'Connect',
        icon: isActive ? SHARED_SVGS.Minus : SHARED_SVGS.AcceptTick,
        fontColor: isActive ? '#DD360C' : '#262626',
        onClick: (sessionId) => {
          if (isActive) {
            setWarningModal({
              open: true,
              heading: `Disconnect WABA Account`,
              description: `Are you sure you want to proceed?`,

              onClick: () => {
                disconnectWahaUser(id);
              },
              varient: 'disconnect',
            });
          } else {
            makeWabaAsDefaultApi(id, true);
          }
        },
      },
    ];
  };

  const wahakebabMenuOptions = (
    status: ConnectedUsersStatusEnum,
    id: string,
    phoneNumber: string
  ) => {
    const isActive =
      status === ConnectedUsersStatusEnum.active ||
      status === ConnectedUsersStatusEnum.WORKING;
    return [
      {
        text: isActive ? 'Disconnect' : 'Connect',
        fontColor: isActive ? '#DD360C' : '#262626',
        icon: isActive ? SHARED_SVGS.Minus : SHARED_SVGS.connectIcon,
        onClick: (sessionId, payload) => {
          if (isActive) {
            setWarningModal({
              open: true,
              heading: `Disconnect WhatsApp Account`,
              description: `Are you sure you want to proceed?`,
              onClick: () => {
                disconnectWahaUser(id);
              },
              varient: 'disconnect',
            });
          } else {
            setIsLinkWhatsappOpen(true);
            updateWahaQrCodeApi(id, phoneNumber);
          }
        },
      },
      {
        text: 'Remove',
        icon: SHARED_SVGS.DeleteIconRed,
        fontColor: '#DD360C',
        onClick: () => {
          setWarningModal({
            open: true,
            heading: `Remove WhatsApp Account`,
            description: `Are you sure you want to proceed?`,
            onClick: () => {
              fetchDeletedUserEntry(id);
            },
            varient: 'delete',
          });
        },
      },
    ];
  };

  const dummyData: GetConnectedUsersApiResponse[] = [
    {
      id: '1',
      createdDate: '2024-02-01T10:00:00Z',
      updatedDate: '2024-02-10T12:00:00Z',
      workspaceId: 'workspace_123',
      wabaId: 'waba_001',
      whatsappPhoneNoId: 'wpn_001',
      whatsappPhoneNo: '+1234567890',
      namespaceId: 'namespace_001',
      provider: 'redington',
      sid: 'sid_001',
      qualityRating: 'HIGH',
      messageLimit: '1000',
      isDefault: true,
      status: ConnectedUsersStatusEnum.WORKING, // ✅ Correct Enum Usage
      displayName: 'John Doe',
      profilePic: 'https://example.com/john_doe.jpg',
      projectId: 'project_001',
    },
    {
      id: '2',
      createdDate: '2024-01-15T09:30:00Z',
      updatedDate: '2024-02-08T11:45:00Z',
      workspaceId: 'workspace_456',
      wabaId: 'waba_002',
      whatsappPhoneNoId: null,
      whatsappPhoneNo: '+1987654321',
      namespaceId: null,
      provider: 'redington',
      sid: null,
      qualityRating: 'MEDIUM',
      messageLimit: '500',
      isDefault: false,
      status: ConnectedUsersStatusEnum.FAILED, // ✅ Correct Enum Usage
      displayName: 'Jane Smith',
      profilePic: 'https://example.com/jane_smith.jpg',
      projectId: 'project_002',
    },
    {
      id: '3',
      createdDate: '2024-02-05T14:20:00Z',
      updatedDate: '2024-02-11T16:10:00Z',
      workspaceId: 'workspace_789',
      wabaId: 'waba_003',
      whatsappPhoneNoId: 'wpn_003',
      whatsappPhoneNo: '+1122334455',
      namespaceId: 'namespace_003',
      provider: 'redington',
      sid: 'sid_003',
      qualityRating: 'LOW',
      messageLimit: '250',
      isDefault: false,
      status: ConnectedUsersStatusEnum.SCAN_QR_CODE, // ✅ Correct Enum Usage
      displayName: 'Michael Johnson',
      profilePic: 'https://example.com/michael_johnson.jpg',
      projectId: 'project_003',
    },
    {
      id: '4',
      createdDate: '2024-01-20T08:00:00Z',
      updatedDate: '2024-02-09T10:30:00Z',
      workspaceId: 'workspace_999',
      wabaId: 'waba_004',
      whatsappPhoneNoId: 'wpn_004',
      whatsappPhoneNo: '+1223344556',
      namespaceId: 'namespace_004',
      provider: 'WhatsApp',
      sid: 'sid_004',
      qualityRating: 'HIGH',
      messageLimit: '2000',
      isDefault: true,
      status: ConnectedUsersStatusEnum.STOPPED, // ✅ Correct Enum Usage
      displayName: 'Emily Davis',
      profilePic: 'https://example.com/emily_davis.jpg',
      projectId: 'project_004',
    },
  ];

  const getWabaData = (data: GetConnectedUsersApiResponse[]) => {
    return (
      data?.map((item) => ({
        wabaId: (
          <div
            onClick={() =>
              navigate(
                `${ALL_ROUTES.WHATSAPP_TEMPLATE_DETAILS.path}?id=${item.wabaId}`
              )
            }
            className="whataspp-manager-waba-id"
          >
            {item?.wabaId ?? '-'}
          </div>
        ),
        displayName: item?.displayName ?? '-',
        whatsAppNumber: item?.whatsappPhoneNo ?? '-',
        messageLimit: item?.messageLimit ?? '-',
        qualityRating: item?.qualityRating
          ? item.qualityRating.charAt(0).toUpperCase() +
            item.qualityRating.slice(1).toLowerCase()
          : '-',

        serviceProvider: 'Redington Group',
        status: getStatusTag(item?.status),
        action: (
          <div className="whatsapp-manager-kebab-menu">
            <KebabMenu
              options={wabakebabMenuOptions(item?.status, item?.id)}
              CamId={item?.id}
            />
          </div>
        ),
      })) ?? []
    );
  };

  const getWahaData = (data: GetConnectedUsersApiResponse[]) => {
    return (
      data?.map((item) => ({
        accountName: item?.displayName,
        mobileNumber: item?.whatsappPhoneNo,
        status: getStatusTag(item?.status),
        action: (
          <div className="whatsapp-manager-kebab-menu">
            <KebabMenu
              options={wahakebabMenuOptions(
                item?.status,
                item?.id,
                item?.whatsappPhoneNo
              )}
              CamId={item?.id}
              payload={item?.whatsappPhoneNo}
            />
          </div>
        ),
      })) ?? []
    );
  };

  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setPopup(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const workspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);
  const accessToken = useAppSelector(getToken);

  useEffect(() => {
    console.log('useEffect running eventListener');
    let ctrl = new AbortController();
    const fetchData = async () => {
      try {
        await fetchEventSource(
          getConfigValue('API_ENDPOINT') +
            'communication-v2/api/sse/listen?sellerWorkspaceId=' +
            workspaceId +
            '&userId=' +
            userId,
          {
            headers: {
              Accept: 'text/event-stream',
              Authorization: 'Bearer ' + accessToken,
            },
            signal: ctrl.signal,

            onopen: async (res) => {
              console.log('connection established eventListener');
              console.log('res: ', res);
              const contentType = res.headers.get('content-type');
              console.log('contentType: ', contentType);
              // if (!contentType && !contentType?.includes('text/event-stream')) {
              //   console.log('Content type is not event stream');
              //   console.log('aborting connection');
              //   ctrl.abort();
              // }
            },
            onmessage(event) {
              console.log('received event');
              console.log('event: eventListener ', event);
              console.log('event.data: eventListener ', event?.data);
              if (!event?.data?.length) {
                return;
              }
              const eventResponse: ERPEventResponse = JSON.parse(event?.data);
              // const eventResponse: ERPEventResponse = JSON.parse(event?.data);

              console.log('eventResponse: ', eventResponse);
              if (eventResponse?.eventType === 'START') {
                setWabaSetupStarted(true);
              }
              if (eventResponse?.eventType === 'FINISH' || eventResponse?.eventType === 'FINISH_WHATSAPP_BUSINESS_APP_ONBOARDING') {
                setWabaSetupDone(true);
                finService.trackEvent('waba-signed-up');
                if (isTourActive) {
                  const checklistItemId = tourDataFromFirebase?.find(
                    (tour) => tour.order === activeChecklistItemIndex
                  )?.id;
                  checklistItemId && updateTourProgress(checklistItemId);
                  dispatch(updateShowChecklistCompletionModal(3));
                }
                finService.trackEvent('waba-signed-up', {
                  user_id: userData?.id,
                  email: userData?.email,
                  name: userData?.firstName + ' ' + userData?.lastName,
                  sellerWorkspaceId: workspaceId,
                });
              }
              if (
                eventResponse?.eventType === 'FAILED' ||
                eventResponse?.eventType === 'ERROR' ||
                eventResponse?.eventType === 'CANCEL'
              ) {
                setWabaSetupFailed(true);
              }
              // onRefreshList();
            },
            onclose() {
              console.log('Connection closed by the server eventListener');
              console.log('aborting connection eventListener');
              ctrl.abort();
              // New instance of ctrl will discard the earlier connection completely
              ctrl = new AbortController();
            },
            onerror(err) {
              console.log('onerror triggered eventListener');
              console.log('err', err);
              throw new Error(err);
            },
          }
        );
      } catch (error) {
        console.log('error: eventListener ', error);
        console.log('aborting connection eventListener');
        ctrl.abort();
        // New instance of ctrl will discard the earlier connection completely
        ctrl = new AbortController();
        // fetchData();
      }
    };

    fetchData();

    return () => {
      console.log('aborting connection');
      ctrl.abort();
    };
  }, []);

  useEffect(() => {
    if (isTourActive && locationState?.params === 'add') {
      setIsWabaSetupDrawerOpen(true);
      navigate(ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path, {
        state: {
          params: null,
        },
      });
      dispatch(updateActiveTourTooltipIndex(2));
    }
  }, [location]);

  return (
    <div className="whatsapp-manager">
      <Typography
        variant="h5"
        className="whatsapp-manager__title primary-font-semibold"
        sx={{
          fontFamily: 'Segoe-UI-VF',
          fontWeight: 600,
          marginLeft: '8px',
          fontSize: '20px',
          lineHeight: '28px',
        }}
      >
        WhatsApp Account Manager
      </Typography>

      {/* <section className="whatsapp-manager__usage font-primary">
        <span className="primary-font-semibold">Usage</span>
        <div className="whatsapp-manager__usage-grid">
          <UsageCard
            title="Marketing Central Balance"
            amount={usageData.marketingCentralBalance}
          />
          <UsageCard
            title="Marketing Template Credit Usage"
            amount={usageData.marketingTemplateCredit}
          />
          <UsageCard
            title="Utility Central Balance Usage"
            amount={usageData.utilityCentralBalance}
          />
          <UsageCard
            title="Utility Template Credit Usage"
            amount={usageData.utilityTemplateCredit}
          />
          <UsageCard
            title="Auth Central Balance Usage"
            amount={usageData.authCentralBalance}
          />
          <UsageCard
            title="Auth Template Credit Usage"
            amount={usageData.authTemplateCredit}
          />
          <UsageCard
            title="Service Central Balance Usage"
            amount={usageData.serviceCentralBalance}
          />
          <UsageCard
            title="Service Template Credit Usage"
            amount={usageData.serviceTemplateCredit}
          />
        </div>
      </section> */}

      <section className="whatsapp-manager__accounts primary-font-regular">
        <div className="whatsapp-manager__accounts-header">
          <span className="primary-font-semibold">WABA Accounts</span>
          <div style={{ position: 'relative' }}>
            <WABACreateDropdown
              setIsWabaSetupDrawerOpen={setIsWabaSetupDrawerOpen}
              setIsWabaOpen={setIsWabaOpen}
              dropdownRef={dropdownRef}
              setPopup={setPopup}
              popup={popup}
            />
            {activeTourTooltipIndex === 0 && isTourActive && (
              <CustomBeacon style={{ top: '25%', left: '70%' }} />
            )}
          </div>
          {/* <div
            className="whatsapp-manager__accounts-connect-waba-button primary-font-regular"
            onClick={() => {
              setIsWabaOpen(true);
            }}
          >
            <img src={SHARED_SVGS.RefreshIconCampaign} alt="add" height={20} width={20} />
            <GetString
              text={'Add WABA'}
              fontSize="16px"
              fontColor="#32A7E8"
              fontStyle="semibold"
            />
          </div> */}
          <WabaSetupDrawer
            isOpen={isWabaSetupDrawerOpen}
            onClose={() => {
              setIsWabaSetupDrawerOpen(false);
            }}
            setWabaSetupStarted={setWabaSetupStarted}
            wabaSetupStarted={wabaSetupStarted}
            wabaSetupDone={wabaSetupDone}
            wabaSetupFailed={wabaSetupFailed}
            setWabaSetupFailed={setWabaSetupFailed}
            setWabaSetupDone={setWabaSetupDone}
          />
        </div>
        <div
          className="whatsapp-manager__accounts-table"
          style={{
            ...(connectedUserData?.filter((x) => x?.provider === 'redington')
              ?.length === 0
              ? { height: '300px' }
              : { height: '300px' }),
          }}
        >
          {isDataLoading ? (
            <TableSkeleton columnCount={7} />
          ) : (
            <>
              <AllInclusiveTable
                columns={wabaColumns}
                data={
                  getWabaData(
                    connectedUserData?.filter(
                      (x) => x?.provider === 'redington'
                    ) ?? []
                  ) || []
                }
                customStyles={{
                  borderTop: '1px solid #EEEFF2',
                  borderBottom: '1px solid #EEEFF2',
                }}
                wrapperClassName={'fixActionColumn custom-table'}
              />
              {(!connectedUserData ||
                connectedUserData?.filter((x) => x?.provider === 'redington')
                  ?.length === 0) && (
                <EmptyViewNew
                  imageUrl={SHARED_PNGS.NoWabaImage}
                  heading={'No WABA Linked'}
                  text={
                    'No WABA account linked. Connect your WhatsApp Business API account to start managing automated campaigns and messages'
                  }
                  textContainerStyles={{
                    width: '570px',
                  }}
                  button={
                    <ZoButton
                      onClick={() => {
                        setIsWabaOpen(true);
                      }}
                      label={'Add Waba'}
                      startIcon={
                        <img
                          src={SHARED_SVGS.IconPlus}
                          width={20}
                          height={20}
                        />
                      }
                      style={{
                        width: '130px',
                        color: '#ffffff',
                        fontSize: '14px',
                      }}
                    />
                  }
                />
              )}
            </>
          )}
        </div>
      </section>

      <section className="whatsapp-manager__personal primary-font-regular">
        <div className="whatsapp-manager__personal-header">
          <span className="primary-font-semibold">
            Personal WhatsApp Accounts
          </span>
          <div
            className="whatsapp-manager__personal-connect-waha-button"
            onClick={() => {
              setIsLinkWhatsappOpen(true);
            }}
          >
            <img src={Z_SVGS.Add} alt="add" />
            <GetString
              text={'Link With Existing Whatsapp'}
              fontSize="14px"
              fontColor="#32A7E8"
              fontStyle="semibold"
            />
          </div>
        </div>

        <div
          className="whatsapp-manager__accounts-table"
          style={{
            ...(connectedUserData?.filter((x) => x?.provider === 'WAHA')
              ?.length === 0
              ? { height: '300px' }
              : { height: '300px' }),
          }}
        >
          {isDataLoading ? (
            <TableSkeleton columnCount={7} />
          ) : (
            <>
              <AllInclusiveTable
                columns={wahaColumns}
                data={
                  getWahaData(
                    connectedUserData?.filter((x) => x?.provider === 'WAHA') ??
                      []
                  ) || []
                }
                // overrideCellWidth={true}
                customStyles={{
                  borderTop: '1px solid #EEEFF2',
                  borderBottom: '1px solid #EEEFF2',
                }}
              />

              {(!connectedUserData ||
                connectedUserData?.filter((x) => x?.provider === 'WAHA')
                  ?.length === 0) && (
                <EmptyViewNew
                  imageUrl={SHARED_PNGS.NoWabaImage}
                  heading={'No personal WhatsApp account linked'}
                  text={
                    'No personal WhatsApp account linked. Connect it to enable manual follow-ups and personalized messaging'
                  }
                  textContainerStyles={{
                    width: '570px',
                  }}
                  button={
                    <ZoButton
                      onClick={() => {
                        setIsLinkWhatsappOpen(true);
                      }}
                      label={'Link Existing Whatsapp'}
                      startIcon={
                        <img
                          src={SHARED_SVGS.IconPlus}
                          width={20}
                          height={20}
                        />
                      }
                      style={{
                        width: '210px',
                        color: '#ffffff',
                        fontSize: '14px',
                      }}
                    />
                  }
                />
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default WhatsAppManager;
