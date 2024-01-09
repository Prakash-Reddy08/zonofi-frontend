import { Button, Strings, ThemeContext } from '@zonofi/shared';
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
        bottom: 10,
        left: 10,
        borderRadius: 6,
        boxShadow: '0px 0px 10px #00000040',
        zIndex: 9999,
        backgroundColor: '#fff',
        padding: 20,
        width: 500,
      }}
    >
      <Modal.Body
        style={{
          paddingTop: 10,
          paddingBottom: 10,
          ...theme.fontConfig.regular,
        }}
      >
        {Strings.NOTIFICATION_PERMISSION_REQUEST}
      </Modal.Body>
      <Modal.Footer
        style={{
          display: 'flex',
          flexDirection: 'row',
        }}
      >
        <Button
          text="Allow"
          variant="gradient"
          textStyle={{
            padding: 10,
            color: '#fff',
            ...theme.fontConfig.regular,
          }}
          onPress={onAllow}
        />
        <button style={{}} onClick={onDeny}>
          <span style={{}}>Deny</span>
        </button>
      </Modal.Footer>
    </Modal>
  );
};

export default NotificationPermissionPopUp;
