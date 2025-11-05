import React, { useContext } from 'react';
import './message-bots.scss';
import { CustomHeader } from '@zonofi/seller-design-system';
import { MessageBotsList } from '../message-bots-list/message-bots-list';
import { useMessageBots } from './use-message-bots';
import { Button } from '@mui/material';

import {
  ALL_ROUTES,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
  ToastNew,
} from '@zonofi/shared';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { ZoButton } from '@zonofi/zo-components';
import { isEmpty } from 'lodash';
import { useNavigate } from 'react-router-dom';
import {
  dispatch,
  updateActionToastDataVisibility,
} from '@zonofi/seller-rtk-store';

export const MessageBots: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const {
    pageNo,
    pageSize,
    setPageNo,
    setPageSize,
    endRecord,
    listBotsAPIResponse,
    onCreateNewBot,
    deleteMessageBot,
    tabs,
    selectedTab,
    setSelectedTab,
    handleKeyEnter,
    onCancelSearch,
    actionToastData,
  } = useMessageBots();

  const navigate = useNavigate();

  const createNewBotButton = () => {
    return (
      <Button
        variant="outlined"
        startIcon={<AddCircleOutlineIcon />}
        onClick={onCreateNewBot}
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
          left={['newTabs']}
          right={['search', 'other', 'break', 'pagination']}
          heading={{
            text: 'Message Bots',
          }}
          tabs={{
            setSelectedTab: setSelectedTab,
            selectedTab: selectedTab,
            tabContent: tabs,
            tabButtonContainerStyles: {
              paddingLeft: 0,
              marginLeft: 0,
              paddingBottom: 0,
            },
            tabTextStyle: {
              fontSize: '16px',
              lineHeight: '22px',
            },
            tabButtonStyle: {
              minWidth: '195px',
              height: '58px',
            },
            tabHeight: 58,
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
          search={{
            handleKeyEnter: handleKeyEnter,
            renderSearchCard: () => null,
            onCancelSearch: onCancelSearch,
            searchData: [],
            showSearchCard: false,
            isLoading: false,
            showEnterIcon: true,
            placeholderText: 'Search by Customer Name, Customer Code',
          }}
          extraJSXElements={[
            <div
              className="bot-more-action"
              onClick={() => {
                navigate(ALL_ROUTES.BOTLIBRARY?.path);
              }}
            >
              <img
                src={SHARED_SVGS?.flowBotIcon}
                alt="botIcon"
                width={20}
                height={20}
              />
              <span className="bot-more-action-text primary-font-regular">
                Flows Library
              </span>
            </div>,
            <div className="custom-header-break" />,
            createNewBotButton(),
          ]}
        />
      </div>
      {listBotsAPIResponse?.isUninitialized ||
      listBotsAPIResponse?.isFetching ||
      listBotsAPIResponse?.isLoading ? (
        <TableSkeleton columnCount={5} />
      ) : !isEmpty(listBotsAPIResponse?.data) ? (
        <MessageBotsList
          isLoading={
            listBotsAPIResponse?.isLoading || listBotsAPIResponse?.isFetching
          }
          data={listBotsAPIResponse?.data}
          deleteMessageBot={deleteMessageBot}
          selectedTab={selectedTab}
        />
      ) : (
        <EmptyViewNew
          imageUrl={SHARED_PNGS.NoBotsImage}
          heading={'No Bots Availble'}
          text={
            'You haven’t added any bots yet. Bots automate communication flows like order updates, payment reminders, and issue handling'
          }
          textContainerStyles={{
            width: '570px',
          }}
          button={
            <ZoButton
              onClick={() => {
                onCreateNewBot();
              }}
              label={'Create New Bot'}
              startIcon={
                <img src={SHARED_SVGS.IconPlus} width={20} height={20} />
              }
              style={{
                width: '160px',
                color: '#ffffff',
                fontSize: '14px',
              }}
            />
          }
        />
      )}

      {actionToastData.visibility && (
        <ToastNew
          open={actionToastData.visibility}
          type={actionToastData.type}
          onClose={() => dispatch(updateActionToastDataVisibility(false))}
          message={actionToastData.title}
        />
      )}
    </div>
  );
};
