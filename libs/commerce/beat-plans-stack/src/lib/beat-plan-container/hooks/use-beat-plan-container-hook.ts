import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  EpochScreenType,
  getEpochRangeWithScreen,
  getWorkspaceId,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
  BeatPlanFrequency,
  BeatPlanList,
  BeatCustomerDetails,
  useCreateBeatPlanByCustomerMutation,
  useCreateBeatPlanByRouteMutation,
  useLazyGetAllGroupsQuery,
  useLazyGetBeatBlanByIdQuery,
  BeatPlanTypeEnum,
  BeatPlanStatus,
  BeatPlanDayName,
  BeatPlanScheduleStatus,
  useUpdateBeatPlanMutation,
  GetBeatPlanScheduleItem,
  BeatPlanScheduleCustomer,
  UpdateBeatPlanSchedules,
  dispatch,
  updateActionToastData,
  MultiToastType,
} from '@zonofi/seller-rtk-store';
import { BeatPlanSchedule } from '@zonofi/seller-rtk-store';
import { addDays, addMonths } from 'date-fns';
import { enumToList, findFirstValidDate, getValidDates } from '@zonofi/common';
import { createStaticRanges } from 'react-date-range';
import moment from 'moment';
import _, { isEmpty } from 'lodash';
import dayjs from 'dayjs';
import { useLocation } from 'react-router-dom';
import { useNavigationService } from '@zonofi/seller-utilities';
export interface ListInputItem {
  id?: string;
  value?: string;
  label?: string;
  mobile?: string;
}

export interface BeatPlanningState {
  teamMember: ListInputItem;
  frequency: BeatPlanFrequency | null;
}

const beatPlanningInitialState = {
  teamMember: { id: '', value: '', label: '' },
  frequency: null,
};

export const useBeatPlanRouteContainerHook = () => {
  const [beatPlanningState, setBeatPlanningState] = useState<BeatPlanningState>(
    beatPlanningInitialState
  );
  const [getAllGroups, allGroupsResponse] = useLazyGetAllGroupsQuery();

  const [beatPlanList, setBeatPlanList] = useState<BeatPlanList>({
    miscellaneousList: [],
    beatDetailsList: [],
    NonPeriodicList: [],
  });
  type ToastType = 'beatPlanCustomer' | 'beatPlanRoute' | 'beatPlanUpdate';
  const [toastType, setToastType] = useState<ToastType>('beatPlanCustomer');

  const location = useLocation();
  const searchParams = new URLSearchParams(location?.search);
  const lastPath = location?.pathname.split('/').filter(Boolean).pop();
  const teamMemberIdQueryParams = searchParams.get('teamMemberId');

  const [beatPlanType, setBeatPlanType] = useState<string>('');

  const [updateBeatPlan, updateBeatPlanResponse] = useUpdateBeatPlanMutation();

  const [getBeatPlanById, getBeatPlanByIdResponse] =
    useLazyGetBeatBlanByIdQuery();

  const navigateFunctions = useNavigationService();

  const goToBeatPlans = () => {
    navigateFunctions.navigateToBeatPlans();
  };

  const [createBeatPlanByCustomer, beatPlanByCustomerResponse] =
    useCreateBeatPlanByCustomerMutation();
  const [createBeatPlanByRoute, beatPlanByRouteResponse] =
    useCreateBeatPlanByRouteMutation();

  const frequencyList = enumToList(BeatPlanFrequency);

  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);

  const [activePerodic, setActivePerodic] = useState<boolean>(true);
  const [fetchTeamMembers, teamMemberResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [teamMembersList, setTeamMemberList] = useState<ListInputItem[]>([]);

  const [fetchTeamMemberQueryParams, fetchTeamMemberQueryParamsResponse] =
    useLazyGetChannelMembersSentInviteQuery();

  const workspaceId = useAppSelector(getWorkspaceId);

  const selectedDateRange = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.CREATE_BEAT_PLAN)
  );

  const [selectedDate, setSelectedDate] = useState<{
    startDate: any;
    endDate: any;
  }>({
    startDate: null,
    endDate: null,
  });
  const isUpdate = lastPath !== 'route' && lastPath !== 'customer';

  const isMiscellaneousAllowed = useMemo(
    () =>
      beatPlanningState?.frequency &&
      selectedDate?.startDate &&
      selectedDate?.endDate &&
      !isUpdate,
    [beatPlanningState?.frequency, selectedDate, isUpdate]
  );

  const fetchAllGroups = () => {
    getAllGroups({
      customerGroupTypes: ['ROUTE'],
      sellerWorkspaceId: workspaceId,
    });
  };

  useEffect(() => {
    if (!isUpdate) {
      if (lastPath === 'route') {
        setBeatPlanType('route');
      } else {
        setBeatPlanType('customer');
      }
    }
  }, [lastPath]);

  useEffect(() => {
    fetchAllGroups();
    if (isUpdate) {
      const beatPlanId = lastPath ?? '';
      getBeatPlanById({
        sellerWorkspaceId: workspaceId,
        beatPlanId: beatPlanId,
      });
    }
  }, []);

  const getScheduleStatus = (type: string): BeatPlanScheduleStatus => {
    switch (type) {
      case 'Leave':
        return BeatPlanScheduleStatus.LEAVE;
      case 'Scheduled':
        return BeatPlanScheduleStatus.PLANNED;
      case 'Holiday':
        return BeatPlanScheduleStatus.HOLIDAY;
      case 'Week Off':
        return BeatPlanScheduleStatus.WEEK_OFF;
      default:
        return BeatPlanScheduleStatus.PLANNED;
    }
  };
  const getScheduleString = (status: BeatPlanScheduleStatus): string => {
    switch (status) {
      case BeatPlanScheduleStatus.LEAVE:
        return 'Leave';
      case BeatPlanScheduleStatus.PLANNED:
        return 'Scheduled';
      case BeatPlanScheduleStatus.HOLIDAY:
        return 'Holiday';
      case BeatPlanScheduleStatus.WEEK_OFF:
        return 'Week Off';
      default:
        return 'Scheduled';
    }
  };

  const onCreateBeatPlan = () => {
    setToastType('beatPlanCustomer');
    const planList = activePerodic
      ? [...beatPlanList?.beatDetailsList, ...beatPlanList.miscellaneousList]
      : beatPlanList.NonPeriodicList;
    let beatPlanSchedule: BeatPlanSchedule[] = [];
    planList?.forEach((item) => {
      item?.eachBeatPlanList?.map((each, index) => {
        const obj: BeatPlanSchedule = {
          ...(activePerodic
            ? {
                scheduleDate: _.isString(item?.date)
                  ? moment(item?.date, 'DD/MM/YYYY')?.format('YYYY-MM-DD')
                  : dayjs(item?.date, 'DD/MM/YYYY')?.format('YYYY-MM-DD'),
                scheduleStatus: getScheduleStatus(
                  item?.type as BeatPlanScheduleStatus
                ),
                dayName: item.day as BeatPlanDayName,
              }
            : {}),

          ...(beatPlanType === 'route'
            ? {
                routeId: !isEmpty(each.routes?.id) ? each.routes?.id : null,
                customerId: null,
              }
            : {
                routeId: null,
                customerId: !isEmpty(each.customers?.id)
                  ? each.customers?.id
                  : null,
              }),
          teamMemberId: beatPlanningState?.teamMember?.id ?? '',
          visitOrder: index + 1,
        };
        beatPlanSchedule.push(obj);
      });
    });
    const payload = activePerodic
      ? {
          body: {
            planName: '',
            startDate: moment(selectedDate?.startDate)?.format('YYYY-MM-DD'),
            endDate: moment(selectedDate?.endDate)?.format('YYYY-MM-DD'),
            isPeriodic: true,
            frequency: beatPlanningState?.frequency,
            beatType:
              beatPlanType === 'route'
                ? BeatPlanTypeEnum.Routes
                : BeatPlanTypeEnum.Customers,
            status: BeatPlanStatus.Active,
            beatPlanSchedules: beatPlanSchedule,
          },
          sellerWorkspaceId: workspaceId,
        }
      : {
          body: {
            planName: '',
            startDate: null,
            endDate: null,
            isPeriodic: activePerodic,
            frequency: null,
            beatType:
              beatPlanType === 'route'
                ? BeatPlanTypeEnum.Routes
                : BeatPlanTypeEnum.Customers,
            status: BeatPlanStatus.Active,
            beatPlanSchedules: beatPlanSchedule,
          },
          sellerWorkspaceId: workspaceId,
        };

    if (beatPlanType === 'route') {
      createBeatPlanByRoute(payload);
    } else {
      createBeatPlanByCustomer(payload);
    }
  };

  const onUpdateBeatPlan = () => {
    const planList = activePerodic
      ? [...beatPlanList?.beatDetailsList, ...beatPlanList.miscellaneousList]
      : beatPlanList.NonPeriodicList;
    const beatPlanId = lastPath ?? '';
    let beatPlanSchedule: UpdateBeatPlanSchedules[] = [];
    planList?.forEach((item) => {
      item?.eachBeatPlanList?.map((each, index) => {
        const obj: UpdateBeatPlanSchedules = activePerodic
          ? {
              ...(each?.id ? { id: each?.id } : {}),
              scheduleDate: _.isString(item?.date)
                ? item?.date
                : dayjs(item?.date, 'DD/MM/YYYY HH:mm:ss')?.format(
                    'YYYY-MM-DD'
                  ),
              scheduleStatus: getScheduleStatus(
                item?.type as BeatPlanScheduleStatus
              ),
              dayName: item.day as BeatPlanDayName,
              ...(beatPlanType === 'route'
                ? {
                    routeId: !_.isEmpty(each.routes?.id)
                      ? each.routes?.id
                      : null,
                  }
                : {
                    customerId: !_.isEmpty(each.customers?.id)
                      ? each.customers?.id
                      : null,
                  }),
              beatPlanId: beatPlanId,
              notes: null,
              teamMemberId: beatPlanningState?.teamMember?.id ?? '',
              visitOrder: index + 1,
            }
          : {
              ...(each?.id ? { id: each?.id } : {}),
              scheduleDate: null,
              scheduleStatus: null,
              dayName: null,
              ...(beatPlanType === 'route'
                ? {
                    routeId: !_.isEmpty(each.routes?.id)
                      ? each.routes?.id
                      : null,
                  }
                : {
                    customerId: !_.isEmpty(each.customers?.id)
                      ? each.customers?.id
                      : null,
                  }),
              beatPlanId: beatPlanId,
              notes: null,
              teamMemberId: beatPlanningState?.teamMember?.id ?? '',
              visitOrder: index + 1,
            };
        beatPlanSchedule.push(obj);
      });
    });
    setToastType('beatPlanUpdate');
    updateBeatPlan({
      sellerWorkspaceId: workspaceId,
      beatPlanId: beatPlanId,
      body: {
        beatPlanSchedules: beatPlanSchedule,
      },
    });
  };

  const onSuccess = (text: string) =>
    dispatch(
      updateActionToastData({
        visibility: true,
        title: text,
        description: '',
        type: MultiToastType.SUCCESS,
      })
    );

  const onFailure = (text: string) =>
    dispatch(
      updateActionToastData({
        visibility: true,
        title: text,
        description: '',
        type: MultiToastType.ERROR,
      })
    );

  const actions: Record<ToastType, { successMsg: string; errorMsg: string }> = {
    beatPlanCustomer: {
      successMsg: `Beat plan created successfully`,
      errorMsg: 'Failed to create Beat plan',
    },
    beatPlanRoute: {
      successMsg: `Beat plan created successfully`,
      errorMsg: 'Failed to create Beat plan',
    },
    beatPlanUpdate: {
      successMsg: 'Beat plan updated successfully',
      errorMsg: 'Failed to update Beat plan',
    },
  };

  useEffect(() => {
    if (
      beatPlanByRouteResponse?.isSuccess ||
      beatPlanByCustomerResponse?.isSuccess ||
      updateBeatPlanResponse?.isSuccess
    ) {
      goToBeatPlans();
      onSuccess(actions[toastType].successMsg);
    } else if (
      beatPlanByRouteResponse?.error ||
      beatPlanByCustomerResponse?.error ||
      updateBeatPlanResponse?.error
    ) {
      goToBeatPlans();
      onFailure(actions[toastType].errorMsg);
    }
  }, [
    beatPlanByRouteResponse,
    beatPlanByCustomerResponse,
    updateBeatPlanResponse,
  ]);

  useEffect(() => {
    if (lastPath === 'route' || lastPath === 'customer') {
      let newBeatPlanData: BeatCustomerDetails[] = [];
      const iterateRange = (start: number, end: number) => {
        for (let i = start; i <= end; i++) {
          const date = addDays(new Date(selectedDate?.startDate), i);
          const fullDay = date.toLocaleDateString('en-US', { weekday: 'long' });
          const formattedDate = moment(date).format('DD/MM/YYYY');
          newBeatPlanData.push({
            date: formattedDate,
            day: fullDay,
            type: 'Scheduled' as BeatPlanScheduleStatus,
            eachBeatPlanList: [
              {
                customers: {
                  id: '',
                  name: '',
                },
                routes: {
                  id: '',
                  name: '',
                },
              },
            ],
          });
        }
      };

      if (!_.isNull(selectedDate?.startDate)) {
        if (beatPlanningState?.frequency === BeatPlanFrequency.Weekly) {
          iterateRange(0, 6);
        } else if (
          beatPlanningState?.frequency === BeatPlanFrequency.Bi_Weekly
        ) {
          iterateRange(0, 13);
        } else if (beatPlanningState?.frequency === BeatPlanFrequency.Monthly) {
          iterateRange(0, 30);
        }
        setBeatPlanList({
          ...beatPlanList,
          beatDetailsList: newBeatPlanData,
        });
      }
    }
  }, [beatPlanningState?.frequency, selectedDate]);

  useEffect(() => {
    const newBeatPlanNonPeriodData: BeatCustomerDetails[] = [
      {
        eachBeatPlanList: [
          {
            customers: {
              id: '',
              name: '',
            },
            routes: {
              id: '',
              name: '',
            },
          },
        ],
        customerCount: '-',
        routeNames: [],
      },
    ];

    setBeatPlanList({
      ...beatPlanList,
      NonPeriodicList: newBeatPlanNonPeriodData,
    });
  }, []);

  const onChange = useCallback((key: string, value: string) => {
    setBeatPlanningState((prev) => ({ ...prev, [key]: value }));
  }, []);

  const onBeatChange = (key: string, value: any) => {
    console.log('beatDetailsList', key, value);
    setBeatPlanList({
      ...beatPlanList,
      [key]: value,
    });
  };

  const onAddmiscellaneousItem = () => {
    const notAllowedDatesOne =
      beatPlanList?.beatDetailsList?.map((x) => x?.date ?? '') ?? [];
    const notAllowedDatesTwo =
      beatPlanList?.miscellaneousList?.map((x) => x?.date ?? '') ?? [];
    const date = findFirstValidDate(
      selectedDate?.startDate,
      selectedDate?.endDate,
      [...notAllowedDatesOne, ...notAllowedDatesTwo]
    );
    if (!_.isNull(date)) {
      const fullDay = date.toLocaleDateString('en-US', { weekday: 'long' });
      const formattedDate = moment(date).format('DD/MM/YYYY');
      const newData = {
        date: formattedDate,
        day: fullDay,
        type: 'Scheduled' as BeatPlanScheduleStatus,
        eachBeatPlanList: [
          {
            customers: {
              id: '',
              name: '',
            },
            routes: {
              id: '',
              name: '',
            },
          },
        ],
      };
      const newMiscellaneousList = [
        ...beatPlanList?.miscellaneousList,
        newData,
      ];
      setBeatPlanList({
        ...beatPlanList,
        miscellaneousList: newMiscellaneousList,
      });
    }
  };

  const beatChangesList = useCallback(
    (index: number, updatedKey: string, updateValue: any, childKey: number) => {
      setBeatPlanList((prevBeatPlanList: BeatPlanList) => {
        const updatedBeatDetailsList: BeatCustomerDetails[] = [
          ...(prevBeatPlanList?.beatDetailsList || []),
        ];
        const selectedBeat = { ...updatedBeatDetailsList[index] };
        const updatedEachBeatPlanList = [...selectedBeat.eachBeatPlanList];
        updatedEachBeatPlanList[childKey] = {
          ...updatedEachBeatPlanList[childKey],
          [updatedKey]: updateValue,
        };
        selectedBeat.eachBeatPlanList = updatedEachBeatPlanList;

        updatedBeatDetailsList[index] = selectedBeat;
        return {
          ...prevBeatPlanList,
          beatDetailsList: updatedBeatDetailsList,
        };
      });
    },
    []
  );

  const beatNonPeroidicChangesList = useCallback(
    (index: number, updatedKey: string, updateValue: any, childKey: number) => {
      setBeatPlanList((prevBeatPlanList: BeatPlanList) => {
        const updatedNonPeriodicList: BeatCustomerDetails[] = [
          ...(prevBeatPlanList?.NonPeriodicList || []),
        ];
        const selectedBeat = { ...updatedNonPeriodicList[index] };
        const updatedEachBeatPlanList = [...selectedBeat.eachBeatPlanList];
        updatedEachBeatPlanList[childKey] = {
          ...updatedEachBeatPlanList[childKey],
          [updatedKey]: updateValue,
        };
        selectedBeat.eachBeatPlanList = updatedEachBeatPlanList;
        selectedBeat.customerCount = updateValue?.customerCount
          ? updateValue?.customerCount?.toString()
          : '-';
        selectedBeat.routeNames = updateValue?.routeNames
          ? updateValue?.routeNames
          : [];
        updatedNonPeriodicList[index] = selectedBeat;
        return {
          ...prevBeatPlanList,
          NonPeriodicList: updatedNonPeriodicList,
        };
      });
    },
    []
  );

  const beatMiscellaneousChangesList = useCallback(
    (index: number, updatedKey: string, updateValue: any, childKey: number) => {
      setBeatPlanList((prevBeatPlanList: BeatPlanList) => {
        const updatedMiscellaneousList: BeatCustomerDetails[] = [
          ...(prevBeatPlanList?.miscellaneousList || []),
        ];
        const selectedMiscellaneous = { ...updatedMiscellaneousList[index] };
        const updatedEachMiscellaneousList = [
          ...selectedMiscellaneous.eachBeatPlanList,
        ];
        updatedEachMiscellaneousList[childKey] = {
          ...updatedEachMiscellaneousList[childKey],
          [updatedKey]: updateValue,
        };
        selectedMiscellaneous.eachBeatPlanList = updatedEachMiscellaneousList;

        updatedMiscellaneousList[index] = selectedMiscellaneous;
        return {
          ...prevBeatPlanList,
          miscellaneousList: updatedMiscellaneousList,
        };
      });
    },
    []
  );

  const AddDeleteRow = (index: number, action: string, childKey: number) => {
    setBeatPlanList((prevBeatRouteList: any) => {
      const updatedCustomerDetailsList = [
        ...(prevBeatRouteList?.beatDetailsList || []),
      ];
      const target = { ...updatedCustomerDetailsList[index] };
      const eachBeatPlanList = [...target.eachBeatPlanList];
      if (action === 'Add') {
        eachBeatPlanList.push({
          customers: { id: '', name: '' },
          type: { id: '', name: '' },
        });
      } else {
        eachBeatPlanList.splice(childKey, 1);
      }
      target.eachBeatPlanList = eachBeatPlanList;
      updatedCustomerDetailsList[index] = target;

      return {
        ...prevBeatRouteList,
        beatDetailsList: updatedCustomerDetailsList,
      };
    });
  };

  const AddDeleteNonPeriodicRow = (
    index: number,
    action: string,
    childKey: number
  ) => {
    setBeatPlanList((prevBeatRouteList: any) => {
      let updatedNonPeriodicDetailsList = [
        ...(prevBeatRouteList?.NonPeriodicList || []),
      ];

      if (action === 'Add') {
        updatedNonPeriodicDetailsList = [
          ...updatedNonPeriodicDetailsList,
          {
            eachBeatPlanList: [
              {
                customers: {
                  id: '',
                  name: '',
                },
                routes: {
                  id: '',
                  name: '',
                },
              },
            ],
            customerNames: [],
            routeCount: '-',
          },
        ];
      } else {
        updatedNonPeriodicDetailsList = updatedNonPeriodicDetailsList?.filter(
          (x, ind) => ind !== index
        );
      }
      return {
        ...prevBeatRouteList,
        NonPeriodicList: updatedNonPeriodicDetailsList,
      };
    });
  };

  const AddDeleteRowMiscellaneous = (
    index: number,
    action: string,
    childKey: number,
    deleteRow?: boolean
  ) => {
    setBeatPlanList((prevMiscellaneousList: any) => {
      let updatedMiscellaneousList = [
        ...(prevMiscellaneousList?.miscellaneousList || []),
      ];

      if (deleteRow) {
        updatedMiscellaneousList = updatedMiscellaneousList?.filter(
          (x, ind) => ind !== index
        );
      } else {
        const target = { ...updatedMiscellaneousList[index] };
        const eachBeatPlanList = [...target.eachBeatPlanList];
        if (action === 'Add') {
          eachBeatPlanList.push({
            customers: { id: '', name: '' },
            type: { id: '', name: '' },
          });
        } else {
          eachBeatPlanList.splice(childKey, 1);
        }
        if (eachBeatPlanList?.length > 0) {
          target.eachBeatPlanList = eachBeatPlanList;
          updatedMiscellaneousList[index] = target;
        } else {
          updatedMiscellaneousList = updatedMiscellaneousList?.filter(
            (x, ind) => ind !== index
          );
        }
      }

      return {
        ...prevMiscellaneousList,
        miscellaneousList: updatedMiscellaneousList,
      };
    });
  };

  const customStaticRanges = createStaticRanges([
    {
      label: 'Next Week (7 Days)',
      range: () => ({
        startDate: addDays(new Date(), 6),
        endDate: addDays(new Date(), 6),
        key: 'selection',
        label: 'Next Week',
      }),
    },
    {
      label: 'Next Biweekly (14 Days)',
      range: () => ({
        startDate: new Date(),
        endDate: addDays(new Date(), 13),
        key: 'selection',
        label: 'Next Biweekly',
      }),
    },
    {
      label: 'Next Month (Calendar Month Ahead)',
      range: () => ({
        startDate: new Date(),
        endDate: addMonths(new Date(), 1),
        key: 'selection',
        label: 'Next Month',
      }),
    },
  ]);

  useEffect(() => {
    if (fetchTeamMemberQueryParamsResponse?.isSuccess) {
      const deserveTeamData =
        fetchTeamMemberQueryParamsResponse?.data?.data.map((each) => {
          return {
            id: each?.id,
            value: each?.name,
            label: each?.name,
            mobile: each?.mobile,
          };
        });
      if (deserveTeamData) {
        setBeatPlanningState((prev) => ({
          ...prev,
          teamMember: deserveTeamData[0],
        }));
      }
    }
  }, [fetchTeamMemberQueryParamsResponse]);

  useEffect(() => {
    if (teamMemberResponse?.isSuccess) {
      const deserveTeamData = teamMemberResponse?.data?.data?.map(
        (eachTeamMember) => {
          const eachTeamMemberObj = {
            id: eachTeamMember?.id,
            value: eachTeamMember?.name,
            label: eachTeamMember?.name,
            mobile: eachTeamMember?.mobile,
          };
          return eachTeamMemberObj;
        }
      );
      setTeamMemberList(deserveTeamData);
    }
  }, [teamMemberResponse]);

  const getTeamMembers = (searchKey?: string) => {
    if (teamMemberIdQueryParams) {
      fetchTeamMemberQueryParams({
        workspaceId,
        userType: ['Sales'],
        includePendingInvites: true,
        inviteIds: teamMemberIdQueryParams ?? '',
      });
    } else {
      fetchTeamMembers({
        workspaceId,
        userType: ['Sales'],
        includePendingInvites: true,
        ...(!_.isUndefined(searchKey) ? { searchKey } : {}),
      });
    }
  };

  useEffect(() => {
    getTeamMembers();
  }, []);

  type GroupedByDate = Array<{ [date: string]: GetBeatPlanScheduleItem[] }>;

  const groupByScheduleDate = (
    data?: GetBeatPlanScheduleItem[]
  ): GroupedByDate => {
    const map = data?.reduce(
      (acc, item) => {
        const date = item.scheduleDate;
        if (!acc[date]) acc[date] = [];
        acc[date].push(item);
        return acc;
      },
      {} as Record<string, GetBeatPlanScheduleItem[]>
    );
    const safeMap = map ?? {};

    return Object.entries(safeMap).map(([date, items]) => ({ [date]: items }));
  };

  useEffect(() => {
    if (getBeatPlanByIdResponse?.isSuccess && getBeatPlanByIdResponse?.data) {
      setActivePerodic(getBeatPlanByIdResponse?.data?.isPeriodic);

      const beatPlanSchedules =
        getBeatPlanByIdResponse?.data?.beatType === 'Routes'
          ? getBeatPlanByIdResponse?.data?.beatPlanScheduleRoutes
          : getBeatPlanByIdResponse?.data?.beatPlanScheduleCustomers;
      const beatPlanData = groupByScheduleDate(beatPlanSchedules);

      setSelectedDate({
        startDate: getBeatPlanByIdResponse?.data?.startDate
          ? dayjs(getBeatPlanByIdResponse?.data?.startDate)
          : '',
        endDate: getBeatPlanByIdResponse?.data?.endDate
          ? dayjs(getBeatPlanByIdResponse?.data?.endDate)
          : '',
      });
      setBeatPlanType(
        getBeatPlanByIdResponse?.data?.beatType === 'Routes'
          ? 'route'
          : 'customer'
      );
      let newBeatPlanData: BeatCustomerDetails[] = [];
      setActivePerodic(getBeatPlanByIdResponse?.data?.isPeriodic);
      setBeatPlanningState({
        teamMember: {
          value:
            beatPlanSchedules?.[0]?.teamMember?.teamDetails?.employeeName ?? '',
          label:
            beatPlanSchedules?.[0]?.teamMember?.teamDetails?.employeeName ?? '',
          id: beatPlanSchedules?.[0]?.teamMemberId,
        },
        frequency: getBeatPlanByIdResponse?.data
          ?.frequency as BeatPlanFrequency,
      });

      if (getBeatPlanByIdResponse?.data?.isPeriodic) {
        beatPlanData?.forEach((plan, index) => {
          const items = Object?.values(plan)?.[0];
          const obj = {
            date: items?.[0]?.scheduleDate,
            day: items?.[0]?.dayName,
            type: getScheduleString(
              items?.[0]?.scheduleStatus as BeatPlanScheduleStatus
            ) as BeatPlanScheduleStatus,
            eachBeatPlanList: items?.map((scheduleItem) => {
              return getBeatPlanByIdResponse?.data?.beatType === 'Routes'
                ? {
                    routes: {
                      id: scheduleItem?.route?.id ?? '',
                      name: scheduleItem?.route?.name ?? '',
                    },
                    customers: {
                      id: '',
                      name: '',
                    },
                    id: scheduleItem?.id,
                  }
                : {
                    customers: {
                      id: scheduleItem?.customer?.id ?? '',
                      name: scheduleItem?.customer?.inviteDetails?.name ?? '',
                    },
                    routes: {
                      id: '',
                      name: '',
                    },
                    id: scheduleItem?.id,
                  };
            }),
          };
          newBeatPlanData.push(obj);
        });
        setBeatPlanList({ ...beatPlanList, beatDetailsList: newBeatPlanData });
      } else {
        beatPlanData?.forEach((plan) => {
          const items = Object?.values(plan)?.[0];

          items?.forEach((scheduleItem) => {
            const obj = {
              date: '',
              day: '',
              type: BeatPlanScheduleStatus.PLANNED,
              routeNames: scheduleItem?.routes
                ? scheduleItem?.routes?.map((x) => x?.name)
                : [],
              customerCount: scheduleItem?.customerCount
                ? scheduleItem?.customerCount?.toString()
                : '-',
              eachBeatPlanList: [
                getBeatPlanByIdResponse?.data?.beatType === 'Routes'
                  ? {
                      routes: {
                        id: scheduleItem?.route?.id ?? '',
                        name: scheduleItem?.route?.name ?? '',
                      },
                      customers: {
                        id: '',
                        name: '',
                      },
                      id: scheduleItem?.id,
                    }
                  : {
                      customers: {
                        id: scheduleItem?.customer?.id ?? '',
                        name: scheduleItem?.customer?.inviteDetails?.name ?? '',
                      },
                      routes: {
                        id: '',
                        name: '',
                      },
                      id: scheduleItem?.id,
                    },
              ],
            };
            newBeatPlanData.push(obj);
          });
        });

        setBeatPlanList({ ...beatPlanList, NonPeriodicList: newBeatPlanData });
      }
    }
  }, [getBeatPlanByIdResponse]);

  const getValidDatesList = () => {
    const notAllowedDatesOne =
      beatPlanList?.beatDetailsList?.map((x) => x?.date ?? '') ?? [];
    const notAllowedDatesTwo =
      beatPlanList?.miscellaneousList?.map((x) => x?.date ?? '') ?? [];
    const validDates = getValidDates(
      selectedDate?.startDate,
      selectedDate?.endDate,
      [...notAllowedDatesOne, ...notAllowedDatesTwo]
    );
    return validDates;
  };

  return {
    teamMembersList,
    frequencyList,
    customStaticRanges,
    selectedDate,
    setSelectedDate,
    isDropdownOpen,
    beatPlanningState,
    beatPlanList,
    setBeatPlanList,
    setBeatPlanningState,
    isMiscellaneousAllowed,
    AddDeleteRow,
    beatChangesList,
    beatMiscellaneousChangesList,
    onChange,
    activePerodic,
    setActivePerodic,
    selectedDateRange,
    setIsDropdownOpen,
    folders: allGroupsResponse?.data?.[0]?.folders ?? [],
    onCreateBeatPlan,
    onBeatChange,
    onAddmiscellaneousItem,
    AddDeleteRowMiscellaneous,
    isUpdate,
    beatPlanType,
    onUpdateBeatPlan,
    getValidDatesList,
    beatNonPeroidicChangesList,
    AddDeleteNonPeriodicRow,
    getTeamMembers,
    teamMemberIdQueryParams,
  };
};
