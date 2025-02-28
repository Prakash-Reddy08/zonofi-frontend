import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  ThemeContext,
  SHARED_SVGS,
  CustomSvg,
  CustomPopUp,
  SummaryCurrencyValue,
  globalStyles,
  ChartSkeleton,
  SelectedDateRange,
} from '@zonofi/shared';
import './ZoAiCockpit.scss';
import { useZoAiCockpit } from './hooks/useZoAiCockpit';
import { KpiList } from '../KpiList/KpiList';
import { ZoAiCockpitSkeleton } from './hooks/ZoAiCockpitSkeleton';
import { DashboardAppliedFilters } from '../DashboardAppliedFilters/DashboardAppliedFilters';
import { ZoAiAnalysis } from '../ZoAiAnalysis/ZoAiAnalysis';
import { ManageKpiDropdown } from './components/manage-kpi-dropdown';

interface ZoAICockpitProps {
  selectedDate: SelectedDateRange;
  compare: boolean;
}

export const ZoAICockpit: React.FC<ZoAICockpitProps> = ({
  selectedDate,
  compare,
}) => {
  const { theme } = useContext(ThemeContext);
  const ZoAICockpitRef = useRef(null);

  const {
    anchorEl,
    open,
    kpiDetailsList,
    kpiList,
    modifyKpiList,
    isKpiLoading,
    handleKpiClick,
    handleKpiClose,
    setOpenManageCockpit,
    openManageCockpit,
    appliedFiltersData,
    fetchDashboardFiltersApi,
    dashboardFiltersData,
    updateDashboardFiltersApi,
    filtersEdit,
    setFiltersEdit,
    setAppliedFiltersData,
    onToggleFilter,
  } = useZoAiCockpit({ selectedDate, compare });

  return (
    <div className="zo-ai-cockpit-root">
      <div className="zo-ai-cockpit-header">
        <div
          className="zo-ai-cockpit-heading seller-font-size-heading"
          style={theme.fontConfig.semiBold}
        >
          ZoAI Cockpit
        </div>
        <div className="zo-ai-cockpit-filters">
          <div
            className={
              filtersEdit ? 'filter-selection-active' : 'filter-selection'
            }
            onClick={onToggleFilter}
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
              className="filter-selection-heading  seller-font-size-regular"
              style={theme.fontConfig.regular}
            >
              Filter
            </div>
          </div>

          {/* <CustomPopUp
            popupRef={ZoAICockpitRef}
            icon={
              <div className="report-drop-down select-kpi">
                <div className="select-kpi-right-container">
                  <img src={SHARED_SVGS.KPIIcon} alt="" />
                  <span
                    className="select-kpi-label seller-font-size-regular"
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
          /> */}
          <ManageKpiDropdown
            kpiList={kpiList}
            setKpis={modifyKpiList}
            anchor={anchorEl}
            open={open}
            handleClose={handleKpiClose}
            handleClick={handleKpiClick}
          />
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
                className="kpi-summary-card-header seller-font-size-regular"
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
                    }}
                    className="seller-font-size-heading-large"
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

                {item?.comparison_percent ? (
                  <div
                    style={{ ...globalStyles.displayFlex, ...globalStyles.mL6 }}
                  >
                    <img
                      alt="trending-up"
                      src={
                        item?.comparison_percent < 0
                          ? SHARED_SVGS.TrendingDownIcon
                          : SHARED_SVGS.TrendingUpIcon
                      }
                      style={{ marginRight: '4px' }}
                    />

                    <span
                      style={{
                        ...theme.fontConfig.semiBold,
                        color:
                          item?.comparison_percent < 0 ? '#DD360C' : '#3FC227',
                      }}
                      className="seller-font-size-small"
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
                  </div>
                ) : (
                  <div
                    style={{ ...globalStyles.displayFlex, ...globalStyles.mL6 }}
                  >
                    <span
                      style={{
                        ...theme.fontConfig.semiBold,
                        color: item?.isAbs ? '#DD360C' : '#3FC227',
                      }}
                      className="seller-font-size-small"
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
                  </div>
                )}
              </div>
            </div>
          ))
        )}
        {!isKpiLoading && kpiDetailsList.length < 8 && (
          <div
            className="kpi-summary-card align-center kpi-summary-card-add"
            onClick={handleKpiClick}
          >
            <div className="add-kpi-button">
              <div
                className="add-kpi-button-text"
                style={theme.fontConfig.bold}
              >
                +
              </div>
            </div>
            <div
              className="add-kpi-text seller-font-size-small"
              style={theme.fontConfig.regular}
            >
              Add KPIs to your Cockpit
            </div>
          </div>
        )}
      </div>
      <div
        style={{
          flex: '1 1 0',
          borderTop: '1px solid #D9D9D9',
        }}
      ></div>
      <ZoAiAnalysis
        kpiDetailsList={kpiDetailsList}
        isKpiLoading={isKpiLoading}
      />
    </div>
  );
};
