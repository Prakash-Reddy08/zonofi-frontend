import { useEffect } from 'react';
import { FIELD_OPS_ROUTES } from '../../../constants';
import {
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

  const buildBeatPlanSchedules = () => {
    if (!beatPlanInfo || !customerDetails || !inviteId) return [];

    const isRouteBeatPlan = beatPlanInfo.beatType === BeatPlanTypeEnum.Routes;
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
    if (!workspace?.id || !beatPlanInfo?.id) return;
    if (beatPlanInfo.beatType === BeatPlanTypeEnum.Routes) {
      dispatch(clearSelectedItemIds());
      navigate(FIELD_OPS_ROUTES.ADD_CUSTOMER_LIST);

      setTimeout(() => {
        addCustomerModalGroupRef?.current?.openSuccessModal();
      }, 100);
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
  };

  useEffect(() => {
    if (updateBeatPlanApiResponse.isSuccess && updateBeatPlanApiResponse.data) {
      dispatch(clearSelectedItemIds());
      navigate(FIELD_OPS_ROUTES.ADD_CUSTOMER_LIST);

      setTimeout(() => {
        addCustomerModalGroupRef?.current?.openSuccessModal();
      }, 100);
    }
    if (updateBeatPlanApiResponse.isError) {
      dispatch(
        showToast({
          message: 'Failed to update the beat plan for the customer',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [updateBeatPlanApiResponse]);

  const onEditRoutePress = () => {
    navigate(FIELD_OPS_ROUTES.ASSIGN_ROUTES);
  };

  return {
    customerName: workspace?.spaceName,
    customerDetails,
    isBeatPlanByRoute: beatPlanInfo?.beatType === BeatPlanTypeEnum.Routes,
    isloading: updateBeatPlanApiResponse?.isLoading,
    onCreateAndAssignBeatPlan,
    onEditRoutePress,
  };
};
