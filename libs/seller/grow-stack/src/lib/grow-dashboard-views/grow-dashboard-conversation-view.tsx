import React, { useCallback } from 'react';
import { GrowDashboardGroupContainer } from '../grow-dashboard-group-container/grow-dashboard-group-container';
import { useGrowDashboardView } from '../hooks/use-grow-dashboard-view';
import {
  LoadingSpinner,
  AgGridTable,
  SHARED_SVGS,
  globalStyles,
  LightTooltip,
} from '@zonofi/shared';
import { GrowDashboardCustomerCard } from '../grow-dashboard-customer-card/grow-dashboard-customer-card';
import { GrowFilters } from '../grow-filters/grow-filters';
import { useGetConversationList } from '../grow-customer-conversations/hooks/get-conversation-list';
import { useGrowDashboardDrawers } from '../hooks/use-grow-dashboard-drawers';
import { conversationsConfig } from '../configs/conversations-config';
import {
  ConversationStatusGroup,
  EpochScreenType,
  ScreenNameEnums,
  dispatch,
  updateEpochTimeWithScreen,
} from '@zonofi/seller-rtk-store';
import { findTagType, StatusClassMap, StatusDisplayMap } from '../helpers';
import { camelCase, kebabCase, startCase } from 'lodash';
import { TagsIcon } from '../grow-customer-conversations/constants';
import './grow-dashboard-conversation-view.scss';
import moment from 'moment';
import { GetString, ZoCustomerDetails, ZoSpinner } from '@zonofi/zo-components';
import { AppliedSiftFilterView } from '@zonofi/seller-design-system';

interface GrowDashboardConversationViewProps {
  id: string;
  setToastState?: React.Dispatch<
    React.SetStateAction<{
      isOpen: boolean;
      message: string;
      type: 'success' | 'failure';
    }>
  >;
  isListView: boolean;
}
export const GrowDashboardConversationView: React.FC<
  GrowDashboardConversationViewProps
> = ({ id, isListView }) => {
  const { getGroupAPIResponse, appliedFilters, setAppliedFilters } =
    useGrowDashboardView({
      funnelId: id,
    });

  const {
    conversationsData,
    loadMoreData,
    hasMoreData,
    isLoading,
    statusMap,
    openCalender,
    setOpenCalender,
    updatePreferences,
    dateRange,
    goToDetails,
  } = useGetConversationList({ isListView, appliedFilters });

  const { setAddGroupDrawerData, setWorkFlowDrawerData } =
    useGrowDashboardDrawers({
      funnelId: id,
    });

  const getChip = (text: string, emoji: string, fontSize: string) => {
    return (
      <div className="group-workflow-chip">
        <span className="emoji-char" style={{ fontSize: fontSize }}>
          {emoji}
        </span>
        <GetString
          text={text}
          fontSize={fontSize}
          style={{ width: 'max-content', maxWidth: '110px' }}
        />
      </div>
    );
  };

  const getColumnData = () => {
    return conversationsData?.length > 0
      ? conversationsData?.map((item, index) => {
          const statusClassName = kebabCase(item.status)?.toLowerCase();

          const getTags = (offset: number, count: number) => {
            return item?.metadata?.tags?.slice(offset, count)?.map((x, idx) => {
              const tagKey = findTagType(x);
              return (
                <div
                  className={`conversation-tags-${tagKey} primary-font-semibold seller-font-size-small`}
                  key={idx}
                >
                  {TagsIcon[tagKey]} {startCase(camelCase(x))}
                </div>
              );
            });
          };

          const getTeamMember = (offset: number, count: number) => {
            return item?.metadata?.assignedTo
              ?.slice(offset, count)
              ?.map((x, idx) => {
                return (
                  <div
                    style={{
                      gap: 8,
                      ...globalStyles.displayFlex,
                      ...globalStyles.alignItemsCenter,
                    }}
                  >
                    <SHARED_SVGS.UserFilledComponent />
                    <GetString text={x?.teamMemberName} fontColor="#595959" />
                  </div>
                );
              });
          };
          return {
            companyName: {
              groupKey: item?.customerId,
              groupLabel: (count: number) => ``,
              value: (
                <ZoCustomerDetails
                  customer={{
                    id: item?.customerId,
                    companyName:
                      item?.customerName && item?.customerName?.length > 26 ? (
                        <LightTooltip
                          title={item?.customerName ?? '-'}
                          placement="bottom"
                        >
                          <GetString
                            text={
                              item?.customerName?.length > 26
                                ? `${item?.customerName?.slice(0, 26)}...`
                                : (item?.customerName ?? '-')
                            }
                            fontColor="#262626"
                          />
                        </LightTooltip>
                      ) : (
                        (item?.customerName ?? '-')
                      ),
                    customerName: '',
                    mobileNumber: '',
                    address: '',
                    invitationNotSent: false,
                    invitationSent: false,
                    newEntry: false,
                    isLocked: item?.customerId === item?.chatId,
                  }}
                  index={index}
                  onClick={() => {
                    !(item?.customerId === item?.chatId) &&
                      goToDetails(item?.customerId);
                  }}
                />
              ),
            },
            date: moment(item?.createdAt).format('DD/MM/YYYY, hh:mm A'),
            conversation: (
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenter,
                  gap: 8,
                }}
              >
                <img src={SHARED_SVGS.MessageIcon} />
                {item?.lastMessage && item?.lastMessage?.length > 80 ? (
                  <LightTooltip
                    title={item?.lastMessage ?? '-'}
                    placement="bottom"
                  >
                    <GetString
                      text={`${item?.lastMessage?.slice(0, 80)}...`}
                      fontColor="#454545"
                    />
                  </LightTooltip>
                ) : (
                  <GetString
                    text={item?.lastMessage ?? '-'}
                    fontColor={'#454545'}
                  />
                )}
              </div>
            ),
            status: {
              groupKey: item?.status,
              groupLabel: (count: number) => `${count} Customers`,
              value: (
                <div
                  className={`status-details ${statusClassName} primary-font-regular seller-font-size-small`}
                >
                  <div className={`marker ${statusClassName}`} />
                  {StatusDisplayMap[item?.status]}
                </div>
              ),
            },
            tags: (
              <div className="grow-dashboard-customer-conversation-right-bottom">
                {getTags(0, 1)}
                {item?.metadata?.tags && item?.metadata?.tags?.length > 1 && (
                  <LightTooltip
                    title={
                      <div style={{ gap: 8 }}>
                        {getTags(1, item?.metadata?.tags?.length)}
                      </div>
                    }
                    placement="bottom"
                  >
                    <GetString
                      text={` +${item?.metadata?.tags?.length - 1}`}
                      fontColor="#002E73"
                      style={{
                        backgroundColor: '#F0F0F0',
                        padding: 8,
                        borderRadius: 4,
                        cursor: 'pointer',
                      }}
                    />
                  </LightTooltip>
                )}
              </div>
            ),
            assignedTo: {
              groupKey: item?.metadata?.assignedTo ?? '',
              groupLabel: (count: number) => `${count} Customers`,
              value: (
                <div className="grow-dashboard-customer-conversation-right-bottom">
                  {getTeamMember(0, 1)}
                  {item?.metadata?.assignedTo &&
                    item?.metadata?.assignedTo?.length > 1 && (
                      <LightTooltip
                        title={
                          <div style={{ gap: 8 }}>
                            {getTeamMember(
                              1,
                              item?.metadata?.assignedTo?.length
                            )}
                          </div>
                        }
                        placement="bottom"
                      >
                        <GetString
                          text={` +${item?.metadata?.assignedTo?.length - 1}`}
                          fontColor="#002E73"
                          style={{
                            backgroundColor: '#F0F0F0',
                            padding: 8,
                            borderRadius: 4,
                            cursor: 'pointer',
                          }}
                        />
                      </LightTooltip>
                    )}
                </div>
              ),
            },
            groups: {
              groupLabel: (count: number) => `${count} Customers`,
              groupKey: '',
              value: <div />,
            },
          };
        })
      : [];
  };

  return (
    <>
      <GrowFilters
        statuses={
          getGroupAPIResponse?.data?.data?.available_filters?.statuses || []
        }
        teamMembers={
          getGroupAPIResponse?.data?.data?.available_filters?.team_members || []
        }
        tags={getGroupAPIResponse?.data?.data?.available_filters?.tags || []}
        onAddGroup={() => {
          setAddGroupDrawerData({
            open: true,
            id: id,
          });
        }}
        onEditWorkflow={() => {
          setWorkFlowDrawerData({
            open: true,
            id,
          });
        }}
        fromConversation={true}
        appliedFilters={appliedFilters}
        setAppliedFilters={setAppliedFilters}
        calendar={{
          dateSelectionRange: dateRange,
          setDateSelectionRange: (val) => {
            dispatch(
              updateEpochTimeWithScreen({
                startDate: val?.startDate,
                endDate: val?.endDate,
                screen: EpochScreenType.GROW_CONVERSATION_LIST,
              })
            );
            updatePreferences({
              dateRange: {
                startDate: val.startDate.toString(),
                endDate: val.endDate.toString(),
              },
              pageNo: 1,
            });
          },
          open: openCalender,
          setOpen: setOpenCalender,
        }}
      />

      <AppliedSiftFilterView
        epochScreenType={EpochScreenType.GROW_CONVERSATION_LIST}
        preferenceScreenEnum={ScreenNameEnums.GROW_CONVERSATION_LIST}
      />
      <div className="grow-dashboard-conversation-table-view">
        <AgGridTable
          columnConfig={conversationsConfig}
          data={getColumnData()}
          groupRows={appliedFilters?.groupById === 'default' ? false : true}
          columnType={
            appliedFilters?.groupById === 'default'
              ? undefined
              : appliedFilters?.groupById
          }
          customCellStyles={{
            fontSize: 14,
            color: '#595959',
          }}
        />
        {isLoading ? (
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexColAlCenterJcCenter,
            }}
          >
            <ZoSpinner size="small" />
          </div>
        ) : hasMoreData ? (
          <button
            type="button"
            onClick={loadMoreData}
            className="load-more-button seller-font-size-regular primary-font-semibold"
          >
            Load More
          </button>
        ) : null}
      </div>

      {/* {
        isListView ? (
          <div className="campaign-screen-container-view">
            <AgGridTable 
              columnConfig={conversationsConfig}
              data={getColumnData()}
              groupRows={false}
              columnType={''}
            />
          </div>
        ) : (
          <div className="grow-dashboard-categories-container">
          {items.map((data, index) => (
            <GrowDashboardGroupContainer
              key={data.id}
              id={data.id}
              categoryName={data?.name}
              emoji={data?.icon}
              index={index}
              onLoadMore={loadMoreGroupMembers}
              isAutomatedGroup={data?.group_type === 'automatic'}
            >
              {getGroupAPIResponse?.isFetching ||
              groupMetadata[data.id]?.isLoading ? (
                <LoadingSpinner size={'small'} />
              ) : (
                <>
                  {(groupMembersData[data.id] || [])?.map((data, index) => (
                    <GrowDashboardCustomerCard
                      key={data.id}
                      data={data}
                      index={index}
                    />
                  ))}
                  {(groupMembersData[data.id] || []).length > 0 &&
                    groupMetadata[data.id]?.pageNo <
                      (groupMetadata[data.id]?.totalPages || 0) && (
                      <div
                        className="grow-dashboard-load-more-btn"
                        onClick={() => loadMoreGroupMembers(data.id)}
                      >
                        {groupMetadata[data.id]?.isFetchingNew ? (
                          <LoadingSpinner size={'small'} />
                        ) : (
                          'Load more... (20 remaining)'
                        )}
                      </div>
                    )}
                </>
              )}
            </GrowDashboardGroupContainer>
          ))}
        </div>
        )
      } */}
    </>
  );
};
