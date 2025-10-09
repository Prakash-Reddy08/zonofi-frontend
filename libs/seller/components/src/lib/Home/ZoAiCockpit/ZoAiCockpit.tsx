import React, { useContext } from 'react';
import {
  ThemeContext,
  SHARED_SVGS,
  CustomSvg,
  SummaryCurrencyValue,
  globalStyles,
  SelectedDateRange,
} from '@zonofi/shared';
import './ZoAiCockpit.scss';
import { useZoAiCockpit } from './hooks/useZoAiCockpit';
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

  const {
    anchorEl,
    kpiDropdownRef,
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
    isFilterOptionsLoading,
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
              svg={SHARED_SVGS.FilterIcon}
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

          <ManageKpiDropdown
            kpiList={kpiList}
            setKpis={modifyKpiList}
            anchor={anchorEl}
            kpiDropdownRef={kpiDropdownRef}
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
          isFilterOptionsLoading={isFilterOptionsLoading}
        />
      )}
      <div className="zo-ai-cockpit">
        {isKpiLoading ? (
          <ZoAiCockpitSkeleton />
        ) : (
          kpiDetailsList?.map((item) => {
            let isCurrency = false;
            let kpi_value = item?.kpi_value;
            if (
              (item &&
                item?.kpi_name?.toLowerCase()?.includes('order value')) ||
              item?.kpi_name
                ?.toLowerCase()
                ?.includes(' sales per salesperson') ||
              item?.kpi_name?.toLowerCase()?.includes('average invoice value')
            ) {
              isCurrency = true;
              kpi_value = kpi_value;
            }
            return (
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
                  {isCurrency ? (
                    <SummaryCurrencyValue
                      value={kpi_value}
                      popupLabel={item?.kpi_name}
                      isRupees={
                        !item?.kpi_name?.toLowerCase()?.includes('order value')
                      }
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
                        )
                      )}
                    </div>
                  )}

                  {item?.comparison_percent ? (
                    <div
                      style={{
                        ...globalStyles.displayFlex,
                        ...globalStyles.mL6,
                        gap: '2px',
                        marginLeft: '0px',
                        lineHeight: '1.4',
                        alignItems: 'end',
                      }}
                    >
                      <img
                        alt="trending-up"
                        src={
                          item?.comparison_percent < 0
                            ? SHARED_SVGS.TrendingDownIcon
                            : SHARED_SVGS.TrendingUpIcon
                        }
                      />

                      <span
                        style={{
                          ...theme.fontConfig.semiBold,
                          color:
                            item?.comparison_percent < 0
                              ? '#DD360C'
                              : '#2ABB7F',
                        }}
                        className="seller-font-size-small"
                      >
                        {' '}
                        {Math.abs(
                          Math.round(
                            (item?.comparison_percent
                              ? item?.comparison_percent
                              : 0 + Number.EPSILON) * 100
                          )
                        )}
                        {'% '}
                      </span>
                    </div>
                  ) : compare ? (
                    <div
                      style={{
                        ...globalStyles.displayFlex,
                        ...globalStyles.mL6,
                      }}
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
                          )
                        )}
                        {'% '}
                      </span>
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })
        )}
        {!isKpiLoading && kpiDetailsList.length < 8 && (
          <div
            className="kpi-summary-card align-center kpi-summary-card-add"
            onClick={handleKpiClick}
          >
            <SHARED_SVGS.AddCircleUnfilled
              color="#33a7e8"
              style={{
                width: '24px',
                height: '24px',
              }}
            />
            <div
              className="add-kpi-text seller-font-size-small"
              style={theme.fontConfig.regular}
            >
              Add KPIs to your Cockpit
            </div>
          </div>
        )}
      </div>
      {compare && (
        <>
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
        </>
      )}
    </div>
  );
};
