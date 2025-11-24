import {
  CustomSvg,
  SHARED_SVGS,
  SelectedDateRange,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { useSegmentAnalysis } from './hooks/useSegmentAnalysis';
import { SegmentAnalysisCard } from '../SegmentAnalysisCard/SegmentAnalysisCard';
import { DashboardAppliedFilters } from '../DashboardAppliedFilters/DashboardAppliedFilters';
import './SegmentAnalysis.scss';
import { Box, Button, ButtonGroup } from '@mui/material';
import { styled } from '@mui/material/styles';
import { ZoSelect } from '@zonofi/zo-components';
import { capitalize } from 'lodash';
interface SegmentAnalysisProps {
  selectedDate: SelectedDateRange;
  compare: boolean;
}

const MemoizedSegmentAnalysisCard = React.memo(
  SegmentAnalysisCard,
  (oldProps, newProps) => {
    return JSON.stringify(oldProps) === JSON.stringify(newProps);
  }
);
interface ToggleOption {
  value: string;
  label: string;
}

interface ToggleSwitchProps {
  options?: ToggleOption[];
  defaultValue?: string;
  onChange?: (value: string) => void;
}

const StyledButtonGroup = styled(ButtonGroup)(({ theme }) => ({
  borderRadius: '50px',
  overflow: 'hidden',
  boxShadow: 'none',
  border: 'none',
  backgroundColor: '#F5F5F5',
  padding: '4px',
  '& .MuiButton-root': {
    border: 'none !important',
    borderRadius: '50px',
    textTransform: 'none',
    transition: 'all 0.3s ease',
    '&:hover': {
      border: 'none !important',
    },
  },
}));

const StyledButton = styled(Button)<{ selected?: boolean }>(({ selected }) => ({
  fontFamily: 'segoe-ui-vf',
  backgroundColor: selected ? '#32a7e8' : 'transparent',
  color: selected ? '#FFFFFF' : '#595959',
  '&:hover': {
    backgroundColor: selected ? '#32a7e8' : 'transparent',
    color: selected ? '#FFFFFF' : '#000000',
  },
}));

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  options,
  defaultValue,
  onChange,
}) => {
  const [selectedValue, setSelectedValue] = useState<string>(defaultValue);

  const handleChange = (value: string) => {
    setSelectedValue(value);
    onChange?.(value);
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
      <StyledButtonGroup
        variant="contained"
        disableElevation
        className="primary-font-regular"
      >
        {options.map((option) => (
          <StyledButton
            key={option.value}
            selected={selectedValue === option.value}
            onClick={() => handleChange(option.value)}
          >
            {option.label}
          </StyledButton>
        ))}
      </StyledButtonGroup>
    </Box>
  );
};
export const SegmentAnalysis: React.FC<SegmentAnalysisProps> = ({
  selectedDate,
  compare,
}) => {
  const { theme } = useContext(ThemeContext);

  const {
    fetchSegmentAnalysis,
    segmentAnalysisData,
    metric,
    setMetric,
    setComboView,
    comboView,
    appliedFiltersData,
    fetchDashboardFiltersApi,
    dashboardFiltersData,
    updateDashboardFiltersApi,
    filtersEdit,
    setFiltersEdit,
    setAppliedFiltersData,
    isFilterOptionsLoading,
    setDefaultDrillDown,
    setTransactionType,
    transactionType,
    dropDownOptions,
  } = useSegmentAnalysis({ selectedDate, compare });

  return (
    <div className="segment-analysis-root">
      <div className="segment-analysis-header">
        <div
          className="segment-analysis-heading seller-font-size-heading"
          style={theme.fontConfig.semiBold}
        >
          <div className="segment-analysis-heading-text">
            Segment Analysis by
          </div>
          {/* <ToggleSwitch
            options={[
              {
                value: 'order',
                label: 'Order',
              },
              {
                value: 'invoice',
                label: 'Invoice',
              },
            ]}
            defaultValue={'order'}
            onChange={(val) => {
              setTransactionType(val as any);
            }}
          /> */}
          <ZoSelect
            options={dropDownOptions}
            value={transactionType}
            onSelectValue={(val) => {
              setTransactionType(val as any);
            }}
            placeholder={'Select'}
            renderValue={(val) => {
              return (
                <div className="primary-font-regular">{capitalize(val)}</div>
              );
            }}
            customZoContainerStyle={{
              width: 'max-content',
            }}
            selectInputStyle={{
              textDecoration: 'underline',
              fontWeight: '600 !important',
              fontSize: '20px !important',
              display: 'flex !important',
              paddingLeft: '6px',
              paddingBottom: '12px',
              alignItems: 'center',
            }}
            customInputStyle={
              {
                '& .MuiOutlinedInput-notchedOutline': {
                  border: 'none',
                },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  border: 'none',
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  border: 'none',
                },
              } as any
            }
          />
        </div>
        <div className="segment-analysis-filters">
          <div
            className={
              filtersEdit ? 'filter-selection-active' : 'filter-selection'
            }
            onClick={() => {
              setFiltersEdit(!filtersEdit);
            }}
          >
            <CustomSvg
              svg={SHARED_SVGS.FilterIcon}
              colors={{
                fill: '#6A6A6A',
              }}
              height={20}
              width={20}
            />
            <div
              className="filter-selection-heading seller-font-size-regular"
              style={theme.fontConfig.regular}
            >
              Filter
            </div>
          </div>

          {/* <div className="segment-analysis-metric-container">
            <div
              className={`${
                metric === Metric.VALUE
                  ? 'segment-analysis-metric-button-active'
                  : 'segment-analysis-metric-button'
              } border-left`}
              onClick={() => {
                setMetric(Metric.VALUE);
              }}
            >
              <div
                className="segment-analysis-metric-button-text"
                style={theme.fontConfig.regular}
              >
                Value
              </div>
            </div>
            <div
              className={`${
                metric === Metric.VOLUME
                  ? 'segment-analysis-metric-button-active'
                  : 'segment-analysis-metric-button'
              } border-right`}
              onClick={() => {
                setMetric(Metric.VOLUME);
              }}
            >
              <div
                className="segment-analysis-metric-button-text"
                style={theme.fontConfig.regular}
              >
                Volume
              </div>
            </div>
          </div> */}
        </div>
      </div>
      {filtersEdit && (
        <DashboardAppliedFilters
          appliedFiltersData={appliedFiltersData}
          fetchDashboardFiltersApi={fetchDashboardFiltersApi}
          dashboardFiltersData={dashboardFiltersData}
          updateDashboardFiltersApi={updateDashboardFiltersApi}
          filtersEdit={filtersEdit}
          setAppliedFiltersData={setAppliedFiltersData}
          isFilterOptionsLoading={isFilterOptionsLoading}
        />
      )}
      <div className="segment-analysis-content">
        {segmentAnalysisData?.map((data, index) => (
          <MemoizedSegmentAnalysisCard
            {...data}
            fetchSegmentAnalysis={fetchSegmentAnalysis}
            chartIndex={index}
            selectedDate={selectedDate}
            appliedFiltersData={appliedFiltersData}
            metric={metric}
            compare={compare}
            transactionType={transactionType}
          />
        ))}
      </div>
    </div>
  );
};
