import React from 'react';
import { Drawer, InputAdornment, TextField } from '@mui/material';
import { LoadingSpinner, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { Hoverable } from 'react-native-web-hover';
import { COMMS_SVGS } from '@zonofi/communication-components';

interface ChatDrawerProps {
  isOpen: boolean;
  onCloseDrawer: () => any;
  headingText: string;
  subHeadingText: string | any;
  isLoading: boolean;
  renderSectionOne: () => JSX.Element;
  renderSectionTwo: () => JSX.Element;
  showFooter: boolean;
  footerCard: () => JSX.Element;
}

export const ChatDrawer: React.FC<ChatDrawerProps> = ({
  isOpen,
  onCloseDrawer,
  headingText,
  subHeadingText,
  isLoading,
  renderSectionOne,
  renderSectionTwo,
  showFooter,
  footerCard,
}) => {
  const { theme } = React.useContext(ThemeContext);

  return (
    <Drawer
      open={isOpen}
      onClose={onCloseDrawer}
      anchor="right"
      PaperProps={{
        sx: { width: '30%', overflowX: 'hidden', zIndex: 999999 },
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          padding: 20,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
          }}
        >
          <span
            style={{
              color: theme.text.primary,
              fontSize: 22,
              ...theme.fontConfig.bold,
            }}
          >
            {headingText}
          </span>
          <span
            style={{
              color: theme.text.primary,
              fontSize: 12,
              ...theme.fontConfig.regular,
            }}
          >
            {subHeadingText}
          </span>
        </div>
        <Hoverable>
          {({ hovered }) => {
            return (
              <img
                src={
                  hovered ? SHARED_SVGS.HoverActive : SHARED_SVGS.HoverActive
                }
                onClick={() => onCloseDrawer()}
                style={{ cursor: 'pointer' }}
                alt=""
              />
            );
          }}
        </Hoverable>
      </div>
      {isLoading ? (
        <LoadingSpinner customStyle={{ flex: 1 }} size={'large'} />
      ) : (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
            justifyContent: 'space-between',
            flex: 1,
            overflow: 'hidden',
          }}
        >
          {renderSectionOne()}
          <div
            style={{
              flex: 1,
              padding: 20,
              overflow: 'auto',
            }}
          >
            {renderSectionTwo()}
          </div>
          {showFooter ? (
            <div
              style={{
                paddingTop: 10,
                paddingBottom: 10,
                paddingLeft: 20,
                paddingRight: 20,
                boxShadow: 'rgba(0, 0, 0, 0.1) 0px -6px 20px',
              }}
            >
              {footerCard()}
            </div>
          ) : null}
        </div>
      )}
    </Drawer>
  );
};
