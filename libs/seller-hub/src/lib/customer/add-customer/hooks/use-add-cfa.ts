import { useEffect, useState } from 'react';
import {
  BeatPlanTypeEnum,
  CfaData,
  clearCfaDivisions,
  clearSelectedCfas,
  dispatch,
  ErrorVariants,
  getCfaPayload,
  getDivisionsByCfaId,
  getNewCustomerPayload,
  getNonPeriodicBeatPlanInfo,
  getPeriodicBeatPlanInfo,
  getSearchKey,
  getSelectedCfas,
  getWorkspace,
  NewCustomerPayload,
  SelectedCfa,
  showToast,
  updateExtraDetails,
  updateSelectedCfa,
  useAppSelector,
  useCreateNewCustomerMutation,
  useLazyGetCfaListQuery,
} from '@zonofi/zono-money-store';
import { useNavigate } from 'react-router-dom';
import { appendCountryCode } from '@zonofi/common/functions/format-phone';
import { FIELD_OPS_ROUTES } from '../../../constants';

const hasRequiredKeys = (payload: NewCustomerPayload) =>
  !!(
    payload?.customerName &&
    payload?.mobileNumber &&
    payload?.firmName &&
    payload?.address
  );

export const useAddCFAs = () => {
  const navigate = useNavigate();

  const workspace = useAppSelector(getWorkspace);
  const searchedKey = useAppSelector(getSearchKey) ?? '';
  const selectedCfas = useAppSelector(getSelectedCfas);
  const newCustomerPayload = useAppSelector(getNewCustomerPayload);
  const cfaPayload = useAppSelector(getCfaPayload);
  const nonPeriodicBeatPlanInfo = useAppSelector(getNonPeriodicBeatPlanInfo);
  const periodicBeatPlanInfo = useAppSelector(getPeriodicBeatPlanInfo);

  const [cfasData, setCfasData] = useState<CfaData[]>([]);
  const [showSearch, setShowSearch] = useState(false);
  const [showDivisionModal, setShowDivisionModal] = useState(false);
  const [currentSelectedCfa, setCurrentSelectedCfa] = useState<SelectedCfa>();

  const [fetchCFAsList, fetchCFAsListResponse] = useLazyGetCfaListQuery();
  const [createCustomer, createCustomerResponse] =
    useCreateNewCustomerMutation();

  const assignedCfaCount = useAppSelector((state) =>
    selectedCfas.reduce((count, cfa) => {
      const divisions = getDivisionsByCfaId(state, cfa.id);
      return divisions?.length ? count + 1 : count;
    }, 0)
  );

  useEffect(() => {
    if (workspace?.id) {
      fetchCFAsList({
        workspaceId: workspace.id,
        ...(searchedKey.length > 2 && { searchKey: searchedKey }),
      });
    }
  }, [searchedKey]);

  useEffect(() => {
    return () => {
      dispatch(clearCfaDivisions());
      dispatch(clearSelectedCfas());
    };
  }, []);

  useEffect(() => {
    if (fetchCFAsListResponse.isSuccess && fetchCFAsListResponse.data?.cfas) {
      setCfasData(fetchCFAsListResponse.data.cfas);
    }
  }, [fetchCFAsListResponse]);

  const onCfaSelect = (cfa: CfaData) => {
    dispatch(
      updateSelectedCfa({
        id: cfa?.id,
        cfaName: cfa?.supplierName,
        cfaCode: cfa?.fulfillmentLocationCode,
      })
    );
  };

  const onEditOrAssignPress = (cfa: CfaData) => {
    setCurrentSelectedCfa({
      id: cfa?.id,
      cfaName: cfa?.supplierName,
      cfaCode: cfa?.fulfillmentLocationCode,
    });
    setShowDivisionModal(true);
  };

  const onAssignCfaPress = () => {
    if (!hasRequiredKeys(newCustomerPayload)) return;

    createCustomer({
      senderWorkspaceId: workspace?.id,
      phone: appendCountryCode(newCustomerPayload.mobileNumber),
      customerDetails: {
        name: newCustomerPayload.customerName,
        companyName: newCustomerPayload.firmName,
        telephone: appendCountryCode(newCustomerPayload.mobileNumber),
        customerCode: newCustomerPayload.customerCode,
        importSource: 'manual',
        ...(newCustomerPayload.emailId && {
          email: newCustomerPayload.emailId,
        }),
        ...(newCustomerPayload.address && {
          physicalAddress: { address1: newCustomerPayload.address },
        }),
        ...(newCustomerPayload.isSameAddress && {
          shippingAddress: {
            shippingAddress1: newCustomerPayload.address,
            countryCode: 'IN',
          },
        }),
      },
      cfa: cfaPayload.filter((item) => item !== null),
    });
  };

  useEffect(() => {
    if (createCustomerResponse.isSuccess && createCustomerResponse.data?.data) {
      dispatch(
        updateExtraDetails({
          customerId: createCustomerResponse.data?.data?.inviteId || '',
          customerName:
            createCustomerResponse.data?.data?.customerDetails?.name || '',
          companyName:
            createCustomerResponse.data?.data?.customerDetails?.companyName ||
            '',
          mobile:
            createCustomerResponse.data?.data?.customerDetails?.telephone || '',
        })
      );

      const beatType =
        nonPeriodicBeatPlanInfo?.beatType ?? periodicBeatPlanInfo;
      navigate(
        beatType === BeatPlanTypeEnum.Routes
          ? FIELD_OPS_ROUTES.ASSIGN_ROUTES
          : FIELD_OPS_ROUTES.ASSIGN_BEAT_PLAN
      );

      setTimeout(() => {
        dispatch(
          showToast({
            message: `${assignedCfaCount} CFAs assigned`,
            type: ErrorVariants.SUCCESS,
            canDisplay: true,
            responseStatus: 'Success',
          })
        );
      }, 100);
    }

    if (createCustomerResponse.isError) {
      dispatch(
        showToast({
          message: 'Failed to create new customer',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [createCustomerResponse]);

  return {
    cfasData,
    showSearch,
    showDivisionModal,
    currentSelectedCfa,
    onCfaSelect,
    onEditOrAssignPress,
    onAssignCfaPress,
    setShowSearch,
    setShowDivisionModal,
    assignedCfaCount,
    customerName: workspace?.spaceName,
    isAddCustomerloading: createCustomerResponse.isLoading,
    isLoading:
      fetchCFAsListResponse?.isLoading || fetchCFAsListResponse?.isFetching,
  };
};
