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

  const hasDefaultCfas = useAppSelector(getCustomerHasDefaultCfas);
  const hasDefaultDivision = useAppSelector(getCustomerHasDefaultDivision);
  const workspaceId = useAppSelector(getWorkspaceId);
  const loggedInUserType = useGetLoggedInUserType();

  const [createCustomersAPI, createCustomersAPIResponse] =
    useAddCustomersMutation();

  const [fetchCFAsLoaction, fetchCFAsLoactionResponse] =
    useLazyGetAllLocationsQuery();
  const [divisionsAPI, divisionsAPIResponse] = useLazyGetDivisionsQuery();

  useEffect(() => {
    fetchCFAsLoaction({
      workspaceId: workspaceId as string,
      isNoCache: true,
    });
  }, [workspaceId]);

  useEffect(() => {
    divisionsAPI({
      workspaceId,
      isNoCache: true,
    });
  }, []);

  useEffect(() => {
    if (
      fetchCFAsLoactionResponse.isSuccess &&
      fetchCFAsLoactionResponse.data?.cfas
    ) {
      const cfasDivisionData = fetchCFAsLoactionResponse.data?.cfas;
      const hasDefaultCfas = cfasDivisionData.some(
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
      const divisionData = divisionsAPIResponse.data.divisions;
      const showDivision = divisionData.some((item) => item.isDefault === true);
      dispatch(updateHasDefaultdivision(showDivision));
    }
  }, [divisionsAPIResponse]);

  const hasBothDefaultCfasAndDivision = useMemo(() => {
    return hasDefaultCfas && hasDefaultDivision;
  }, [hasDefaultCfas, hasDefaultDivision]);

  const onChangeText = (text: string, key: string) => {
    setNewCustomerInfo((prev) => ({
      ...prev,
      [key]: text,
    }));
  };

  const onValidateError = (isValid: boolean, key: string) => {
    setErrors((prev) => ({
      ...prev,
      [key]: !isValid,
    }));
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
