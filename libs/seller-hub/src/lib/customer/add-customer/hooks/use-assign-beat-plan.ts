import { useEffect } from 'react';
import { FIELD_OPS_ROUTES } from '../../../constants';
import {
  BeatPlanStatus,
  BeatPlanTypeEnum,
  clearSelectedItemIds,
  dispatch,
  ErrorVariants,
  getExtraDetails,
  getNonPeriodicBeatPlanInfo,
  getUserData,
  getWorkspace,
  showToast,
  useAppSelector,
  useCreateBeatPlanByCustomerMutation,
  useUpdateBeatPlanMutation,
} from '@zonofi/zono-money-store';
import { useNavigate } from 'react-router-dom';
import { addCustomerModalGroupRef } from '../modals';

export const useAssignBeatPlan = () => {
  const navigate = useNavigate();
  const workspace = useAppSelector(getWorkspace);
  const customerDetails = useAppSelector(getExtraDetails);
  const beatPlanInfo = useAppSelector(getNonPeriodicBeatPlanInfo);
  const inviteId = useAppSelector(getUserData)?.inviteId;

  const [updateBeatPlanApi, updateBeatPlanApiResponse] =
    useUpdateBeatPlanMutation();
  const [createBeatPlanByCustomer, createBeatPlanByCustomerResponse] =
    useCreateBeatPlanByCustomerMutation();

  const handleSuccess = () => {
    dispatch(clearSelectedItemIds());
    navigate(FIELD_OPS_ROUTES.ADD_CUSTOMER_LIST);

    setTimeout(() => {
      addCustomerModalGroupRef?.current?.openSuccessModal();
    }, 100);
  };

  const handleError = () => {
    dispatch(
      showToast({
        message: 'Failed to create the beat plan for the customer',
        type: ErrorVariants.DANGER,
        canDisplay: true,
        responseStatus: 'Error',
      })
    );
  };

  const buildBeatPlanSchedules = () => {
    if (!beatPlanInfo || !customerDetails || !inviteId) return [];

    const isRouteBeatPlan = beatPlanInfo?.beatType === BeatPlanTypeEnum.Routes;
    const existingSchedules = isRouteBeatPlan
      ? (beatPlanInfo.beatPlanScheduleRoutes ?? [])
      : (beatPlanInfo.beatPlanScheduleCustomers ?? []);

    const newSchedule = {
      beatPlanId: beatPlanInfo.id,
      ...(isRouteBeatPlan
        ? { routeId: customerDetails?.routeCustomerGroup?.routeId }
        : { customerId: customerDetails?.customerId }),
      teamMemberId: inviteId,
      visitOrder: 1,
      scheduleDate: null,
      scheduleStatus: null,
      dayName: null,
      notes: null,
    };

    return [
      ...existingSchedules.map((s, index) => ({
        id: s.id,
        beatPlanId: s.beatPlanId,
        ...(isRouteBeatPlan
          ? { routeId: s.routeId }
          : { customerId: s.customerId }),
        teamMemberId: s.teamMemberId,
        visitOrder: index + 1,
        scheduleDate: s.scheduleDate ?? null,
        scheduleStatus: s.scheduleStatus ?? null,
        dayName: s.dayName ?? null,
        notes: s.notes ?? null,
      })),
      newSchedule,
    ];
  };

  const onCreateAndAssignBeatPlan = () => {
    if (!workspace?.id) return;
    if (beatPlanInfo?.id) {
      if (beatPlanInfo.beatType === BeatPlanTypeEnum.Routes) {
        handleSuccess();
      } else {
        const beatPlanSchedules = buildBeatPlanSchedules();
        if (!beatPlanSchedules.length) return;

        updateBeatPlanApi({
          sellerWorkspaceId: workspace.id,
          beatPlanId: beatPlanInfo.id,
          body: {
            beatPlanSchedules,
          },
        });
      }
    } else {
      createBeatPlanByCustomer({
        sellerWorkspaceId: workspace.id,
        body: {
          planName: '',
          startDate: null,
          endDate: null,
          isPeriodic: false,
          frequency: null,
          beatType: BeatPlanTypeEnum.Customers,
          status: BeatPlanStatus.Active,
          beatPlanSchedules: [
            {
              routeId: null,
              customerId: customerDetails?.customerId,
              teamMemberId: inviteId as string,
              visitOrder: 1,
            },
          ],
        },
      });
    }
  };

  useEffect(() => {
    if (updateBeatPlanApiResponse.isSuccess && updateBeatPlanApiResponse.data) {
      handleSuccess();
    }
    if (updateBeatPlanApiResponse.isError) {
      handleError();
    }
  }, [updateBeatPlanApiResponse]);

  useEffect(() => {
    if (
      createBeatPlanByCustomerResponse.isSuccess &&
      createBeatPlanByCustomerResponse.data
    ) {
      handleSuccess();
    }
    if (createBeatPlanByCustomerResponse.isError) {
      handleError();
    }
  }, [createBeatPlanByCustomerResponse]);

  const onEditRoutePress = () => {
    navigate(FIELD_OPS_ROUTES.ASSIGN_ROUTES);
  };

  return {
    customerName: workspace?.spaceName,
    customerDetails,
    isBeatPlanByRoute: beatPlanInfo?.beatType === BeatPlanTypeEnum.Routes,
    isloading:
      updateBeatPlanApiResponse?.isLoading ||
      createBeatPlanByCustomerResponse?.isLoading,
    onCreateAndAssignBeatPlan,
    onEditRoutePress,
  };
};
