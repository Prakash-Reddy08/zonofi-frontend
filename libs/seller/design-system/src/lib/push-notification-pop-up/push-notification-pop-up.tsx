import React from 'react';
import { Pressable, Text } from 'react-native';
import { View } from 'react-native';
import { toast } from 'react-toastify';
import { ToastContainer } from 'react-toastify';
import {
  CFA_COMMERCE_APP_ROUTES,
  CFA_COMMERCE_ROUTES_VARIABLES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  colors,
  fontConfig,
} from '@zonofi/shared';
import 'react-toastify/dist/ReactToastify.css';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import {
  EntityEnum,
  getSelectedPrincipalAccount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

// minified version is also included
// import 'react-toastify/dist/ReactToastify.min.css';
interface triggerToastProps {
  title: string;
  body: string;
  orderId: string | undefined;
  entityName: string | undefined;
  inviteId: string | undefined;
}

export const triggerToast = ({
  title,
  body,
  orderId,
  entityName,
  inviteId,
}: triggerToastProps) => {
  toast(
    <ToastContent
      title={title}
      body={body}
      orderId={orderId}
      entityName={entityName}
      inviteId={inviteId}
    />
  );
};

export const ToastContent: React.FC<any> = ({
  title,
  body,
  orderId,
  entityName,
  inviteId,
}: triggerToastProps) => {
  const loggedInUserType = useGetLoggedInUserType();
  const selectedPrincipalName =
    useAppSelector(getSelectedPrincipalAccount).spaceName ?? '';
  return (
    <View
      style={{
        paddingHorizontal: 5,
      }}
    >
      <Text
        style={{
          marginBottom: 6,
          fontSize: 15,
          ...fontConfig.web.semiBold,
        }}
      >
        {title}
      </Text>

      <Text
        style={{
          marginBottom: 15,
          fontSize: 12,
          color: colors.graniteGrey.color,
          ...fontConfig.web.regular,
        }}
      >
        {body}
      </Text>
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
          <Text
            style={{
              fontSize: 12,
              textDecorationLine: 'underline',
              textDecorationStyle: 'solid',
              color: colors.blue.color,
              ...fontConfig.web.regular,
            }}
          >
            View
          </Text>
        </Pressable>
      )}
    </View>
  );
};

export const PushNotificationPopUp = () => {
  return (
    <ToastContainer
      position="top-right"
      autoClose={false}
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
