import { SHARED_SVGS, globalStyles, useReactTableCell } from '@zonofi/shared';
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
  AddDeleteRow: (index: number, action: string, childKey: number) => void,
  activePerodic: boolean,
  folders: FolderItem[],
  onBeatChange: (key: string, value: any) => void,
  miscellaneousList: BeatCustomerDetails[],
  beatDetailsList: BeatCustomerDetails[],
  AddDeleteRowMiscellaneous: (
    index: number,
    action: string,
    childKey: number,
    deleteRow?: boolean
  ) => void,
  beatPlanType: string,
  getValidDatesList: () => string[]
) => {
  const beatRouteDetailsConfig: Record<any, ColumnConfig> = {
    ...(activePerodic && {
      date: { name: 'Date', isComponent: true },
      day: { name: 'Day' },
    }),
    ...(activePerodic && {
      type: {
        name: 'Type',
      },
    }),

    ...(beatPlanType === 'route'
      ? {
          route: {
            name: 'route',
          },
        }
      : {
          customers: {
            name: 'customers',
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
        },
      }),

    actions: {
      name: 'Actions',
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
    customDate: boolean
  ) => {
    return data?.map((item, index) => ({
      date: customDate ? (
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
          height={38}
          inputFieldProps={{ padding: '8px 10px' }}
          dateFeildStyleProps={{ padding: '8px 10px' }}
        />
      ) : (
        item?.date
      ),
      day: item?.day,
      type: (
        <ZoSelect
          options={typeOptionList?.map((x) => ({
            label: x?.label,
            value: x?.value,
          }))}
          value={item?.type}
          onSelectValue={(value) => {
            if (customDate) {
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
              const newData = beatDetailsList?.map((beatDetails, minIndex) => {
                if (index === minIndex) {
                  return {
                    ...beatDetails,
                    type: value,
                  };
                } else {
                  return beatDetails;
                }
              });

              onBeatChange('beatDetailsList', newData);
            }
          }}
          placeholder={'Select'}
          customZoContainerStyle={{ width: '253px' }}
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
                  onSelect={(rootId, rootName) => {
                    const updateSlectedValue = { id: rootId, name: rootName };
                    changesList(index, 'routes', updateSlectedValue, childKey);
                  }}
                  existedIds={
                    item?.eachBeatPlanList?.map((x) => x?.routes?.id ?? '') ??
                    []
                  }
                />
                {item?.eachBeatPlanList?.length > 1 ? (
                  <img
                    src={SHARED_SVGS?.TrashIcon}
                    alt="deleteIcon"
                    onClick={() => {
                      customDate
                        ? AddDeleteRowMiscellaneous(index, 'Delete', childKey)
                        : AddDeleteRow(index, 'Delete', childKey);
                    }}
                    width={20}
                    height={20}
                    className="each-beat-details-container-delete"
                  />
                ) : !_.isEmpty(
                    item?.eachBeatPlanList?.[0]?.routes?.id || ''
                  ) ? (
                  <GetString
                    text={'Clear'}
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
      noPeriodicCustomer: <span>12</span>,
      noPeriodicRoute: <span>-</span>,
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
                  onChange={(id: string, name: string) => {
                    const updateSlectedValue = { id: id, name: name };
                    changesList(
                      index,
                      'customers',
                      updateSlectedValue,
                      childKey
                    );
                  }}
                  existedIds={
                    item?.eachBeatPlanList?.map(
                      (x) => x?.customers?.id ?? ''
                    ) ?? []
                  }
                />
                {item?.eachBeatPlanList?.length > 1 ? (
                  <img
                    src={SHARED_SVGS?.TrashIcon}
                    alt="deleteIcon"
                    onClick={() => {
                      customDate
                        ? AddDeleteRowMiscellaneous(index, 'Delete', childKey)
                        : AddDeleteRow(index, 'Delete', childKey);
                    }}
                    width={20}
                    height={20}
                    className="each-beat-details-container-delete"
                  />
                ) : !_.isEmpty(
                    item?.eachBeatPlanList?.[0]?.customers?.id || ''
                  ) ? (
                  <GetString
                    text={'Clear'}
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
          {item?.eachBeatPlanList?.map((eachBeatDetails, childKey) => {
            return (
              <div key={childKey} className="each-beat-details-container">
                {customDate && childKey === 0 && (
                  <img
                    src={SHARED_SVGS?.TrashIcon}
                    alt="deleteIcon"
                    onClick={() => {
                      customDate;
                      AddDeleteRowMiscellaneous(
                        index,
                        'Delete',
                        childKey,
                        true
                      );
                    }}
                    width={20}
                    height={20}
                    className="each-beat-details-container-delete"
                  />
                )}

                {childKey === 0 && activePerodic && (
                  <img
                    src={SHARED_SVGS?.AddCircle}
                    alt="plus Icon"
                    className="each-beat-details-container-plusIcon"
                    width={20}
                    height={20}
                    onClick={() => {
                      customDate
                        ? AddDeleteRowMiscellaneous(index, 'Add', childKey)
                        : AddDeleteRow(index, 'Add', childKey);
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      ),
    }));
  };

  return {
    columns,
    getColumnData,
  };
};
