import React, { useContext } from 'react';
import './message-bots.scss';
import { CustomHeader } from '@zonofi/seller-design-system';
import { MessageBotsList } from '@zonofi/seller-components';
import { useMessageBots } from './use-message-bots';
import { Button } from '@mui/material';
import { ThemeContext } from '@zonofi/shared';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { getConfigValue } from '@zonofi/common';

export const MessageBots: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const {
    pageNo,
    pageSize,
    setPageNo,
    setPageSize,
    endRecord,
    listBotsAPIResponse,
  } = useMessageBots();

  const createNewBotButton = () => {
    return (
      <Button
        variant="outlined"
        startIcon={<AddCircleOutlineIcon />}
        onClick={() => {
          window.open(
            `https://botbuilder-${
              getConfigValue('APP_ENV') === 'PROD' ? 'prod' : 'qa'
            }.zotok.ai`
          );
        }}
        sx={{
          color: '#33A7E8',
          textTransform: 'none',
          fontFamily: theme.fontConfig.semiBold.fontFamily,
          marginRight: '4px',
          marginLeft: '4px',
          backgroundColor: '#e8f4fb',
          borderColor: 'transparent',
          '&:hover': {
            backgroundColor: '#e0f2fe',
            borderColor: '#33A7E8',
          },
          fontSize: {
            xs: 12, // Default for extra small screens
            sm: 12, // Small screens
            md: 12, // Medium screens
            lg: 14, // Large screens (up to 1440px)
            xl: 16, // Extra large screens (1441px and above)
          },
        }}
      >
        Create New Bot
      </Button>
    );
  };

  return (
    <div className="message-bots">
      <div className="message-bots-header">
        <CustomHeader
          left={['heading']}
          right={['search', 'break', 'other', 'break', 'pagination']}
          heading={{
            text: 'Message Bots',
          }}
          pagination={{
            startRecord: listBotsAPIResponse?.data?.meta?.skip + 1 ?? 0,
            endRecord: endRecord ?? 0,
            totalRecords: listBotsAPIResponse?.data?.meta?.total ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              listBotsAPIResponse?.data?.meta?.total / pageSize
            ),
            pageSize: pageSize,
            setPageSize: setPageSize,
          }}
          extraJSXElements={[createNewBotButton()]}
        />
      </div>
      <MessageBotsList
        isLoading={
          listBotsAPIResponse?.isLoading || listBotsAPIResponse?.isFetching
        }
        data={listBotsAPIResponse?.data}
      />
    </div>
  );
};
