import React, { useContext, useRef, useState } from 'react';
import {
  ThemeContext,
  SelectedReportDate,
  SHARED_SVGS,
  CustomSvg,
  CustomPopUp,
  SummaryCurrencyValue,
  globalStyles,
} from '@zonofi/shared';
import './ZoAiCockpit.scss';
import { useZoAiCockpit } from './hooks/useZoAiCockpit';
import { KpiList } from '../KpiList/KpiList';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';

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
  } = useZoAiCockpit({ selectedDate, compare });

  const kpiDetailsListDummyData = [
    {
      kpi_id: '1',
      kpi_name: 'Avg Order Value',
      kpi_description: 'dwsd',
      kpi_value: 346000000,
      comparision_percent: 454,
      color_code: 'rgb(253, 247, 188, 0.5)',
      isAbs: false,
    },
    {
      kpi_id: '2',
      kpi_name: 'Avg No of Orders/day',
      kpi_description: 'dwsd',
      kpi_value: 346000000,
      comparision_percent: 454,
      color_code: 'rgb(205, 250, 228, 0.5)',
      isAbs: false,
    },
    {
      kpi_id: '3',
      kpi_name: 'Avg No of Orders Pending Invoicing at End of Day',
      kpi_description: 'dwsd',
      kpi_value: 346000000,
      comparision_percent: 454,
      color_code: 'rgb(249, 213, 254,0.5)',
      isAbs: false,
    },
  ];

  const kpiListDummyData = [
    { kpi_id: '1', kpi_name: 'Avg Order Value', pinned: true },
    { kpi_id: '2', kpi_name: 'Avg Num of Orders/ Day', pinned: true },
    {
      kpi_id: '3',
      kpi_name: 'Avg No of Orders pending Invoicing at End of Day',
      pinned: true,
    },
    { kpi_id: '4', kpi_name: 'Avg Items per Order', pinned: false },
    { kpi_id: '5', kpi_name: 'Avg Order to Invoice TAT', pinned: false },
    { kpi_id: '6', kpi_name: '%Monthly Repeat Order', pinned: false },
    { kpi_id: '7', kpi_name: 'Avg % Discount per Invoice', pinned: false },
    { kpi_id: '8', kpi_name: 'Avg Invoice to Payment TAT', pinned: false },
    { kpi_id: '9', kpi_name: 'Avg Monthly Orders per Customer', pinned: false },
    {
      kpi_id: '10',
      kpi_name: 'Total num of Items with any Scheme',
      pinned: false,
    },
    { kpi_id: '11', kpi_name: '% of Invoice paid in time', pinned: false },
  ];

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
            position={['bottom center']}
            containerStyles={{ borderRadius: 10 }}
            content={
              <KpiList kpiList={kpiListDummyData} setKpis={modifyKpiList} />
            }
          />
        </div>
      </div>
      <div className="zo-ai-cockpit">
        {kpiDetailsListDummyData?.map((item) => (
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
              {true ? (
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
                  {item?.kpi_value}
                </div>
              )}

              <div style={{ ...globalStyles.displayFlex, ...globalStyles.mL6 }}>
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
                        (item?.comparision_percent
                          ? item?.comparision_percent
                          : 0 + Number.EPSILON) * 100
                      ) / 100
                    )}
                    {'% '}
                  </span>
                </span>
              </div>
            </div>
          </div>
        ))}
        <div className="kpi-summary-card align-center">
          <div
            className="add-kpi-button"
            onClick={() => {
              setOpenManageCockpit(true);
            }}
          >
            <div className="add-kpi-button-text" style={theme.fontConfig.bold}>
              +
            </div>
          </div>
          <div className="add-kpi-text" style={theme.fontConfig.regular}>
            Add KPIs to your Cockpit
          </div>
        </div>
      </div>
      <div className="zo-ai-analysis">
        <div className="zo-ai-analysis-header">

          <COMMS_SVGS.ZoeyIcon className="zo-ai-analysis-header-icon" />
          <div style={theme.fontConfig.semiBold}>ZoAI Analysis</div>
        </div>
        <div className="zo-ai-analysis-description">
          <div style={theme.fontConfig.regular}>• Avg Order Value</div>
        </div>
      </div>
    </div>
  );
};
