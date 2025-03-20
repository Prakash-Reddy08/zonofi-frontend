import { useState, useMemo, useEffect } from 'react';
import {
  getCustomerHasDefaultCfas,
  getCustomerHasDefaultDivision,
  getWorkspaceId,
  useAppSelector,
  useAddCustomersMutation,
  updateNewCustomerData,
  dispatch,
  useGetLoggedInUserType,
  useLazyGetAllLocationsQuery,
  updateHasDefaultCfas,
  updateHasDefaultdivision,
  useLazyGetDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import { handleCustomerCreation } from '../helper';
import { ZONOAPPROUTES } from '../../constants';
import { useNavigation } from '@react-navigation/native';

export const useAddCustomer = () => {
  const navigation = useNavigation();

  // State Management
  const [newCustomerInfo, setNewCustomerInfo] = useState({
    firmName: '',
    contactName: '',
    mobile: '',
    customerCode: '',
  });

  const [errors, setErrors] = useState({
    firmName: true,
    contactName: true,
    mobile: true,
    customerCode: true,
  });

  // Selectors
  const hasDefaultCfas = useAppSelector(getCustomerHasDefaultCfas);
  const hasDefaultDivision = useAppSelector(getCustomerHasDefaultDivision);
  const workspaceId = useAppSelector(getWorkspaceId);
  const loggedInUserType = useGetLoggedInUserType();

  // API Hooks
  const [createCustomersAPI, createCustomersAPIResponse] =
    useAddCustomersMutation();
  const [fetchCFAsLoaction, fetchCFAsLoactionResponse] =
    useLazyGetAllLocationsQuery();
  const [divisionsAPI, divisionsAPIResponse] = useLazyGetDivisionsQuery();

  // Effects for API calls
  useEffect(() => {
    fetchCFAsLoaction({ workspaceId: workspaceId as string, isNoCache: true });
  }, [workspaceId]);

  useEffect(() => {
    divisionsAPI({ workspaceId, isNoCache: true });
  }, [workspaceId]);

  // Handle CFA and Division Data
  useEffect(() => {
    if (
      fetchCFAsLoactionResponse.isSuccess &&
      fetchCFAsLoactionResponse.data?.cfas
    ) {
      const hasDefaultCfas = fetchCFAsLoactionResponse.data?.cfas.some(
        (item) => item.isDefault === true
      );
      dispatch(updateHasDefaultCfas(hasDefaultCfas));
    }
  }, [fetchCFAsLoactionResponse]);

  useEffect(() => {
    if (
      divisionsAPIResponse.isSuccess &&
      divisionsAPIResponse.data?.divisions
    ) {
      const hasDefaultDivision = divisionsAPIResponse.data?.divisions.some(
        (item) => item.isDefault === true
      );
      dispatch(updateHasDefaultdivision(hasDefaultDivision));
    }
  }, [divisionsAPIResponse]);

  // Derived Data
  const hasBothDefaultCfasAndDivision = useMemo(
    () => hasDefaultCfas && hasDefaultDivision,
    [hasDefaultCfas, hasDefaultDivision]
  );

  // Handlers
  const onChangeText = (text: string, key: string) => {
    setNewCustomerInfo((prev) => ({ ...prev, [key]: text }));
  };

  const onValidateError = (isValid: boolean, key: string) => {
    setErrors((prev) => ({ ...prev, [key]: !isValid }));
  };

  const onAddCustomerPress = () => {
    if (hasBothDefaultCfasAndDivision) {
      const newCustomer = {
        senderWorkspaceId: workspaceId,
        phone: '091' + (newCustomerInfo?.mobile || ''),
        customerDetails: {
          name: newCustomerInfo?.contactName,
          companyName: newCustomerInfo?.firmName,
          telephone: '091' + newCustomerInfo?.mobile,
          customerCode: newCustomerInfo?.customerCode,
        },
      };

      createCustomersAPI({
        sellerWorkspaceId: workspaceId,
        customers: [newCustomer],
      });
    } else {
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.ASSIGN_CFA_SCREEN);
      dispatch(updateNewCustomerData(newCustomerInfo));
    }
  };

  useEffect(() => {
    handleCustomerCreation(
      createCustomersAPIResponse,
      navigation,
      loggedInUserType
    );
  }, [createCustomersAPIResponse]);

  // Return Values
  return {
    newCustomerInfo,
    errors,
    onChangeText,
    onValidateError,
    onAddCustomerPress,
    hasBothDefaultCfasAndDivision,
    isLoading: createCustomersAPIResponse.isLoading,
  };
};
