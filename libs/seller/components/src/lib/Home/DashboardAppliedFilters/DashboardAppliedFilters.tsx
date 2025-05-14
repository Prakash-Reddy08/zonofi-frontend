import React, { useContext, useMemo } from 'react';
import { useDashboardAppliedFilters } from './hooks/useDashboardAppliedFilters';
import { CustomPopUp, ThemeContext } from '@zonofi/shared';
import { SHARED_SVGS } from '@zonofi/shared';
import './DashboardAppliedFilters.scss';

import {
  DashboardAppliedFilter,
  DashboardFilterEnum,
  AppliedFilterItem,
  DashboardAppliedFiltersEnum,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { toTitleCase } from '../helpers';
import { TailSpin } from 'react-loader-spinner';

interface DashboardAppliedFiltersFiltersProps {
  appliedFiltersData: DashboardAppliedFilter[];
  fetchDashboardFiltersApi: (dashboardFilterEnum: DashboardFilterEnum) => void;
  dashboardFiltersData: AppliedFilterItem[];
  updateDashboardFiltersApi: any;
  filtersEdit: boolean;
  setAppliedFiltersData?: any;
  isFilterOptionsLoading?: boolean;
}

export const DashboardAppliedFilters: React.FC<
  DashboardAppliedFiltersFiltersProps
> = ({
  appliedFiltersData,
  fetchDashboardFiltersApi,
  dashboardFiltersData,
  updateDashboardFiltersApi,
  filtersEdit,
  setAppliedFiltersData,
  isFilterOptionsLoading,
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

  const updateFilterList = useMemo(() => {
    if (appliedFiltersData?.length === 0) {
      // No filters applied, show state, category, product
      return [
        DashboardAppliedFiltersEnum.STATE,
        DashboardAppliedFiltersEnum.CATEGORY,
        DashboardAppliedFiltersEnum.PRODUCT,
      ];
    } else if (
      appliedFiltersData.some(
        (filter) =>
          filter?.name === DashboardAppliedFiltersEnum.STATE &&
          filter?.options.length > 0
      ) &&
      !appliedFiltersData.some(
        (filter) =>
          filter?.name === DashboardAppliedFiltersEnum.DISTRICT &&
          filter?.options.length > 0
      )
    ) {
      // If 'state' is applied but not 'district'
      return [
        DashboardAppliedFiltersEnum.STATE,
        DashboardAppliedFiltersEnum.DISTRICT,
        DashboardAppliedFiltersEnum.CATEGORY,
        DashboardAppliedFiltersEnum.PRODUCT,
      ];
    } else if (
      appliedFiltersData.some(
        (filter) =>
          filter?.name === DashboardAppliedFiltersEnum.STATE &&
          filter?.options.length > 0
      ) &&
      appliedFiltersData.some(
        (filter) =>
          filter?.name === DashboardAppliedFiltersEnum.DISTRICT &&
          filter?.options.length > 0
      )
    ) {
      // If both 'state' and 'district' are applied
      return [
        DashboardAppliedFiltersEnum.STATE,
        DashboardAppliedFiltersEnum.DISTRICT,
        DashboardAppliedFiltersEnum.PINCODE,
        DashboardAppliedFiltersEnum.CATEGORY,
        DashboardAppliedFiltersEnum.PRODUCT,
      ];
    }
    // Default case if none of the conditions match
    return [
      DashboardAppliedFiltersEnum.STATE,
      DashboardAppliedFiltersEnum.CATEGORY,
      DashboardAppliedFiltersEnum.PRODUCT,
    ];
  }, [appliedFiltersData]);

  // React.useEffect(() => {
  //   if (filtersEdit) {
  //     inputRef.current?.focus();
  //     setOpenFilters(true);
  //   }
  // }, [filtersEdit]);

  const getDashBoardFilterBy = (
    segmentAnalysis: DashboardAppliedFiltersEnum
  ) => {
    const options = getAppliedSegmentData(segmentAnalysis)?.options;

    console.log('options: ', options);

    return (
      <div className="dashboard-filters-by">
        <div className="top-container">
          {options && options?.length !== 0 && (
            <div className="top-container-list">
              {options?.map((option) => (
                <div className="top-container-item">
                  <div
                    className="top-container-item-text"
                    style={theme.fontConfig.regular}
                  >
                    {option?.name?.length > 14
                      ? `${option?.name?.slice(0, 14)}...`
                      : option?.name}
                  </div>
                  <div
                    className="top-container-item-cross"
                    style={{ ...theme.fontConfig.regular }}
                    onClick={(e) => {
                      e.stopPropagation();
                      const newOptions = options?.filter(
                        (y) => y?.id !== option?.id
                      );

                      updateDashboardFiltersApi({
                        data: {
                          name: segmentAnalysis,
                          options: newOptions,
                        },
                        clearFilter: false,
                      });
                      setOpenFilters(false);
                      setSelectedFilter(undefined);
                    }}
                  >
                    <img
                      src={SHARED_SVGS?.Default}
                      alt="close Icon"
                      width={22}
                      height={22}
                      style={{ marginTop: 5 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          <input
            ref={inputRef}
            value={segmentInput}
            onChange={(e) => {
              setSegmentInput(e.target.value);
            }}
            style={theme.fontConfig.regular}
            placeholder={`Add Filter...`}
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
            {isFilterOptionsLoading && (
              <span>
                <TailSpin
                  height={18}
                  width={18}
                  wrapperStyle={{
                    padding: '10px',
                  }}
                />
              </span>
            )}
            {selectedSegmentList?.length === 0 && (
              <span className="primary-font-regular seller-font-size-small">
                Not data found
              </span>
            )}
            {selectedSegmentList
              ?.filter((y) => !options?.map((x) => x?.id)?.includes(y?.id))
              ?.map((x) => (
                <div
                  className="content-container-list-item"
                  onClick={(e) => {
                    e.stopPropagation();
                    const updateOptions = options ? [...options, x] : [x];
                    console.log(updateOptions, 'returns the NewOptions');
                    updateDashboardFiltersApi({
                      data: {
                        name: segmentAnalysis,
                        options: updateOptions,
                      },
                      clearFilter: false,
                    });
                    setOpenFilters(false);
                    setSelectedFilter(undefined);
                  }}
                >
                  <div
                    className="content-container-list-item-text"
                    style={theme.fontConfig.regular}
                  >
                    {x?.name?.length > 17
                      ? `${x?.name?.slice(0, 17)}...`
                      : x?.name}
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
          <div className="dashboard-filters-list-header seller-font-size-regular primary-font-semibold">
            Filter by
          </div>
          <div className="dashboard-filters-list-container">
            {updateFilterList?.map((item) => (
              <div
                className="dashboard-filters-list-item"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedFilter(item);
                  setSegmentInput('');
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
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }
  };

  return (
    <div
      className="dashboard-applied-filters-root"
      style={{ borderColor: filtersEdit ? '#32A7E8' : '#F1F2F4' }}
    >
      {appliedFiltersList?.map((item) => (
        <div className="dashboard-applied-filter-item">
          <div
            className="dashboard-applied-filter-item-header"
            style={theme.fontConfig.regular}
          >
            {toTitleCase(item?.name)}
          </div>
          <div className="dashboard-applied-filter-vr-line" />
          {item?.options?.map((x) => (
            <>
              <div
                className="dashboard-applied-filter-content-item"
                style={{ gap: 3 }}
              >
                <div
                  className="dashboard-applied-filter-content-item-text"
                  style={theme.fontConfig.regular}
                >
                  {x?.name}
                </div>
                <div
                  className="filter-close-item"
                  style={{ ...theme.fontConfig.regular, marginLeft: 0 }}
                  onClick={() => {
                    const newOptions = item?.options?.filter(
                      (y) => y?.id !== x?.id
                    );

                    updateDashboardFiltersApi({
                      data: {
                        name: item?.name,
                        options: newOptions,
                      },
                      clearFilter: false,
                    });
                  }}
                >
                  <img
                    src={SHARED_SVGS?.Default}
                    alt="close Icon"
                    width={20}
                    height={20}
                    style={{ marginTop: 5 }}
                  />
                </div>
              </div>
            </>
          ))}
        </div>
      ))}
      {filtersEdit && (
        <div className="dashboard-popup-wrapper" ref={popupRef}>
          <div className="dashboard-popup-trigger">
            <input
              ref={inputRef}
              value={textInput}
              onChange={(e) => {
                setTextInput(e.target.value);
              }}
              style={{ ...theme.fontConfig.regular }}
              placeholder={isAppliedFilters ? '' : 'No Filters'}
              className="dashboard-applied-filter-input"
              onClick={() => {
                setSelectedFilter(undefined);
                setOpenFilters((prev) => !prev);
              }}
            />

            {appliedFiltersData.length > 0 && (
              <button
                style={{
                  color: '#DD360C',
                  fontSize: '12px',
                  fontFamily: 'Segoe-UI-SemiBold',
                }}
                onClick={() => updateDashboardFiltersApi({ clearFilter: true })}
              >
                Clear Filter
              </button>
            )}
          </div>
          {openFilters && (
            <div className="dashboard-popup-content">{renderFiltersList()}</div>
          )}
        </div>
      )}
    </div>
  );
};
