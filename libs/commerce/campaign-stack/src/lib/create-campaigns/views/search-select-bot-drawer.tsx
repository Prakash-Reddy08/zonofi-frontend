import React from 'react';
import { Typography } from '@mui/material';
import { CustomHeader, EmptyView } from '@zonofi/seller-design-system';
import { ListMessageBotsResponse } from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  EmptyViewNew,
  Hoverable,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  Tooltip,
  globalStyles,
} from '@zonofi/shared';
import { DrawerWrapperNew, GetString, ZoButton } from '@zonofi/zo-components';
import { isEmpty } from 'lodash';
import './search-select-bot-drawer.scss';

interface SearchSelectBotDrawerProps {
  drawerOpen: boolean;
  onClose: () => void;
  pageNo: number;
  setPageNo: React.Dispatch<React.SetStateAction<number>>;
  pageSize: any;
  setPageSize: React.Dispatch<any>;
  endRecord: number;
  listBotsAPIResponse: any;
  handleKeyEnter: () => void;
  onCancelSearch: () => void;
  columns: any;
  onChange: (key: string, val: any) => void;
  campaignName: string;
}

export const SearchSelectBotDrawer: React.FC<SearchSelectBotDrawerProps> = ({
  drawerOpen,
  onClose,
  listBotsAPIResponse,
  pageNo,
  setPageNo,
  pageSize,
  setPageSize,
  endRecord,
  handleKeyEnter,
  onCancelSearch,
  columns,
  onChange,
  campaignName,
}) => {
  const renderColseIcon = () => (
    <div
      className="create-campaign-drawer-header-coin-close-btn"
      style={{ ...globalStyles.mR14 }}
    >
      <SHARED_SVGS.CrossIconComponent
        onClick={() => onClose()}
        style={{ width: '16px', height: '16px', cursor: 'pointer' }}
      />
    </div>
  );

  const getData = (data: ListMessageBotsResponse) => {
    return data?.data?.map((item) => {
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

      const startConditionDescription =
        item?.settings.whatsApp?.startConditionDescription || '';
      const isLong = startConditionDescription.length > 20;
      const displayText = isLong
        ? startConditionDescription.slice(0, 20) + '...'
        : startConditionDescription;

      const DefaultTag = ({ intent }: { intent: string }) => {
        return (
          <div>
            <span className="message-bots-list-default-tag seller-font-size-mini">
              {intent}
            </span>
          </div>
        );
      };

      return {
        botName: (
          <div
            className="message-bots-list-name"
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
            }}
            onClick={() => {}}
          >
            <img
              src={SHARED_SVGS.BotIcon}
              style={{ ...globalStyles.mR3, ...globalStyles.mT3 }}
            />
            <span
              className={`message-bots-list-name${
                item?.isPlatForm ? '' : '-link'
              } primary-font-regular`}
              style={{ ...globalStyles.font14 }}
            >
              {item?.name}
            </span>{' '}
            {item?.intent && <DefaultTag intent={item?.intent} />}
          </div>
        ),
        trigger: (
          <Tooltip
            title={isLong ? startConditionDescription : ''}
            disableHoverListener={!isLong}
            arrow
          >
            <Typography
              variant="body2"
              noWrap
              sx={{
                maxWidth: 200,
                cursor: isLong ? 'pointer' : 'default',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {displayText}
            </Typography>
          </Tooltip>
        ),
        status: <div>{getStatusTag(item?.settings?.whatsApp?.isEnabled)}</div>,
        action: (
          <Hoverable style={{ justifySelf: 'flex-end' }}>
            {(hovered) => (
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenter,
                  gap: 8,
                  height: 24,
                  padding: '0px 4px',
                  borderRadius: 2,
                  ...(hovered ? { backgroundColor: '#EBF6FD' } : {}),
                }}
                onClick={() => {
                  onChange('selectedBot', {
                    botName: item?.name,
                    status: item?.settings?.whatsApp?.isEnabled,
                    triggers: startConditionDescription,
                    botId: item?.id,
                  });
                  onClose();
                }}
              >
                <SHARED_SVGS.plusIconComponent height={16} width={16} />
                <GetString
                  text="Select"
                  fontColor="#57B7EC"
                  fontSize="12px"
                  fontStyle="semibold"
                />
              </div>
            )}
          </Hoverable>
        ),
      };
    });
  };

  return (
    <DrawerWrapperNew
      width="auto"
      open={drawerOpen}
      onClose={onClose}
      variant="default"
    >
      <div className="search-select-bot-drawer">
        <div
          style={{
            height: 60,
            backgroundColor: '#fff',
            display: 'flex',
            alignItems: 'center',
            paddingLeft: 16,
            paddingRight: 16,
          }}
        >
          <CustomHeader
            left={['other', 'heading']}
            right={['search', 'other', 'break', 'pagination']}
            heading={{
              text: `Assign Bot to “${campaignName}”`,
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
              renderSearchCard: () => <div />,
              onCancelSearch: onCancelSearch,
              searchData: [],
              showSearchCard: false,
              isLoading: false,
              showEnterIcon: true,
              placeholderText: 'Search by Bot Name',
            }}
            extraJSXElements={[renderColseIcon()]}
          />
        </div>
        {listBotsAPIResponse?.isUninitialized ||
        listBotsAPIResponse?.isFetching ||
        listBotsAPIResponse?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : !isEmpty(listBotsAPIResponse?.data) ? (
          <div
            className="message-bots-list"
            style={{
              margin: '12px 16px',
              border: '1px solid #D9D9D9',
              borderRadius: 12,
            }}
          >
            {listBotsAPIResponse?.isLoading ||
            listBotsAPIResponse?.isFetching ? (
              <TableSkeleton columnCount={5} />
            ) : listBotsAPIResponse?.data?.data?.length === 0 ? (
              <EmptyView
                header="No records found"
                image={SHARED_SVGS.InfoIcon}
                subHeader={<>No bots found</>}
              />
            ) : (
              <AllInclusiveTable
                columns={columns}
                data={getData(listBotsAPIResponse?.data) || []}
              />
            )}
          </div>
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
          />
        )}
      </div>
    </DrawerWrapperNew>
  );
};
