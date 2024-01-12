import React, { useContext, useState } from 'react';
import { Modal, Text, View } from 'react-native';
import Drawer from 'react-modern-drawer';
import {
  Modal as CustomModal,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import { AddDivisionForm } from './add-division-form';
import { WarningModal } from './warning-modal';

interface AddDivisionFormDrawerProps {
  open: boolean;
  closeDrawer: (refreshList: boolean) => void;
}

export const AddDivisionFormDrawer: React.FC<AddDivisionFormDrawerProps> = ({
  open,
  closeDrawer,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [isHovered, setIsHovered] = useState(false);
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [formEdited, setFormEdited] = useState(false);

  const handlePressIn = () => {
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
  };

  const onCloseDrawer = () => {
    closeDrawer(true);
  };

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={onCloseDrawer}
        direction="right"
        style={{
          backgroundColor: theme.drawer.background,
          width: '35%',
          zIndex: 999999,
          display: 'flex',
          flexDirection: 'column',
        }}
        overlayOpacity={0.2}
      >
        <View
          style={[
            {
              backgroundColor: theme.drawer.header,
              flexDirection: 'row',
              justifyContent: 'space-between',
              padding: 20,
            },
          ]}
        >
          <Text
            style={[
              {
                color: theme.text.primary,
                fontSize: 20,
                ...theme.fontConfig.bold,
              },
            ]}
          >
            Add New Division
          </Text>
          {isHovered ? (
            <img
              src={SVGS.HoverActive}
              onMouseLeave={handlePressOut}
              onClick={() => onCloseDrawer()}
              style={{ cursor: 'pointer' }}
            />
          ) : (
            <img
              src={SVGS.Default}
              onMouseEnter={handlePressIn}
              onClick={() => onCloseDrawer()}
              style={{ cursor: 'pointer' }}
            />
          )}
        </View>
        <AddDivisionForm
          closeDrawer={onCloseDrawer}
          setFormEdited={(val: boolean) => setFormEdited(val)}
        />
        <CustomModal
          open={showWarningModal}
          onClickClose={() => setShowWarningModal(false)}
          modalContent={
            <WarningModal
              description={
                'The changes made will be discarded if you close. Do you still want to close it?'
              }
              btnLeftText={'Discard'}
              btnLeftOnClick={() => {
                setShowWarningModal(false);
                setFormEdited(false);
                closeDrawer(false);
              }}
              btnRightText={'Continue Editing'}
              btnRightOnClick={() => setShowWarningModal(false)}
            />
          }
          customModalStyle={{
            width: '30%',
            padding: '2%',
          }}
          customModalCloseButtonStyle={{
            color: '#9295A5',
          }}
        />
      </Drawer>
    </Modal>
  );
};
