import React, { useContext } from 'react';
import { Pressable } from 'react-native';
import { toast } from 'react-toastify';
import { ToastContainer } from 'react-toastify';
import {
  CFA_COMMERCE_ROUTES_VARIABLES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  NotificationTypeEnum,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import 'react-toastify/dist/ReactToastify.css';
import {
  EntityEnum,
  getSelectedPrincipalAccount,
  useAppSelector,
  getCurrentChannelId,
} from '@zonofi/seller-rtk-store';
import './push-notification-pop-up.scss';
import { Z_SVGS } from '../assets';

// minified version is also included
// import 'react-toastify/dist/ReactToastify.min.css';
interface triggerToastProps {
  title: string;
  body: string;
  orderId: string | undefined;
  entityName: string | undefined;
  inviteId: string | undefined;
  loggedInUserType: string;
  notificationType: NotificationTypeEnum;
  channelId: string | undefined;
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
  entityName,
  inviteId,
  notificationType,
  channelId,
}: triggerToastProps) => {
  const currentChannelId = useAppSelector(getCurrentChannelId);

  console.log('currentChannelId: ', currentChannelId);
  console.log('channelId: ', channelId);

  if (currentChannelId === channelId) {
    return;
  }

  toast(
    <ToastContent
      title={title}
      body={body}
      orderId={orderId}
      entityName={entityName}
      inviteId={inviteId}
      notificationType={notificationType}
    />,
    {
      className:
        notificationType === NotificationTypeEnum.CUSTOMERTHREAD
          ? 'customer_thread'
          : notificationType === NotificationTypeEnum.REMINDER
          ? 'reminder'
          : 'transaction',
    }
  );
};

export const ToastContent: React.FC<any> = ({
  title,
  body,
  orderId,
  entityName,
  inviteId,
  loggedInUserType,
  notificationType,
}: triggerToastProps) => {
  const theme = useContext(ThemeContext).theme;
  const selectedPrincipalName =
    useAppSelector(getSelectedPrincipalAccount).spaceName ?? '';

  console.log('notificationType: ', notificationType);
  return (
    <div
      style={{
        display: 'flex',
        gap: 12,
      }}
    >
      <div>
        {notificationType === NotificationTypeEnum.CUSTOMERTHREAD ? (
          <img src={Z_SVGS.NotificationThreadIcon} />
        ) : notificationType === NotificationTypeEnum.REMINDER ? (
          <img src={Z_SVGS.NotificationZoeyIcon} />
        ) : (
          <img src={Z_SVGS.NotificationTransactionIcon} />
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
        {entityName === EntityEnum.ORDER && orderId && (
          <Pressable
            onPress={() => {
              if (loggedInUserType === 'distributor') {
                window.open(
                  CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_VIEW_DETAILS.method(
                    Number(orderId),
                    selectedPrincipalName
                  )
                );
              } else if (loggedInUserType === 'cfa') {
                window.open(
                  `${CFA_COMMERCE_ROUTES_VARIABLES.ORDERS_VIEW_DETAILS(
                    Number(orderId)
                  )}?customerId=${inviteId}`
                );
              } else if (loggedInUserType === 'principal') {
                window.open(
                  CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_VIEW_DETAILS.method(
                    Number(orderId),
                    selectedPrincipalName
                  )
                );
              }
            }}
          >
            <span
              style={{
                fontSize: 12,
                textDecorationLine: 'underline',
                textDecorationStyle: 'solid',
                color: colors.blue.color,
                ...theme.fontConfig.regular,
              }}
            >
              View
            </span>
          </Pressable>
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
