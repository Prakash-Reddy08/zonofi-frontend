import { UserData } from '@zonofi/auth';
import {
  authenticate,
  ConfigModule,
  dispatch,
  getAgentDataFromFirebase,
  getEmailOtp,
  getOtp,
  Hierarchy,
  OrderSplitBy,
  TeamInvite,
  updateLoginTime,
  updateUserInviteId,
  updateUserRoles,
  useAppSelector,
  useCreateConfigSettingsMutation,
  useGetLoggedInUserType,
  useGetMappedWorkspacesForSupportUserMutation,
  useLazyGetAllAssignedCustomersQuery,
  useLazyGetConfigDetailsQuery,
  useLazyGetTeamInviteQuery,
  useLazyGetUserPermissionsQuery,
  useLazyGetWorkspaceQuery,
  useResendOTPMutation,
  useSendOTPMutation,
  useVerifyOTPMutation,
} from '@zonofi/seller-rtk-store';
import { getAgentFlowProgress } from '@zonofi/seller-tour-stack';
import {
  ALL_ROUTES,
  SUPER_ADMIN_ROUTES,
  SUPPORT_USER_ROUTES,
} from '@zonofi/shared';
import _ from 'lodash';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const useLoginScreen = () => {
  const navigate = useNavigate();
  const agentDataFromFirebase = useAppSelector(getAgentDataFromFirebase);
  const emailOtp = useAppSelector(getEmailOtp);
  const mobileOtp = useAppSelector(getOtp);

  const [firebaseLoading, setFirebaseLoading] = useState<boolean>(true);
  const [areApisLoading, setAreApisLoading] = useState<boolean>(false);

  const [sendOTPApiReq, sendOTPApiRes] = useSendOTPMutation();
  const [resendOTPApiReq, resendOTPApiRes] = useResendOTPMutation();
  const [verifyOTPApiReq, verifyOTPApiRes] = useVerifyOTPMutation();

  const [getOrderConfigDetails] = useLazyGetConfigDetailsQuery();
  const [createConfigSettings] = useCreateConfigSettingsMutation();
  const [getMappedWorkspacesForSupportUser] =
    useGetMappedWorkspacesForSupportUserMutation();
  const [fetchWorkspaces, workspacesResponse] = useLazyGetWorkspaceQuery();
  const [getUserPermissions] = useLazyGetUserPermissionsQuery();
  const [getAllAssignedCustomers] = useLazyGetAllAssignedCustomersQuery();
  const loggedInUserType = useGetLoggedInUserType();
  const [fetchTeamInvites] = useLazyGetTeamInviteQuery();

  const getInvites = () => {
    fetchTeamInvites()
      .unwrap()
      .then((response) => {
        if (response && !_.isEmpty(response)) {
          navigateToTeamInviteAccept &&
            navigateToTeamInviteAccept(response?.[0]);
        } else {
          // getPrincipalInvites();
        }
      })
      .catch(() => {
        // getPrincipalInvites();
      });
  };

  const navigateWithAnimation = (url, state = {}) => {
    sessionStorage.removeItem('pageVisited');
    // setAnimationClass('fade-out-left');
    setTimeout(() => {
      navigate(url, state);
    }, 400);
  };

  const navigateToTeamInviteAccept = (inviteDetails: TeamInvite) => {
    navigateWithAnimation('/team-member-accept-invite', {
      state: { inviteDetails: inviteDetails },
    });
  };

  const onVerifyOtp = (data: UserData) => {
    setAreApisLoading(true);
    dispatch(updateUserInviteId(data?.inviteId ?? ''));
    !_.isEmpty(data?.workspaceRoles) &&
      dispatch(updateUserRoles(data?.workspaceRoles ?? []));
    dispatch(updateLoginTime(moment().valueOf()));

    getOrderConfigDetails({
      workspaceId: data?.workspaceId ?? '',
      module: ConfigModule.ORDER,
      rollback: false,
    })
      ?.unwrap()
      ?.then((res) => {
        const isOrderSplitByIncludes = Object.keys(res?.config ?? {})?.includes(
          'orderSplitBy'
        );
        const cfaApprovalRequiredIncludes = Object.keys(
          res?.config ?? {}
        )?.includes('cfaApprovalRequired');

        if (!isOrderSplitByIncludes || !cfaApprovalRequiredIncludes) {
          createConfigSettings({
            //@ts-ignore
            config: {
              ...(!isOrderSplitByIncludes
                ? { orderSplitBy: OrderSplitBy.cfa }
                : {}),
              ...(!cfaApprovalRequiredIncludes
                ? { cfaApprovalRequired: 'true' }
                : {}),
            },
            module: ConfigModule.ORDER,
            hierarchy: Hierarchy.WORKSPACE,
            workspaceId: data?.workspaceId ?? '',
          });
        }

        if (data?.role === 'support') {
          getMappedWorkspacesForSupportUser({
            supportUserId: data?.id,
          });
          dispatch(authenticate());
          navigate(SUPPORT_USER_ROUTES.CUSTOMERS_LIST);
        } else if (data?.role === 'admin') {
          dispatch(authenticate());
          navigate(SUPER_ADMIN_ROUTES.ROLES_LIST);
        } else {
          if (!['support', 'admin'].includes(data?.role)) {
            getUserPermissions()?.then((res) => {
              fetchWorkspaces();
            });
          }
          if (loggedInUserType === 'sales') {
            getAllAssignedCustomers({
              teamMemberId: data?.inviteId || '',
              workspaceId: data?.workspaceId || '',
            })?.then((res) => {
              fetchWorkspaces();
            });
          } else {
            fetchWorkspaces();
            getUserPermissions();
          }
        }
      });
  };

  useEffect(() => {
    if (workspacesResponse.isSuccess && workspacesResponse.data) {
      if (!_.isEmpty(workspacesResponse.data)) {
        if (!firebaseLoading) {
          dispatch(authenticate());
          navigate(ALL_ROUTES.HOME_PAGE.path);
        }
      } else {
        getInvites();
      }
    }
  }, [workspacesResponse, agentDataFromFirebase, firebaseLoading]);

  useEffect(() => {
    if (workspacesResponse?.isSuccess) {
      setFirebaseLoading(true);
      getAgentFlowProgress()?.finally(() => {
        console.log('setting firebaseloading to false');
        setFirebaseLoading(false);
        setAreApisLoading(false);
      });
    }
  }, [workspacesResponse]);

  return {
    areApisLoading,
    emailOtp,
    mobileOtp,
    onVerifyOtp,
    resendOTPApiRes,
    resendOTPApiReq,
    sendOTPApiRes,
    sendOTPApiReq,
    verifyOTPApiRes,
    verifyOTPApiReq,
  };
};
