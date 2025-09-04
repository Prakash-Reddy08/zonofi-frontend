import React, { useEffect, useRef, useState } from 'react';
import { Typography } from '@mui/material';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { WhatsAppAccountManagerProps } from '../whatsapp-account-manager-screen';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ConnectedUsersStatusEnum,
  dispatch,
  getActiveChecklistItemIndex,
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
  Api,
  useDeleteWabaAccountMutation,
} from '@zonofi/seller-rtk-store';
import { BookSlotDrawer, WabaSetupDrawer } from '@zonofi/seller-components';

import {
  ALL_ROUTES,
  AllInclusiveTable,
  CustomBeacon,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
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
import { finService } from '@zonofi/seller-rtk-store';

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
  wabaCloudAccountCatalogColumn,
  wahaColumns,
  fetchDeletedUserEntry,
  makeWabaAsDefaultApi,
  reSyncWhatsappCatalogue,
  disconnectWahaUser,
  updateWahaQrCodeApi,
  setWarningModal,
  deleteWabaAccountApi,
  deleteWabaAccountApiResponse,
  toggleWhatsappCatalogue,
}) => {
  const dropdownRef = useRef(null);
  const [popup, setPopup] = React.useState(false);
  const [wabaSetupStarted, setWabaSetupStarted] = useState(false);
  const [wabaSetupDone, setWabaSetupDone] = useState(false);
  const [wabaSetupFailed, setWabaSetupFailed] = useState(false);

  const [isWabaSetupDrawerOpen, setIsWabaSetupDrawerOpen] = useState(false);
  const [bookSlotDrawerOpen, setBookSlotDrawerOpen] = useState(false);

  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);
  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const isTourActive = useAppSelector(getIsTourActive);
  const activeChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);
  const userId = useAppSelector(getUserId);

  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state;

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

  const wabakebabMenuOptions = (item: GetConnectedUsersApiResponse) => {
    const status = item?.status;
    const id = item?.id;
    const isCatalogueSynced = item?.isCatalogueSyncEnable;
    const isCoexistence = item?.isCoexistence;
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
      ...(!isCoexistence
        ? [
            {
              text: isCatalogueSynced
                ? 'Disable WhatsApp Catalogue Sync'
                : 'Enable WhatsApp Catalogue Sync',
              icon: isCatalogueSynced
                ? SHARED_SVGS.WhatsAppDisabledIconOutlined
                : SHARED_SVGS.WhatsAppIconOutlined,
              onClick: (sessionId) => {
                toggleWhatsappCatalogue(
                  item?.id,
                  !isCatalogueSynced,
                  item?.provider,
                  item?.wabaId,
                );
              },
            },
          ]
        : []),
      ...(!isCoexistence && isCatalogueSynced
        ? [
            {
              text: 'Resync WhatsApp Catalogue',
              icon: SHARED_SVGS.Synchronize,
              onClick: (sessionId) => {
                reSyncWhatsappCatalogue(item?.wabaId);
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
      {
        text: 'Delete',
        icon: SHARED_SVGS.DeleteIcon,
        fontColor: '#DD360C',

        onClick: (sessionId) => {
          setWarningModal({
            open: true,
            heading: `Delete WABA Account`,
            description: `Are you sure you want to proceed?`,

            onClick: () => {
              const payload = {
                params: {
                  sellerWorkspaceId: workspaceId,
                  id: id,
                },
              };
              deleteWabaAccountApi(payload);
            },
            varient: 'delete',
          });
        },
      },
    ];
  };

  const wahakebabMenuOptions = (
    status: ConnectedUsersStatusEnum,
    id: string,
    phoneNumber: string,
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
        icon: SHARED_SVGS.DeleteIcon,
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

  const getWabaData = (data: GetConnectedUsersApiResponse[]) => {
    return (
      data?.map((item) => ({
        wabaId: (
          <div
            onClick={() =>
              navigate(
                `${ALL_ROUTES.WHATSAPP_TEMPLATE_DETAILS.path}?id=${
                  item.wabaId
                }&isCoexistence=${item.isCoexistence || false}`,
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
        wabaType: item?.isCoexistence ? 'Co-existence' : 'Cloud API',
        action: (
          <div className="whatsapp-manager-kebab-menu">
            <KebabMenu options={wabakebabMenuOptions(item)} CamId={item?.id} />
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
                item?.whatsappPhoneNo,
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

  // useEffect(() => {
  //   // Don't set up connection if essential data is missing
  //   if (!workspaceId || !userId || !accessToken) {
  //     console.log('Missing required data for EventSource connection');
  //     return () => {}; // Return empty cleanup function
  //   }

  //   console.log('Setting up EventSource connection');
  //   let ctrl = new AbortController();
  //   let isActive = true;
  //   let isConnecting = false; // Prevent multiple simultaneous connections
  //   let retryCount = 0;
  //   let retryTimeout: ReturnType<typeof setTimeout> | null = null;
  //   let keepAliveInterval: number | null = null;
  //   const maxRetryDelay = 30000; // Max 30 seconds between retries
  //   const connectionId = Math.random().toString(36).substr(2, 9); // Unique ID for debugging

  //   console.log(`🆔 Connection ID: ${connectionId}`);

  //   const getRetryDelay = (attempt: number) => {
  //     // Exponential backoff with jitter: 1s, 2s, 4s, 8s, up to 30s
  //     const baseDelay = Math.min(1000 * Math.pow(2, attempt), maxRetryDelay);
  //     const jitter = Math.random() * 1000; // Add up to 1s jitter
  //     return baseDelay + jitter;
  //   };

  //   const cleanupConnection = () => {
  //     console.log(`🧹 [${connectionId}] Cleaning up existing connection`);
  //     isConnecting = false;
  //     if (retryTimeout) {
  //       clearTimeout(retryTimeout);
  //       retryTimeout = null;
  //     }
  //     if (keepAliveInterval) {
  //       clearInterval(keepAliveInterval);
  //       keepAliveInterval = null;
  //     }
  //     ctrl.abort();
  //   };

  //   // Keep the tab "active" to prevent browser throttling
  //   const startKeepAlive = () => {
  //     // Send a small network request every 25 seconds to keep connection alive
  //     keepAliveInterval = window.setInterval(() => {
  //       if (isActive && !document.hidden) {
  //         // Only log when tab is visible to avoid console spam
  //         console.log(`💓 [${connectionId}] Keep-alive ping (tab visible)`);
  //       }

  //       // Make a lightweight request to keep the connection active
  //       // This prevents browser from throttling the EventSource
  //       fetch(`${getConfigValue('API_ENDPOINT')}health`, {
  //         method: 'HEAD',
  //         headers: {
  //           Authorization: `Bearer ${accessToken}`,
  //         },
  //       }).catch(() => {
  //         // Ignore errors - this is just a keep-alive
  //       });
  //     }, 25000); // Every 25 seconds
  //   };

  //   const handleVisibilityChange = () => {
  //     if (document.hidden) {
  //       console.log(
  //         `👁️ [${connectionId}] Tab became hidden - but keeping EventSource active`
  //       );
  //     } else {
  //       console.log(
  //         `👁️ [${connectionId}] Tab became visible - EventSource should still be active`
  //       );
  //     }
  //   };

  //   const setupEventSource = async () => {
  //     // Prevent multiple simultaneous connections
  //     if (!isActive || isConnecting) {
  //       console.log(
  //         `⚠️ [${connectionId}] Skipping connection - isActive: ${isActive}, isConnecting: ${isConnecting}`
  //       );
  //       return;
  //     }

  //     isConnecting = true;
  //     console.log(
  //       `🔄 [${connectionId}] Attempting EventSource connection (attempt ${
  //         retryCount + 1
  //       })`
  //     );

  //     try {
  //       await fetchEventSource(
  //         `${getConfigValue(
  //           'API_ENDPOINT'
  //         )}communication-v2/api/sse/listen?sellerWorkspaceId=${workspaceId}&userId=${userId}`,
  //         {
  //           headers: {
  //             Accept: 'text/event-stream',
  //             Authorization: `Bearer ${accessToken}`,
  //             'Cache-Control': 'no-cache',
  //             Connection: 'keep-alive',
  //           },
  //           signal: ctrl.signal,

  //           // Configuration to help prevent throttling
  //           openWhenHidden: true, // Keep connection open when tab is hidden

  //           onopen: async (res) => {
  //             if (!isActive) {
  //               console.log(
  //                 `⚠️ [${connectionId}] Connection opened but component is inactive`
  //               );
  //               return;
  //             }

  //             console.log(
  //               `✅ [${connectionId}] EventSource connection established`
  //             );
  //             console.log(
  //               `📊 [${connectionId}] Response status: ${res.status}`
  //             );
  //             const contentType = res.headers.get('content-type');
  //             console.log(`📋 [${connectionId}] Content-Type: ${contentType}`);

  //             if (res.ok && contentType?.includes('text/event-stream')) {
  //               console.log(
  //                 `✅ [${connectionId}] Valid event stream connection`
  //               );
  //               retryCount = 0; // Reset retry count on successful connection
  //               isConnecting = false; // Mark as successfully connected
  //             } else {
  //               console.error(
  //                 `❌ [${connectionId}] Invalid response for event stream`
  //               );
  //               isConnecting = false;
  //               throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  //             }
  //           },

  //           onmessage(event) {
  //             if (!isActive) {
  //               console.log(
  //                 `⚠️ [${connectionId}] Message received but component is inactive`
  //               );
  //               return;
  //             }

  //             // Log events differently based on tab visibility
  //             if (document.hidden) {
  //               console.log(
  //                 `📨🔇 [${connectionId}] Event received in background tab:`,
  //                 event?.data
  //               );
  //             } else {
  //               console.log(
  //                 `📨 [${connectionId}] Event received:`,
  //                 event?.data
  //               );
  //             }

  //             // Use the same check as CustomerScreen for consistency
  //             if (event?.data === '' || !event?.data) {
  //               console.log(`⚠️ [${connectionId}] Empty event data, skipping`);
  //               return;
  //             }

  //             try {
  //               const eventResponse: ERPEventResponse = JSON.parse(event.data);
  //               console.log(
  //                 `📋 [${connectionId}] Parsed event response:`,
  //                 eventResponse
  //               );
  //               console.log(
  //                 `📋 [${connectionId}] Event type:`,
  //                 eventResponse?.eventType
  //               );

  //               // Handle different event types
  //               switch (eventResponse?.eventType) {
  //                 case 'START':
  //                   console.log(
  //                     `🟢 [${connectionId}] START event received${
  //                       document.hidden ? ' (background)' : ''
  //                     }`
  //                   );
  //                   setWabaSetupStarted(true);
  //                   break;

  //                 case 'FINISH':
  //                 case 'FINISH_WHATSAPP_BUSINESS_APP_ONBOARDING':
  //                   console.log(
  //                     `✅ [${connectionId}] FINISH event received${
  //                       document.hidden ? ' (background)' : ''
  //                     }`
  //                   );
  //                   setWabaSetupDone(true);
  //                   finService.trackEvent('waba-signed-up');
  //                   dispatch(Api.util.invalidateTags(['wabaUserData']));

  //                   if (isTourActive) {
  //                     const checklistItemId = tourDataFromFirebase?.find(
  //                       (tour) => tour.order === activeChecklistItemIndex
  //                     )?.id;
  //                     checklistItemId && updateTourProgress(checklistItemId);
  //                     dispatch(updateShowChecklistCompletionModal(3));
  //                   }

  //                   finService.trackEvent('waba-signed-up', {
  //                     user_id: userData?.id,
  //                     email: userData?.email,
  //                     name: userData?.firstName + ' ' + userData?.lastName,
  //                     sellerWorkspaceId: workspaceId,
  //                   });
  //                   break;

  //                 case 'FAILED':
  //                 case 'ERROR':
  //                 case 'CANCEL':
  //                   console.log(
  //                     `❌ [${connectionId}] Error/Cancel event received${
  //                       document.hidden ? ' (background)' : ''
  //                     }:`,
  //                     eventResponse?.eventType
  //                   );
  //                   setWabaSetupFailed(true);
  //                   dispatch(Api.util.invalidateTags(['wabaUserData']));

  //                   break;

  //                 default:
  //                   console.log(
  //                     `ℹ️ [${connectionId}] Unhandled event type:`,
  //                     eventResponse?.eventType
  //                   );
  //               }
  //             } catch (parseError) {
  //               console.error(
  //                 `❌ [${connectionId}] Error parsing event data:`,
  //                 parseError
  //               );
  //               console.error(
  //                 `📄 [${connectionId}] Raw event data:`,
  //                 event.data
  //               );
  //             }
  //           },

  //           onclose() {
  //             console.log(
  //               `🔴 [${connectionId}] EventSource connection closed by server`
  //             );
  //             isConnecting = false;

  //             if (isActive && !ctrl.signal.aborted) {
  //               const delay = getRetryDelay(retryCount);
  //               console.log(
  //                 `⏰ [${connectionId}] Will retry connection in ${Math.round(
  //                   delay / 1000
  //                 )}s`
  //               );
  //               retryCount++;

  //               retryTimeout = setTimeout(() => {
  //                 if (isActive && !ctrl.signal.aborted) {
  //                   console.log(
  //                     `🔄 [${connectionId}] Retrying EventSource connection after close...`
  //                   );
  //                   ctrl = new AbortController();
  //                   setupEventSource();
  //                 }
  //               }, delay);
  //             }
  //           },

  //           onerror(err) {
  //             console.error(`❌ [${connectionId}] EventSource error:`, err);
  //             isConnecting = false;

  //             if (isActive && !ctrl.signal.aborted) {
  //               const delay = getRetryDelay(retryCount);
  //               console.log(
  //                 `⏰ [${connectionId}] Will retry connection in ${Math.round(
  //                   delay / 1000
  //                 )}s after error`
  //               );
  //               retryCount++;

  //               retryTimeout = setTimeout(() => {
  //                 if (isActive && !ctrl.signal.aborted) {
  //                   console.log(
  //                     `🔄 [${connectionId}] Retrying EventSource connection after error...`
  //                   );
  //                   ctrl = new AbortController();
  //                   setupEventSource();
  //                 }
  //               }, delay);
  //             }
  //           },
  //         }
  //       );
  //     } catch (error) {
  //       console.error(
  //         `❌ [${connectionId}] Failed to setup EventSource:`,
  //         error
  //       );
  //       isConnecting = false;

  //       if (isActive && !ctrl.signal.aborted) {
  //         const delay = getRetryDelay(retryCount);
  //         console.log(
  //           `⏰ [${connectionId}] Will retry connection in ${Math.round(
  //             delay / 1000
  //           )}s after setup failure`
  //         );
  //         retryCount++;

  //         retryTimeout = setTimeout(() => {
  //           if (isActive && !ctrl.signal.aborted) {
  //             console.log(`🔄 [${connectionId}] Retrying EventSource setup...`);
  //             ctrl = new AbortController();
  //             setupEventSource();
  //           }
  //         }, delay);
  //       }
  //     }
  //   };

  //   // Start the connection and keep-alive mechanisms
  //   setupEventSource();
  //   startKeepAlive();

  //   // Listen for visibility changes for logging purposes
  //   document.addEventListener('visibilitychange', handleVisibilityChange);

  //   // Cleanup function
  //   return () => {
  //     console.log(`🧹 [${connectionId}] Cleaning up EventSource connection`);
  //     isActive = false;
  //     cleanupConnection();
  //     document.removeEventListener('visibilitychange', handleVisibilityChange);
  //   };
  // }, [
  //   workspaceId,
  //   userId,
  //   accessToken,
  //   isTourActive,
  //   activeChecklistItemIndex,
  //   tourDataFromFirebase,
  //   userData,
  // ]);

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
          {isWabaSetupDrawerOpen && (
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
              setBookSlotDrawerOpen={setBookSlotDrawerOpen}
            />
          )}
          {bookSlotDrawerOpen && (
            <BookSlotDrawer
              isOpen={bookSlotDrawerOpen}
              onClose={() => setBookSlotDrawerOpen(false)}
            />
          )}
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
                      (x) => x?.provider === 'redington',
                    ) ?? [],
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
                      [],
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
