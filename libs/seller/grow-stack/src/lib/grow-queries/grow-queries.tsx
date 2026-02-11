import React from 'react';
import { useGrowQueries } from './hooks/use-grow-queries';
import './grow-queries.scss';
import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import { QueryTypeCardSkeleton } from '../query-type-card-skeleton/query-type-card-skeleton';
import { isEmpty } from 'lodash';

const SAFE_ICON_REGEX = /^[a-z0-9-]+$/;

export function getSafeIcon(icon: string) {
  if (!icon) return 'question';

  return SAFE_ICON_REGEX.test(icon) ? icon : 'question';
}

export const GrowQueries: React.FC = () => {
  const { isFetching, metrics, queryAnalysisList, viewThreadsForQueryType } =
    useGrowQueries();

  return (
    <div className="grow-queries">
      {/* <div className="grow-queries-metrics">
        <div className="grow-queries-metrics-header">
          <span className="grow-queries-metrics-header-left primary-font-semibold seller-font-size-medium">
            Query Metrics
          </span>
          <span className="grow-queries-metrics-header-right primary-font-regular seller-font-size-small">
            Last Updated 3Hrs Ago
          </span>
        </div>
        <div className="grow-queries-metrics-body">
          {metrics?.map((metric) => {
            return (
              <div className="grow-queries-metrics-body-item">
                <span className="grow-queries-metrics-body-item-title primary-font-semibold seller-font-size-small">
                  {metric?.title}
                </span>
                <div className="grow-queries-metrics-body-item-content">
                  <span className="grow-queries-metrics-body-item-content-count primary-font-bold">
                    {metric?.value}
                  </span>
                  <span className="grow-queries-metrics-body-item-content-increment primary-font-semibold seller-font-size-small">
                    {`${metric?.isIncrement ? '+' : '-'}${metric?.percentage}`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div> */}
      <div className="grow-queries-analysis">
        <div className="grow-queries-analysis-header">
          <span className="grow-queries-analysis-header-text primary-font-semibold seller-font-size-medium">
            Semantic Query Analysis
          </span>
        </div>
        {!isFetching && isEmpty(queryAnalysisList) ? (
          <div className="grow-queries-analysis-empty">
            <img
              src={SHARED_PNGS.NoQueriesImage}
              alt="No Queries"
              className="grow-queries-analysis-empty-image"
            />
            <span className="grow-queries-analysis-empty-text primary-font-regular seller-font-size-regular">
              No data to show
            </span>
          </div>
        ) : (
          <div className="grow-queries-analysis-content">
            {isFetching
              ? Array.from({ length: 9 }).map((_, index) => (
                  <QueryTypeCardSkeleton key={index} />
                ))
              : queryAnalysisList?.map((item) => (
                  <div className="grow-queries-analysis-content-item">
                    <div className="grow-queries-analysis-content-item-body">
                      <div className="grow-queries-analysis-content-item-body-header">
                        <div
                          className="analysis-icon"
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
                        <div className="grow-queries-analysis-content-item-body-header-right">
                          <span className="analysis-chip threads-count primary-font-semibold seller-font-size-mini">{`@ ${item?.noOfThreads} THREADS`}</span>
                          {/* <RepliedStatusChip isReplied={item?.replied} /> */}
                        </div>
                      </div>
                      <span className="grow-queries-analysis-content-item-body-title primary-font-semibold seller-font-size-medium">
                        {item?.queryType}
                      </span>
                      <span className="grow-queries-analysis-content-item-body-text primary-font-regular seller-font-size-regular">
                        {item?.description}
                      </span>
                      <div className="latest-threads">
                        <div className="latest-threads-header">
                          <span className="latest-threads-header-text primary-font-bold seller-font-size-small">
                            Latest Threads
                          </span>
                          <div className="latest-threads-header-separator" />
                        </div>
                        {item?.threads?.map((thread) => (
                          <div className="latest-threads-item">
                            <span className="latest-threads-item-icon"></span>
                            <span className="latest-threads-item-text">
                              <span className="latest-threads-item-text-name primary-font-semibold seller-font-size-regular">
                                {`${thread?.name}:`}
                              </span>
                              <span className="latest-threads-item-text-msg primary-font-regular seller-font-size-regular">
                                {thread?.msg}
                              </span>
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div
                      className="grow-queries-analysis-content-item-btn"
                      onClick={() => {
                        viewThreadsForQueryType(item?.queryType);
                      }}
                    >
                      <span className="grow-queries-analysis-content-item-btn-text primary-font-semibold seller-font-size-regular">{`View All ${item?.noOfThreads} Thread${item?.noOfThreads > 0 ? 's' : ''}`}</span>
                      <SHARED_SVGS.RightArrowComp width={20} height={20} />
                    </div>
                  </div>
                ))}
          </div>
        )}
      </div>
    </div>
  );
};
