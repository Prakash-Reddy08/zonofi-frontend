import React from 'react';
import { Modal } from 'react-bootstrap';
import { ThemeContext } from '../contexts/ThemeContext';
import { globalStyles } from '../styles/global-style';
import { AddActionHeader } from './add-action-header';

interface AddActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  headerText: string;
  subHeader: string | React.ReactNode;
  children: React.ReactNode;
}

export const AddActionModal: React.FC<AddActionModalProps> = ({
  isOpen,
  onClose,
  headerText,
  subHeader,
  children,
}) => {
  const { theme } = React.useContext(ThemeContext);
  return (
    <Modal
      show={isOpen}
      fullscreen
      centered
      style={{
        ...globalStyles.modalBackdrop,
      }}
    >
      <div>
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flex1,
            ...globalStyles.flexColumn,
            ...globalStyles.posAbsolute,
            ...globalStyles.posBottom0,
            ...globalStyles.posTop0,
            ...globalStyles.posRight0,
            ...globalStyles.p32,
            left: window.innerWidth * 0.25,
            background: theme.primary,
            zIndex: -1,
          }}
        >
          <AddActionHeader
            headerText={headerText}
            subHeader={subHeader}
            onClose={onClose}
          />
          {children}
        </div>
      </div>
    </Modal>
  );
};
