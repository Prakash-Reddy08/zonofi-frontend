import {
  Chips,
  ChipsListItem,
  SHARED_SVGS,
  globalStyles,
  useReactTableCell,
} from '@zonofi/shared';
import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { GetString, ZoDatePicker, ZoSelect } from '@zonofi/zo-components';
import {
  BeatCustomerDetails,
  ColumnConfig,
  BeatPlanScheduleStatus,
  FolderItem,
} from '@zonofi/seller-rtk-store';
import { RootSelect } from '../../root-select/root-scelect';
import { CustomerSelect } from '../../customer-select/customer-select';
import dayjs from 'dayjs';
import _ from 'lodash';

export const useBeatRouteDetails = (
  activePerodic: boolean,
  folders: FolderItem[],
  onBeatChange: (key: string, value: any) => void,
  miscellaneousList: BeatCustomerDetails[],
  beatDetailsList: BeatCustomerDetails[],
  beatPlanType: string,
  getValidDatesList: () => string[]
) => {
  const beatRouteDetailsConfig: Record<any, ColumnConfig> = {
    ...(activePerodic && {
      date: { name: 'Date', isComponent: true },
      day: { name: 'Day', isComponent: true },
    }),
    ...(activePerodic && {
      type: {
        name: 'Type',
        isComponent: true,
      },
    }),

    ...(beatPlanType === 'route'
      ? {
          route: {
            name: 'Routes',
            isComponent: true,
          },
        }
      : {
          customers: {
            name: 'Customers',
            isComponent: true,
          },
        }),

    ...(!activePerodic &&
      beatPlanType === 'route' && {
        noPeriodicCustomer: {
          name: 'Customers',
        },
      }),

    ...(!activePerodic &&
      beatPlanType === 'customer' && {
        noPeriodicRoute: {
          name: 'Routes',
          isComponent: true,
        },
      }),

    actions: {
      name: 'Actions',
      isComponent: true,
      alignment: 'flex-end',
    },
  };
  const columns = useReactTableCell(
    beatRouteDetailsConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const typeOptionList = [
    { id: BeatPlanScheduleStatus.LEAVE, label: 'Leave', value: 'Leave' },
    {
      id: BeatPlanScheduleStatus.PLANNED,
      label: 'Scheduled',
      value: 'Scheduled',
    },
    { id: BeatPlanScheduleStatus.HOLIDAY, label: 'Holiday', value: 'Holiday' },
    {
      id: BeatPlanScheduleStatus.WEEK_OFF,
      label: 'Week Off',
      value: 'Week Off',
    },
  ];

  const getImageIcon = (src: string, marginLeft?: string, size?: string) => {
    return (
      <img
        alt="icon"
        src={src}
        width={size || '20px'}
        height={size || '20px'}
        style={{ marginLeft: marginLeft || '8px', cursor: 'pointer' }}
      />
    );
  };

  const getColumnData = (
    data: BeatCustomerDetails[],
    changesList: (
      index: number,
      updatedKey: string,
      updateValue: any,
      childKey: number
    ) => void,
    addDeleteRow: (
      index: number,
      action: string,
      childKey: number,
      deleteRow?: boolean
    ) => void,
    isMiscellaneous: boolean,
    isPerodic: boolean
  ) => {
    return data?.map((item, index) => {
      const routeChips: ChipsListItem[] =
        item?.routeNames && item?.routeNames?.length > 0
          ? item?.routeNames?.map((route) => ({
              backgroundColor: '#F5F5F5',
              color: '#000',
              text: route,
            }))
          : [
              {
                backgroundColor: 'transparent',
                color: '#000',
                text: 'N.A',
              },
            ];
      return {
        date: isMiscellaneous ? (
          <ZoDatePicker
            label={''}
            disablePast
            error={false}
            onChange={(val) => {
              const dayName = dayjs(val, 'DD/MM/YYYY HH:mm:ss').format('dddd');
              const newData = miscellaneousList?.map(
                (miscellaneous, minIndex) => {
                  if (index === minIndex) {
                    return {
                      ...miscellaneous,
                      date: val,
                      day: dayName,
                    };
                  } else {
                    return miscellaneous;
                  }
                }
              );
              onBeatChange('miscellaneousList', newData);
            }}
            allowedDates={getValidDatesList()}
            isRequired={true}
            title={''}
            value={item?.date ?? ''}
            placeholder="Select Date"
            endAdornment={getImageIcon(SHARED_SVGS.CalendarIcon, '0px', '15px')}
            height={36}
            width={138}
            inputFieldProps={{ padding: '8px 10px' }}
            dateFeildStyleProps={{ padding: '8px 10px' }}
          />
        ) : (
          <GetString
            text={item?.date ?? ''}
            fontSize="14px"
            fontColor="#262626"
            style={{ minWidth: '140px' }}
          />
        ),
        day: (
          <GetString
            text={item?.day ?? ''}
            fontSize="14px"
            fontColor="#262626"
            style={{ minWidth: '70px' }}
          />
        ),
        type: (
          <ZoSelect
            options={typeOptionList?.map((x) => ({
              label: x?.label,
              value: x?.value,
            }))}
            customInputStyle={{
              backgroundColor: '#fff',
              height: '36px',
            }}
            fontSize={14}
            value={item?.type}
            onSelectValue={(value) => {
              if (isMiscellaneous) {
                const newData = miscellaneousList?.map(
                  (miscellaneous, minIndex) => {
                    if (index === minIndex) {
                      return {
                        ...miscellaneous,
                        type: value,
                      };
                    } else {
                      return miscellaneous;
                    }
                  }
                );

                onBeatChange('miscellaneousList', newData);
              } else {
                const newData = beatDetailsList?.map(
                  (beatDetails, minIndex) => {
                    if (index === minIndex) {
                      return {
                        ...beatDetails,
                        type: value,
                      };
                    } else {
                      return beatDetails;
                    }
                  }
                );

                onBeatChange('beatDetailsList', newData);
              }
            }}
            placeholder={'Select'}
            customZoContainerStyle={{ width: '253px', height: '36px' }}
          />
        ),
        route: (
          <div className="each-beat-details-top-container">
            {item?.eachBeatPlanList?.map((eachBeatPlan, childKey) => {
              return (
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenterJcCenter,
                    gap: 10,
                  }}
                >
                  <RootSelect
                    options={folders}
                    selectedId={eachBeatPlan?.routes?.id ?? ''}
                    onSelect={(rootId, rootName, customerCount) => {
                      const updateSlectedValue = {
                        id: rootId,
                        name: rootName,
                        customerCount,
                      };
                      const remainingList = data?.filter(
                        (x, ind) => ind !== index
                      );
                      changesList(
                        index,
                        'routes',
                        updateSlectedValue,
                        childKey
                      );
                      if (
                        !isPerodic &&
                        (remainingList?.length === 0 ||
                          remainingList?.every(
                            (x) =>
                              !_.isEmpty(x?.eachBeatPlanList?.[0]?.routes?.id)
                          ))
                      ) {
                        addDeleteRow(index, 'Add', childKey);
                      }
                    }}
                    existedIds={
                      activePerodic
                        ? item?.eachBeatPlanList?.map(
                            (x) => x?.routes?.id ?? ''
                          ) ?? []
                        : data?.map(
                            (y) => y?.eachBeatPlanList?.[0]?.routes?.id ?? ''
                          ) ?? []
                    }
                  />
                  {item?.eachBeatPlanList?.length > 1 ? (
                    <img
                      src={SHARED_SVGS?.TrashIcon}
                      alt="deleteIcon"
                      onClick={() => {
                        addDeleteRow(index, 'Delete', childKey);
                      }}
                      width={20}
                      height={20}
                      className="each-beat-details-container-delete"
                    />
                  ) : !_.isEmpty(
                      item?.eachBeatPlanList?.[0]?.routes?.id || ''
                    ) ? (
                    <GetString
                      text={''}
                      fontColor="#DD360C"
                      fontSize="12px"
                      style={{ cursor: 'pointer' }}
                    />
                  ) : null}
                </div>
              );
            })}
          </div>
        ),
        noPeriodicCustomer: <span>{item?.customerCount}</span>,
        noPeriodicRoute: <Chips tags={routeChips} />,
        customers: (
          <div className="each-beat-details-top-container">
            {item?.eachBeatPlanList?.map((eachBeatPlan, childKey) => {
              return (
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenterJcCenter,
                    gap: 10,
                  }}
                >
                  <CustomerSelect
                    selectedValue={eachBeatPlan?.customers?.name ?? ''}
                    onChange={(
                      id: string,
                      name: string,
                      routeNames: string[]
                    ) => {
                      const updateSlectedValue = {
                        id: id,
                        name: name,
                        routeNames,
                      };
                      const remainingList = data?.filter(
                        (x, ind) => ind !== index
                      );
                      changesList(
                        index,
                        'customers',
                        updateSlectedValue,
                        childKey
                      );

                      if (
                        !isPerodic &&
                        (remainingList?.length === 0 ||
                          remainingList?.every(
                            (x) =>
                              !_.isEmpty(
                                x?.eachBeatPlanList?.[0]?.customers?.id
                              )
                          ))
                      ) {
                        addDeleteRow(index, 'Add', childKey);
                      }
                    }}
                    existedIds={
                      activePerodic
                        ? item?.eachBeatPlanList?.map(
                            (x) => x?.customers?.id ?? ''
                          ) ?? []
                        : data?.map(
                            (y) => y?.eachBeatPlanList?.[0]?.customers?.id ?? ''
                          ) ?? []
                    }
                  />
                  {item?.eachBeatPlanList?.length > 1 ? (
                    <img
                      src={SHARED_SVGS?.TrashIcon}
                      alt="deleteIcon"
                      onClick={() => {
                        addDeleteRow(index, 'Delete', childKey);
                      }}
                      width={20}
                      height={20}
                      className="each-beat-details-container-delete"
                    />
                  ) : !_.isEmpty(
                      item?.eachBeatPlanList?.[0]?.customers?.id || ''
                    ) ? (
                    <GetString
                      text={''}
                      fontColor="#DD360C"
                      fontSize="12px"
                      style={{ cursor: 'pointer' }}
                    />
                  ) : null}
                </div>
              );
            })}
          </div>
        ),
        actions: (
          <div>
            <div className="each-beat-details-container">
              {isMiscellaneous && (
                <img
                  src={SHARED_SVGS?.TrashIcon}
                  alt="deleteIcon"
                  onClick={() => {
                    addDeleteRow(index, 'Delete', 0, true);
                  }}
                  width={20}
                  height={20}
                  className="each-beat-details-container-delete"
                />
              )}
              {!isPerodic && data?.length > 1 && (
                <img
                  src={SHARED_SVGS?.TrashIcon}
                  alt="deleteIcon"
                  onClick={() => {
                    addDeleteRow(index, 'Delete', 0);
                  }}
                  width={20}
                  height={20}
                  className="each-beat-details-container-delete"
                />
              )}
              {activePerodic && (
                <img
                  src={SHARED_SVGS?.AddCircle}
                  alt="plus Icon"
                  className="each-beat-details-container-plusIcon"
                  width={20}
                  height={20}
                  onClick={() => {
                    addDeleteRow(index, 'Add', 0);
                  }}
                />
              )}
            </div>
          </div>
        ),
      };
    });
  };

  return {
    columns,
    getColumnData,
  };
};
