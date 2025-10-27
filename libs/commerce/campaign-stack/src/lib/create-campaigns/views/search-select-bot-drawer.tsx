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
}) => {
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
          <div className="message-bots-list-name" onClick={() => {}}>
            <span
              className={`message-bots-list-name${
                item?.isPlatForm ? '' : '-link'
              } primary-font-regular`}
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
          <Hoverable>
            {(hovered) => (
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenter,
                  gap: 8,
                  height: 24,
                  width: 73,
                  ...(hovered ? { backgroundColor: '#EBF6FD' } : {}),
                }}
                onClick={() => {
                  onChange('selectedBot', {
                    botName: item?.name,
                    status: item?.settings?.whatsApp?.isEnabled,
                    triggers: startConditionDescription,
                  });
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
            left={['heading']}
            right={['search', 'other', 'break', 'pagination']}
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
          />
          {listBotsAPIResponse?.isUninitialized ||
          listBotsAPIResponse?.isFetching ||
          listBotsAPIResponse?.isLoading ? (
            <TableSkeleton columnCount={5} />
          ) : !isEmpty(listBotsAPIResponse?.data) ? (
            <div className="message-bots-list">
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
      </div>
    </DrawerWrapperNew>
  );
};
