import { SHARED_SVGS, useReactTableCell } from '@zonofi/shared';
import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ZoDatePicker, ZoSelect } from '@zonofi/zo-components';
import {
  BeatCustomerDetails,
  ColumnConfig,
  BeatPlanScheduleStatus,
  FolderItem,
} from '@zonofi/seller-rtk-store';
import { RootSelect } from '../../root-select/root-scelect';
import { CustomerSelect } from '../../customer-select/customer-select';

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
    childKey: number
  ) => void
) => {
  const location = useLocation();
  const lastPath = location?.pathname.split('/').filter(Boolean).pop();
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

    ...(lastPath === 'route'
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
      lastPath === 'route' && {
        noPeriodicCustomer: {
          name: 'Customers',
        },
      }),

    ...(!activePerodic &&
      lastPath === 'customer' && {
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
            const newData = miscellaneousList?.map(
              (miscellaneous, minIndex) => {
                if (index === minIndex) {
                  return {
                    ...miscellaneous,
                    date: val,
                    day: val?.toLocaleDateString('en-US', { weekday: 'long' }),
                  };
                } else {
                  return miscellaneous;
                }
              }
            );
            onBeatChange('miscellaneousList', newData);
          }}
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

            const updateSlectedValue = {
              id: typeOptionList?.find((x) => x?.value === value)?.id,
              name: value,
            };
            changesList(index, 'type', updateSlectedValue, index);
          }}
          placeholder={'Select'}
          customZoContainerStyle={{ width: '253px' }}
        />
      ),
      route: (
        <div className="each-beat-details-top-container">
          {item?.eachBeatPlanList?.map((eachBeatPlan, childKey) => {
            return (
              <RootSelect
                options={folders}
                selectedId={eachBeatPlan?.routes?.id ?? ''}
                onSelect={(rootId, rootName) => {
                  const updateSlectedValue = { id: rootId, name: rootName };
                  changesList(index, 'routes', updateSlectedValue, childKey);
                }}
              />
            );
          })}
        </div>
      ),
      noPeriodicCustomer: <span>12</span>,
      noPeriodicRoute: <span>-</span>,
      customers: (
        <div className="each-beat-details-top-container">
          {item?.eachBeatPlanList?.map((eachBeatPlan, childKey) => {
            console.log('check47', eachBeatPlan?.routes?.name);
            return (
              <CustomerSelect
                selectedValue={eachBeatPlan?.customers?.name ?? ''}
                onChange={(id: string, name: string) => {
                  const updateSlectedValue = { id: id, name: name };
                  changesList(index, 'customers', updateSlectedValue, childKey);
                }}
              />
            );
          })}
        </div>
      ),
      actions: (
        <div>
          {item?.eachBeatPlanList?.map((eachBeatDetails, childKey) => {
            return (
              <div key={childKey} className="each-beat-details-container">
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
                {childKey === 0 && activePerodic && (
                  <img
                    src={SHARED_SVGS?.AddCircle}
                    alt="plus Icon"
                    className='"each-beat-details-container-plusIcon'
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
    isRoute: lastPath === 'route',
  };
};
