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
  onSearch: (searchKey: string) => any;
  listOptions: any[];
  renderItemCard: (item: any) => JSX.Element;
  showFooter: boolean;
  footerCard: () => JSX.Element;
}

export const ChatDrawer: React.FC<ChatDrawerProps> = ({
  isOpen,
  onCloseDrawer,
  headingText,
  subHeadingText,
  isLoading,
  onSearch,
  listOptions,
  renderItemCard,
  showFooter,
  footerCard,
}) => {
  const { theme } = React.useContext(ThemeContext);

  console.log('listOptions: ', listOptions);
  console.log('renderItemCard: ', renderItemCard);

  return (
    <Drawer
      open={isOpen}
      onClose={onCloseDrawer}
      anchor="right"
      PaperProps={{
        sx: { width: '25%', overflowX: 'hidden', zIndex: 999999 },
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
          }}
        >
          <TextField
            id="chat-action-outlined-basic"
            label="Search"
            placeholder="Search SKU, Product Name"
            variant="outlined"
            onChange={(e) => onSearch(e?.target?.value)}
            style={{
              marginLeft: 20,
              marginRight: 20,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
            inputProps={{
              style: { fontSize: 13 },
            }}
            InputLabelProps={{ style: { fontSize: 13 } }}
            InputProps={{
              sx: { borderRadius: '10px' },
              startAdornment: (
                <InputAdornment position="start">
                  <COMMS_SVGS.Search />
                </InputAdornment>
              ),
            }}
          />
          <div
            style={{
              flex: 1,
              padding: 20,
            }}
          >
            {listOptions?.map((item) => {
              return renderItemCard(item);
            })}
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
              {footerCard}
            </div>
          ) : null}
        </div>
      )}
    </Drawer>
  );
};
