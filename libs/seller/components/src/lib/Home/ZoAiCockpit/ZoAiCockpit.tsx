import React, { useContext, useRef, useState } from 'react';
import {
  ThemeContext,
  SelectedReportDate,
  SHARED_SVGS,
  CustomSvg,
  CustomPopUp,
  SummaryCurrencyValue,
  globalStyles,
  ChartSkeleton,
} from '@zonofi/shared';
import './ZoAiCockpit.scss';
import { useZoAiCockpit } from './hooks/useZoAiCockpit';
import { KpiList } from '../KpiList/KpiList';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { ZoAiCockpitSkeleton } from './hooks/ZoAiCockpitSkeleton';
import { DashboardAppliedFilters } from '../DashboardAppliedFilters/DashboardAppliedFilters';

interface ZoAICockpitProps {
  selectedDate: SelectedReportDate;
  compare: boolean;
}

export const ZoAICockpit: React.FC<ZoAICockpitProps> = ({
  selectedDate,
  compare,
}) => {
  const { theme } = useContext(ThemeContext);
  const ZoAICockpitRef = useRef(null);

  const {
    kpiDetailsList,
    kpiList,
    modifyKpiList,
    isKpiLoading,
    setOpenManageCockpit,
    openManageCockpit,
    appliedFiltersData,
    fetchDashboardFiltersApi,
    dashboardFiltersData,
    updateDashboardFiltersApi,
    filtersEdit,
    setFiltersEdit,
    filtersOpen,
    setAppliedFiltersData,
  } = useZoAiCockpit({ selectedDate, compare });

  return (
    <div className="zo-ai-cockpit-root">
      <div className="zo-ai-cockpit-header">
        <div
          className="zo-ai-cockpit-heading"
          style={theme.fontConfig.semiBold}
        >
          ZoAI Cockpit
        </div>
        <div className="zo-ai-cockpit-filters">
          <div
            className={
              filtersEdit ? 'filter-selection-active' : 'filter-selection'
            }
            onClick={() => {
              setFiltersEdit(!filtersEdit);
            }}
          >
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

          <CustomPopUp
            popupRef={ZoAICockpitRef}
            icon={
              <div className="report-drop-down select-kpi">
                <div className="select-kpi-right-container">
                  <img src={SHARED_SVGS.KPIIcon} alt="" />
                  <span
                    className="select-kpi-label"
                    style={theme.fontConfig.regular}
                  >
                    Manage KPIs
                  </span>
                </div>
                <img
                  alt=""
                  width="12px"
                  height="6px"
                  style={{ position: 'absolute', right: '12px' }}
                  src={
                    openManageCockpit
                      ? SHARED_SVGS.UpIcon
                      : SHARED_SVGS.DownIcon
                  }
                />
              </div>
            }
            open={openManageCockpit}
            event="click"
            onOpen={() => setOpenManageCockpit(true)}
            onClose={() => setOpenManageCockpit(false)}
            arrow={false}
            color={theme.primary}
            position={['bottom left']}
            containerStyles={{ borderRadius: 10 }}
            content={<KpiList kpiList={kpiList} setKpis={modifyKpiList} />}
          />
        </div>
      </div>
      {(filtersOpen || filtersEdit) && (
        <DashboardAppliedFilters
          appliedFiltersData={appliedFiltersData}
          fetchDashboardFiltersApi={fetchDashboardFiltersApi}
          dashboardFiltersData={dashboardFiltersData}
          updateDashboardFiltersApi={updateDashboardFiltersApi}
          filtersEdit={filtersEdit}
          setAppliedFiltersData={setAppliedFiltersData}
        />
      )}
      <div className="zo-ai-cockpit">
        {isKpiLoading ? (
          <ZoAiCockpitSkeleton />
        ) : (
          kpiDetailsList?.map((item) => (
            <div
              className="kpi-summary-card"
              style={{ backgroundColor: item?.color_code }}
            >
              <div
                className="kpi-summary-card-header"
                style={theme.fontConfig.regular}
              >
                {item?.kpi_name}
              </div>

              <div className="kpi-summary-card-content">
                {(item && item?.kpi_name?.includes('Order Value')) ||
                item?.kpi_name?.includes(' Sales per Salesperson') ? (
                  <SummaryCurrencyValue
                    value={item?.kpi_value}
                    popupLabel={item?.kpi_name}
                  />
                ) : (
                  <div
                    style={{
                      ...theme.fontConfig.semiBold,
                      ...globalStyles.font20,
                    }}
                  >
                    {Math.abs(
                      Math.round(
                        (item?.kpi_value
                          ? item?.kpi_value
                          : 0 + Number.EPSILON) * 100
                      ) / 100
                    )}
                  </div>
                )}

                <div
                  style={{ ...globalStyles.displayFlex, ...globalStyles.mL6 }}
                >
                  <img
                    alt="trending-up"
                    src={
                      item?.isAbs
                        ? SHARED_SVGS.TrendingDownIcon
                        : SHARED_SVGS.TrendingUpIcon
                    }
                    style={{ marginRight: '4px' }}
                  />

                  <span>
                    <span
                      style={{
                        ...theme.fontConfig.semiBold,
                        ...globalStyles.font12,
                        color: item?.isAbs ? '#DD360C' : '#3FC227',
                      }}
                    >
                      {' '}
                      {Math.abs(
                        Math.round(
                          (item?.comparison_percent
                            ? item?.comparison_percent
                            : 0 + Number.EPSILON) * 100
                        ) / 100
                      )}
                      {'% '}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
        {!isKpiLoading && kpiDetailsList.length < 8 && (
          <div className="kpi-summary-card align-center">
            <div
              className="add-kpi-button"
              onClick={() => {
                setOpenManageCockpit(true);
              }}
            >
              <div
                className="add-kpi-button-text"
                style={theme.fontConfig.bold}
              >
                +
              </div>
            </div>
            <div className="add-kpi-text" style={theme.fontConfig.regular}>
              Add KPIs to your Cockpit
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
