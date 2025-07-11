import React, { useContext } from 'react';
import { toast } from 'react-toastify';
import { ToastContainer } from 'react-toastify';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
  store,
  useGetLoggedInUserType,
  NotificationTypeEnum,
} from '@zonofi/seller-rtk-store';
import './push-notification-pop-up.scss';
import { SHARED_SVGS } from '../assets';
import { colors } from '../colors/colors';
import { ThemeContext } from '../contexts/ThemeContext';
import {
  ALL_ROUTES,
  CFA_COMMERCE_ROUTES_VARIABLES,
  CUSTOMER_COMMERCE_APP_ROUTES,
} from '../routes';

// minified version is also included
// import 'react-toastify/dist/ReactToastify.min.css';
interface triggerToastProps {
  title: string;
  body: string;
  orderId: string | undefined;
  inviteId: string | undefined;
  notificationType: NotificationTypeEnum;
  channelId: string | undefined;
  poFileId: string | undefined;
  orderType: string | undefined;
}

const notificationColors = {
  threads: '#2ABB7F',
  transaction: '#FFAB00',
  reminder: '#8C3CFF',
};

export const triggerToast = ({
  title,
  body,
  orderId,
  inviteId,
  notificationType,
  channelId,
  poFileId,
  orderType,
}: triggerToastProps) => {
  const currentChannelId = store.getState().commsData.currentChannelId;

  if (currentChannelId && currentChannelId === channelId) {
    return;
  }

  toast(
    <ToastContent
      title={title}
      body={body}
      orderId={orderId}
      inviteId={inviteId}
      notificationType={notificationType}
      channelId={channelId}
      poFileId={poFileId}
      orderType={orderType}
    />,
    {
      className:
        notificationType === NotificationTypeEnum.CUSTOMERTHREAD ||
        notificationType === NotificationTypeEnum.TEXT
          ? 'customer_thread'
          : notificationType === NotificationTypeEnum.REMINDER
          ? 'reminder'
          : notificationType === NotificationTypeEnum.WAPPGROUPSYNCED
          ? 'wapp_groups_synced'
          : 'transaction',
    }
  );
};

export const ToastContent: React.FC<any> = ({
  title,
  body,
  orderId,
  inviteId,
  notificationType,
  channelId,
  poFileId,
  orderType,
}: triggerToastProps) => {
  const theme = useContext(ThemeContext).theme;
  const loggedInUserType = useGetLoggedInUserType();
  const selectedPrincipalName =
    useAppSelector(getSelectedPrincipalAccount).spaceName ?? '';

  console.log('notificationType: ', notificationType);

  const openOrderDetails = () => {
    if (orderType !== 'manual' && poFileId) {
      if (loggedInUserType === 'distributor') {
        window.open(
          CUSTOMER_COMMERCE_APP_ROUTES.TRACK_PO_VIEW_DETAILS.method(
            poFileId,
            selectedPrincipalName
          )
        );
      } else if (
        loggedInUserType === 'cfa' ||
        loggedInUserType === 'principal'
      ) {
        window.open(
          `${CFA_COMMERCE_ROUTES_VARIABLES.TRACK_PO_VIEW_DETAILS(
            poFileId
          )}?customerId=${inviteId}`
        );
      }
    } else {
      if (loggedInUserType === 'distributor') {
        window.open(
          CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_VIEW_DETAILS.method(
            Number(orderId),
            selectedPrincipalName
          )
        );
      } else if (
        loggedInUserType === 'cfa' ||
        loggedInUserType === 'principal'
      ) {
        window.open(
          `${CFA_COMMERCE_ROUTES_VARIABLES.ORDERS_VIEW_DETAILS(
            Number(orderId)
          )}?customerId=${inviteId}`
        );
      }
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        gap: 12,
      }}
    >
      <div>
        {notificationType === NotificationTypeEnum.CUSTOMERTHREAD ||
        notificationType === NotificationTypeEnum.TEXT ? (
          <img
            src={SHARED_SVGS.NotificationThreadIcon}
            alt="NotificationThreadIcon"
          />
        ) : notificationType === NotificationTypeEnum.REMINDER ? (
          <img
            src={SHARED_SVGS.NotificationZoeyIcon}
            alt="NotificationZoeyIcon"
          />
        ) : notificationType === NotificationTypeEnum.WAPPGROUPSYNCED ? (
          <img
            src={SHARED_SVGS.NotificationWAppSyncedIcon}
            alt="NotificationWAppSyncedIcon"
          />
        ) : (
          <img
            src={SHARED_SVGS.NotificationTransactionIcon}
            alt="NotificationTransactionIcon"
          />
        )}
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <span
          style={{
            marginBottom: 6,
            fontSize: 15,
            color: colors.black.color,
            ...theme.fontConfig.semiBold,
          }}
        >
          {title}
        </span>

        <span
          style={{
            marginBottom: 15,
            fontSize: 12,
            color: colors.graniteGrey.color,
            ...theme.fontConfig.regular,
          }}
        >
          {body}
        </span>
        {notificationType === NotificationTypeEnum.TRANSACTION &&
          (orderId || poFileId) && (
            <div style={{ display: 'flex' }}>
              <div
                style={{
                  background: '#404040',
                  borderRadius: 7,
                  border: 'none',
                  padding: '4px 13px',
                  cursor: 'pointer',
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    color: colors.white.color,
                    ...theme.fontConfig.regular,
                  }}
                  onClick={openOrderDetails}
                >
                  View
                </span>
              </div>
            </div>
          )}
        {notificationType === NotificationTypeEnum.TEXT && channelId && (
          <div style={{ display: 'flex' }}>
            <div
              style={{
                background: '#404040',
                borderRadius: 7,
                border: 'none',
                padding: '4px 13px',
                cursor: 'pointer',
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  color: colors.white.color,
                  ...theme.fontConfig.regular,
                }}
                onClick={() => {
                  if (
                    loggedInUserType === 'distributor' ||
                    loggedInUserType === 'cfa' ||
                    loggedInUserType === 'principal'
                  ) {
                    window.open(
                      `${ALL_ROUTES.THREAD_BASE_ROUTE.path}?channelId=${channelId}`
                    );
                  }
                }}
              >
                View
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const PushNotificationPopUp = () => {
  return (
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={true}
      closeOnClick={false}
      newestOnTop={true}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
    />
  );
};
