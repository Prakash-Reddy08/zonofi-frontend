import { Button, Strings, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Modal } from 'react-bootstrap';

interface NotificationPermissionPopUpProps {
  show: boolean;
  onAllow: () => any;
  onDeny: () => any;
}

const NotificationPermissionPopUp: React.FC<
  NotificationPermissionPopUpProps
> = ({ show, onAllow, onDeny }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <Modal
      show={show}
      onHide={onDeny}
      style={{
        position: 'fixed',
        bottom: 15,
        left: 15,
        borderRadius: 6,
        boxShadow: '0px 0px 10px #00000040',
        zIndex: 9999,
        backgroundColor: '#fff',
        padding: 20,
        width: 500,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <p
        style={{
          fontSize: 15,
          color: colors.grey.tertiary,
          ...theme.fontConfig.regular,
        }}
      >
        {Strings.NOTIFICATION_PERMISSION_REQUEST}
      </p>
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-end',
        }}
      >
        <button
          style={{
            borderRadius: 10,
            borderWidth: 0,
            padding: 0,
            backgroundColor: colors.grey.color,
            cursor: 'pointer',
          }}
          onClick={onDeny}
        >
          <span
            style={{
              paddingLeft: 15,
              paddingRight: 15,
              color: colors.grey.primary,
              ...theme.fontConfig.regular,
            }}
          >
            Deny
          </span>
        </button>
        <Button
          text="Allow"
          variant="gradient"
          textStyle={{
            color: '#fff',
            paddingHorizontal: 15,
            ...theme.fontConfig.regular,
          }}
          outerStyle={{
            marginLeft: 10,
          }}
          style={{
            paddingVertical: 10,
            borderRadius: 10,
          }}
          onPress={onAllow}
        />
      </div>
    </Modal>
  );
};

export default NotificationPermissionPopUp;
