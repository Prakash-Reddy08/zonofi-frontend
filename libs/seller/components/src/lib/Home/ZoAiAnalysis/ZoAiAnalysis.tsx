import React from 'react';
import { KpiDetailsResponse } from '@zonofi/seller-rtk-store';
import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import { ZoAiAnalysisSkeleton } from './ZoaiAnalysisSkeleton';
import './ZoAiAnalysis.scss';
import { EmptyViewNew } from '../../../../../../shared/src/lib/empty-view-new/empty-view-new';

interface ZoAiAnalysisProps {
  kpiDetailsList: KpiDetailsResponse[];
  isKpiLoading?: boolean;
}

export const ZoAiAnalysis: React.FC<ZoAiAnalysisProps> = ({
  kpiDetailsList,
  isKpiLoading,
}) => {
  return isKpiLoading || kpiDetailsList?.length > 0 ? (
    <div className="zoai-analysis">
      <div className="zoai-analysis-heading">
        <SHARED_SVGS.ZoeyIconComponent />
        <span className="primary-font-semibold">ZoAI Analysis</span>
      </div>
      <div className="zoai-analysis-content">
        {isKpiLoading ? (
          <ZoAiAnalysisSkeleton />
        ) : (
          kpiDetailsList?.length > 0 &&
          kpiDetailsList.map((item) => (
            <span
              key={item?.kpi_description}
              className="zoai-analysis-content-text primary-font-regular"
            >
              {item?.comparison_percent > 0
                ? '↗️'
                : item?.comparison_percent === 0
                  ? '➡️'
                  : '↘️'}{' '}
              &nbsp;
              {item?.kpi_description}
            </span>
          ))
        )}
      </div>
    </div>
  ) : (
    <div className="zoai-analysis-empty">
      <div className="zoai-analysis-heading">
        <SHARED_SVGS.ZoeyIconComponent />
        <span className="primary-font-semibold">ZoAI Analysis</span>
      </div>
      <EmptyViewNew
        imageUrl={SHARED_PNGS.ZoaiAnalysis}
        heading="Add KPIs to your Cockpit to monitor critical business metrics like sales performance, top customers, and payment cycles"
        text="ZoAI analyzes your order-to-cash data to generate smart recommendations, detect patterns, and suggest actions for sales, collections, and growth"
        textContainerStyles={{
          width: '700px',
          textAlign: 'center',
        }}
      />
    </div>
  );
};
