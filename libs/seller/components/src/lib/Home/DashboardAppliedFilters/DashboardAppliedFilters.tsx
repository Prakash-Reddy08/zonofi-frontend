import React, { useContext, useState } from 'react';

import { useDashboardAppliedFilters } from './hooks/useDashboardAppliedFilters';

import './DashboardAppliedFilters.scss';
import { CustomPopUp, ThemeContext } from '@zonofi/shared';
import {
  DashboardAppliedFilter,
  DashboardFilterEnum,
  DashboardFilterData,
  DashboardAppliedFiltersEnum,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';

interface DashboardAppliedFiltersFiltersProps {
  appliedFiltersData: DashboardAppliedFilter[];
  fetchDashboardFiltersApi: (dashboardFilterEnum: DashboardFilterEnum) => void;
  dashboardFiltersData: DashboardFilterData[];
  updateDashboardFiltersApi: (data: DashboardAppliedFilter) => void;
}

export const DashboardAppliedFilters: React.FC<
  DashboardAppliedFiltersFiltersProps
> = ({
  appliedFiltersData,
  fetchDashboardFiltersApi,
  dashboardFiltersData,
  updateDashboardFiltersApi,
}) => {
  const { theme } = useContext(ThemeContext);
  const {
    textInput,
    setTextInput,
    inputRef,
    popupRef,
    isAppliedFilters,
    appliedFiltersList,
    openFilters,
    setOpenFilters,
    selectedFilter,
    setSelectedFilter,
    filterList,
    getAppliedSegmentData,
    segmentInput,
    setSegmentInput,
    selectedSegmentList,
    getFilterHeaderText,
  } = useDashboardAppliedFilters({ appliedFiltersData, dashboardFiltersData });

  const getDashBoardFilterBy = (
    segmentAnalysis: DashboardAppliedFiltersEnum
  ) => {
    return (
      <div className="dashboard-filters-by">
        <div className="top-container">
          <div className='top-container-list'>
          {getAppliedSegmentData(segmentAnalysis)?.options?.map((option) => (
            <div className="top-container-item">
              <div
                className="top-container-item-text"
                style={theme.fontConfig.regular}
              >
                {option}
              </div>
            </div>
          ))}
          </div>
     
          <input
            ref={inputRef}
            value={segmentInput}
            onChange={(e) => {
              setSegmentInput(e.target.value);
            }}
            style={theme.fontConfig.regular}
            placeholder={`Search Filter...`}
            className="top-container-input"
          />
        </div>
        <div className="content-container">
          <div
            className="content-container-header"
            style={theme.fontConfig.semiBold}
          >
            {getFilterHeaderText(segmentAnalysis)}
          </div>
          <div className="content-container-list">
            {selectedSegmentList?.map((x) => (
              <div
                className="content-container-list-item"
                onClick={() => {
                  updateDashboardFiltersApi({
                    name: segmentAnalysis,
                    options: [x?.id],
                  });
                }}
              >
                <div
                  className="content-container-list-item-text"
                  style={theme.fontConfig.regular}
                >
                  {x?.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderFiltersList = () => {
    if (!_.isUndefined(selectedFilter)) {
      return getDashBoardFilterBy(selectedFilter);
    } else {
      return (
        <div className="dashboard-filters-list">
          <div
            className="dashboard-filters-list-header"
            style={theme.fontConfig.semiBold}
          >
            Filter by
          </div>
          <div className="dashboard-filters-list-container">
            {filterList?.map((item) => (
              <div
                className="dashboard-filters-list-item"
                onClick={() => {
                  setSelectedFilter(item);
                  fetchDashboardFiltersApi(
                    DashboardAppliedFiltersEnum.PRODUCT === item
                      ? DashboardFilterEnum.SKU
                      : (item as any)
                  );
                }}
              >
                <div
                  className="dashboard-filters-list-item-text"
                  style={theme.fontConfig.regular}
                >
                  {item}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }
  };

  return (
    <div className="dashboard-applied-filters-root">
      {appliedFiltersList?.map((item) => (
        <div className="dashboard-applied-filter-item">
          <div
            className="dashboard-applied-filter-item-header"
            style={theme.fontConfig.regular}
          >
            {item?.name}
          </div>
          {item?.options?.slice(0, 2)?.map((x) => (
            <>
              <div className="dashboard-applied-filter-vr-line" />
              <div className="dashboard-applied-filter-content-item">
                <div
                  className="dashboard-applied-filter-content-item-text"
                  style={theme.fontConfig.regular}
                >
                  {x}
                </div>
              </div>
            </>
          ))}
        </div>
      ))}
      <CustomPopUp
        popupRef={popupRef}
        icon={
          <input
            ref={inputRef}
            value={textInput}
            onChange={(e) => {
              setTextInput(e.target.value);
            }}
            style={theme.fontConfig.regular}
            placeholder={isAppliedFilters ? '' : 'No Filters'}
            className="dashboard-applied-filter-input"
          />
        }
        open={openFilters}
        event="click"
        onOpen={() => setOpenFilters(true)}
        onClose={() => {
          setSelectedFilter(undefined);
          setOpenFilters(false);
        }}
        arrow={false}
        color={theme.primary}
        position={['bottom center']}
        containerStyles={{ borderRadius: 10 }}
        content={renderFiltersList()}
      />
    </div>
  );
};
