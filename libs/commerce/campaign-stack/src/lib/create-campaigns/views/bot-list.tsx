import { CampaignDataProps } from '@zonofi/seller-rtk-store';
import {
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  globalStyles,
} from '@zonofi/shared';
import _ from 'lodash';
import React from 'react';
import { CreateCampaignEmptyCustomers } from './create-campaign-empty-customers';
import { useBotList } from '../hooks/useBotList';
import { SearchSelectBotDrawer } from './search-select-bot-drawer';
import { GetString } from '@zonofi/zo-components';

interface BotListProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
}
export const BotList: React.FC<BotListProps> = ({ campaignData, onChange }) => {
  const {
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    endRecord,
    listBotsAPIResponse,
    searchSelectBotDrawerOpen,
    setSearchSelectBotDrawerOpen,
    handleKeyEnter,
    onCancelSearch,
    columns,
  } = useBotList();

  const getStatusTag = (status: boolean) => {
    if (!status) {
      return (
        <div className="message-bots-list-status-tag message-bots-list-status-tag-inactive">
          <span className="seller-font-size-small">Inactive</span>
        </div>
      );
    }
    return (
      <div className="message-bots-list-status-tag message-bots-list-status-tag-active">
        <span className="seller-font-size-small">Active</span>
      </div>
    );
  };
  return (
    <>
      {_.isEmpty(campaignData?.selectedBot?.botName) ? (
        <div
          style={{
            border: '1px solid #D9D9D9',
            borderRadius: 8,
            ...globalStyles.mT16,
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenterJcCenter,
            height: 320,
            overflow: 'hidden',
          }}
        >
          <EmptyViewNew
            imageUrl={SHARED_PNGS.BotImage}
            heading={'Choose a bot for this campaign'}
            text={'Select a bot to this campaign'}
            textContainerStyles={{
              width: '380px',
            }}
            button={
              <div
                style={{
                  maxHeight: 32,
                  borderRadius: 4,
                  border: '1px solid #32A7E8',
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenter,
                  padding: '6px 12px',
                  margin: '0px, 4px',
                  cursor: 'pointer',
                }}
                onClick={() => {
                  setSearchSelectBotDrawerOpen(true);
                }}
              >
                <img
                  alt="add-circle"
                  src={SHARED_SVGS.AddCircle}
                  width="20px"
                  height="20px"
                  style={{ marginTop: '2px' }}
                />
                <div
                  style={{
                    color: '#32A7E8',
                    fontSize: 14,
                  }}
                  className="primary-font-bold"
                >
                  &nbsp;&nbsp;Select&nbsp;&nbsp;
                </div>
              </div>
            }
          />
        </div>
      ) : (
        <div
          style={{
            border: '1px solid #D9D9D9',
            borderRadius: 8,
            height: 72,
            overflow: 'hidden',
            padding: '0px 12px',
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenterJcSpaceBetn,
            ...globalStyles.mT16,
          }}
        >
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
            }}
          >
            <div
              style={{
                height: 48,
                width: 48,
                backgroundColor: '#F0F0F0',
                borderRadius: 50,
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenterJcCenter,
                ...globalStyles.mR12,
              }}
            >
              <img
                src={SHARED_SVGS.BotIcon}
                style={{ height: 30, width: 21.5 }}
              />
            </div>
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexColumn,
              }}
            >
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenter,
                }}
              >
                <GetString
                  text={campaignData?.selectedBot?.botName ?? '-'}
                  fontColor="#262626"
                  fontStyle="semibold"
                  style={{ ...globalStyles.mR8 }}
                />
                {getStatusTag(campaignData?.selectedBot?.status ?? false)}
              </div>

              <GetString
                text={campaignData?.selectedBot?.triggers ?? '-'}
                fontColor="#595959"
              />
            </div>
          </div>

          <img
            src={SHARED_SVGS.TrashIcon}
            style={{ height: 16, width: 16, cursor: 'pointer' }}
            onClick={() => {
              onChange('selectedBot', {
                botName: '',
                status: false,
                triggers: '',
                botId: '',
              });
            }}
          />
        </div>
      )}
      <SearchSelectBotDrawer
        drawerOpen={searchSelectBotDrawerOpen}
        onClose={() => {
          setSearchSelectBotDrawerOpen(false);
        }}
        pageNo={pageNo}
        setPageNo={setPageNo}
        pageSize={pageSize}
        setPageSize={setPageSize}
        endRecord={endRecord}
        listBotsAPIResponse={listBotsAPIResponse}
        handleKeyEnter={handleKeyEnter}
        onCancelSearch={onCancelSearch}
        columns={columns}
        onChange={onChange}
        campaignName={campaignData?.campaignName}
      />
    </>
  );
};
