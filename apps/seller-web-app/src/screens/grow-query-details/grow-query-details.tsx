import React from 'react';
import './grow-query-details.scss';
import { useGrowQueryDetails } from './hooks/use-grow-query-details';
import { Avatar, SHARED_SVGS } from '@zonofi/shared';
import {
  ConversationThreadCardSkeleton,
  getSafeIcon,
} from '@zonofi/grow-stack';
import { ConversationView } from '../conversation/conversation-view';

export const GrowQueryDetails: React.FC = () => {
  const {
    analysisRef,
    conversationPagination,
    conversationThreadsList,
    isFetchingConversationThreads,
    isFetchingQueryTypes,
    leftRef,
    navigateBack,
    onConversationThreadClick,
    onQueryClick,
    selectedConversationId,
    selectedQueryType,
    startResize,
    queryAnalysisList,
    queryPagination,
  } = useGrowQueryDetails();

  return (
    <div className="grow-query-details">
      <div className="grow-query-details-left" ref={leftRef}>
        <div className="query-analysis" ref={analysisRef}>
          <div className="query-analysis-header">
            <div className="query-analysis-header-left">
              <img
                src={SHARED_SVGS.ToggleOpen}
                alt=""
                className="header-back-icon"
                width={18}
                height={18}
                onClick={navigateBack}
              />
              <span className="query-analysis-header-left-text primary-font-semibold">
                Query Analysis
              </span>
              <span className="query-analysis-header-left-count primary-font-regular">
                {queryPagination?.total}
              </span>
            </div>
            {/* <span className="query-analysis-header-right primary-font-regular">
              Updated 3Hrs ago
            </span> */}
          </div>
          {/* <div className="query-analysis-filter">
            {queryFilters?.map((filter) => (
              <span
                className={`query-analysis-filter-chip primary-font-regular ${filter?.isActive ? 'active' : ''}`}
                key={filter?.id}
              >
                {filter?.name}
              </span>
            ))}
          </div> */}
          <div className="query-analysis-body">
            {isFetchingQueryTypes
              ? Array.from({ length: 20 }).map((_, index) => (
                  <ConversationThreadCardSkeleton key={index} />
                ))
              : queryAnalysisList?.map((item, index) => {
                  return (
                    <div
                      className={`query-analysis-body-item ${selectedQueryType === item?.queryType ? 'selected' : ''}`}
                      key={index}
                      onClick={() => {
                        onQueryClick(item?.queryType);
                      }}
                    >
                      <div
                        className="query-analysis-body-item-left"
                        style={{
                          backgroundColor: `${item?.iconColor || '#9CA3AF'}1f`,
                        }}
                      >
                        <i
                          className={`fa-solid fa-${getSafeIcon(item?.icon)} seller-font-size-heading`}
                          style={{
                            color: item?.iconColor || '#9CA3AF',
                          }}
                          aria-hidden
                        />
                      </div>
                      <div className="query-analysis-body-item-right">
                        <div className="query-analysis-body-item-right-text">
                          <span className="query-analysis-body-item-right-text-title primary-font-semibold seller-font-size-regular">
                            {item?.queryType}
                          </span>
                          <span className="query-analysis-body-item-right-text-description primary-font-regular seller-font-size-small">
                            {item?.description}
                          </span>
                        </div>
                        <div className="query-analysis-body-item-right-chips">
                          <span className="query-analysis-body-item-right-chips-item threads-count primary-font-semibold">
                            {`@ ${item?.noOfThreads} Threads`}
                          </span>
                          {/* <RepliedStatusChip isReplied={item?.replied} />  */}
                        </div>
                      </div>
                    </div>
                  );
                })}
          </div>
        </div>
        <div
          className="grow-query-details-left-separator"
          onMouseDown={(e) => startResize(e, analysisRef)}
        />
        <div className="grow-threads">
          <div className="grow-threads-header">
            <div className="grow-threads-header-left">
              <span className="grow-threads-header-left-text primary-font-semibold">
                Threads
              </span>
              <span className="grow-threads-header-left-count primary-font-regular">
                {conversationPagination?.total}
              </span>
            </div>
          </div>
          {/* <div className="grow-threads-filter">
            {threadFilters?.map((filter) => (
              <span
                className={`grow-threads-filter-chip primary-font-regular ${filter?.isActive ? 'active' : ''}`}
                key={filter?.id}
              >
                {filter?.name}
              </span>
            ))}
          </div> */}
          <div className="grow-threads-body">
            {}
            {isFetchingConversationThreads || isFetchingQueryTypes
              ? Array.from({ length: 20 }).map((_, index) => (
                  <ConversationThreadCardSkeleton key={index} />
                ))
              : conversationThreadsList?.map((item, index) => {
                  return (
                    <div
                      className={`grow-threads-body-item ${selectedConversationId === item?.conversationId ? 'selected' : ''}`}
                      key={index}
                      onClick={() => {
                        onConversationThreadClick(item);
                      }}
                    >
                      <div className="grow-threads-body-item-left">
                        <Avatar title={item?.channelName} />
                      </div>
                      <div className="grow-threads-body-item-right">
                        <div className="grow-threads-body-item-right-text">
                          <span className="grow-threads-body-item-right-text-title primary-font-semibold seller-font-size-regular">
                            {item?.channelName}
                          </span>
                          <span className="grow-threads-body-item-right-text-description primary-font-regular seller-font-size-small">
                            {item?.msg}
                          </span>
                        </div>
                        {/* <div className="grow-threads-body-item-right-chips">
                       <span className="grow-threads-body-item-right-chips-time primary-font-regular">
                        {item?.time}
                      </span> 
                      <RepliedStatusChip isReplied={item?.replied} /> 
                    </div> */}
                      </div>
                    </div>
                  );
                })}
          </div>
        </div>
      </div>
      <div
        className="grow-query-details-separator"
        onMouseDown={(e) => startResize(e, leftRef)}
      />
      <div className="grow-query-details-right">
        <ConversationView setDetailsDrawer={() => {}} />
      </div>
    </div>
  );
};
