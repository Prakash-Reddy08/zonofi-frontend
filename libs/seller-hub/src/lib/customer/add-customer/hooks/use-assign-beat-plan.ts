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

  const onCreateAndAssignBeatPlan = () => {};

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
