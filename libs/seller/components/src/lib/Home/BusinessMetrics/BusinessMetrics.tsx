import React, { useContext } from 'react';
import './BusinessMetrics.scss';
import {
  ThemeContext,
  SelectedReportDate,
  SHARED_SVGS,
  CustomSvg,
} from '@zonofi/shared';
import { useBusinessMetrics } from './hooks/useBusinessMatrics';
import { BusinessMetricsCard } from '../BusinessMetricCard/BusinessMetricCard';

interface BusinessMetricsProps {
  selectedDate: SelectedReportDate;
  compare: boolean;
}

export const BusinessMetrics: React.FC<BusinessMetricsProps> = ({
  selectedDate,
  compare,
}) => {
  const { theme } = useContext(ThemeContext);
  const businesMetricsData = useBusinessMetrics({
    selectedDate,
    compare,
  });

  return (
    <div className="business-metrics-root">
      <div className="business-metrics-header">
        <div
          className="business-metrics-heading"
          style={theme.fontConfig.semiBold}
        >
          Business Summary
        </div>
        <div className="metrics-filters">
          <div className="week-selection-filter">
            <div className="week-selection-check" />
            <div
              className="week-selection-text"
              style={theme.fontConfig.regular}
            >
              This Week
            </div>
          </div>
          <div className="week-selection-filter">
            <div className="week-selection-uncheck" />
            <div
              className="week-selection-text"
              style={theme.fontConfig.regular}
            >
              Last Week
            </div>
          </div>
          <div className="filter-selection">
            <CustomSvg
              svg={SHARED_SVGS.FilterNew}
              colors={{
                fill: '#6A6A6A',
              }}
              height={20}
              width={20}
            />
            <div
              className="filter-selection-heading"
              style={theme.fontConfig.regular}
            >
              Filter
            </div>
          </div>
        </div>
      </div>
      <div className="business-metrics-content">
        {businesMetricsData?.map((data, index) => (
          <BusinessMetricsCard
            metricsData={data}
            selectedDate={selectedDate}
            compare={compare}
            showHr={index === businesMetricsData?.length - 1 ? false : true}
          />
        ))}
      </div>
    </div>
  );
};
