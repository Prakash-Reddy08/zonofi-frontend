import React, { useContext, useMemo, useState } from 'react';
import { Drawer } from '@mui/material';
import {
  Modal as CustomModal,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import { SVGS, TabBarItem } from '@zonofi/commerce-design-system';
import { WarningModal } from './warning-modal';
import { AllInclusiveDrawerForm } from './all-inclusive-drawer-form';

export interface AllInclusiveDrawerProps {
  open: boolean;
  closeDrawer: (refreshList: boolean) => void;
  type: 'new' | 'edit' | 'details';
  isLoading: boolean;
  isError: boolean;
  btnIsLoading: boolean;
  isBtnDisabled: boolean;
  onSubmit: () => any;
  tabs: TabBarItem[];
}

export const AllInclusiveDrawer = ({
  open,
  closeDrawer,
  type,
  isLoading,
  isError,
  btnIsLoading,
  isBtnDisabled,
  onSubmit,
  tabs,
}: AllInclusiveDrawerProps) => {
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
    if (formEdited) {
      setShowWarningModal(true);
    } else {
      //   setSelectedProductDetails(null);
      closeDrawer(false);
    }
  };

  const headingText = useMemo(() => {
    switch (type) {
      case 'new':
        return 'Add New';
      case 'edit':
        return 'Edit Item';
      case 'details':
        return 'View Item';
      default:
        return '-';
    }
  }, [type]);

  return (
    <Drawer
      open={open}
      onClose={onCloseDrawer}
      anchor="right"
      PaperProps={{
        sx: { width: '35%' },
      }}
    >
      <div
        style={{
          backgroundColor: theme.drawer.header,
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          padding: 20,
        }}
      >
        <span
          style={{
            color: theme.text.primary,
            fontSize: 20,
            ...theme.fontConfig.bold,
          }}
        >
          {headingText}
        </span>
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
      </div>
      {isLoading ? (
        <LoadingSpinner customStyle={{ flex: 1 }} size={'large'} />
      ) : isError ? (
        <span
          style={{
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            ...theme.fontConfig.regular,
          }}
        >
          Something went wrong!
        </span>
      ) : (
        <AllInclusiveDrawerForm
          btnIsLoading={btnIsLoading}
          isBtnDisabled={isBtnDisabled}
          onSubmit={onSubmit}
          tabs={tabs}
        />
      )}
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
  );
};
