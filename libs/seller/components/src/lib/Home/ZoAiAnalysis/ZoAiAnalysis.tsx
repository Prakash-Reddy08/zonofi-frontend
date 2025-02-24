import { KpiDetailsResponse } from '@zonofi/seller-rtk-store';
import React, { useEffect } from 'react';
import './ZoAiAnalysis.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoAiAnalysisSkeleton } from './ZoaiAnalysisSkeleton';

interface ZoAiAnalysisProps {
  kpiDetailsList: KpiDetailsResponse[];
  isKpiLoading?: boolean;
}

export const ZoAiAnalysis: React.FC<ZoAiAnalysisProps> = ({
  kpiDetailsList,
  isKpiLoading,
}) => {
  return (
    <div className="zoai-analysis">
      <div className="zoai-analysis-heading">
        <SHARED_SVGS.ZoeyIconComponent />
        <span className="primary-font-semibold">ZoAI Analysis</span>
      </div>
      <div className="zoai-analysis-content">
        {isKpiLoading ? (
          <ZoAiAnalysisSkeleton />
        ) : kpiDetailsList?.length > 0 ? (
          kpiDetailsList?.map((item) => {
            return (
              <div>
                <span className="zoai-analysis-content-text primary-font-regular">
                  {item?.comparison_percent > 0
                    ? '↗️'
                    : item?.comparison_percent === 0
                    ? '➡️'
                    : '↘️'} &nbsp;
                  {item?.kpi_description}
                </span>
              </div>
            );
          })
        ) : (
          <div className="zoai-analysis-content-text primary-font-regular">
            No data available to analyze
          </div>
        )}
      </div>
    </div>
  );
};
