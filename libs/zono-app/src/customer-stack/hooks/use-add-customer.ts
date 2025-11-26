import { useState, useMemo, useEffect, useCallback } from 'react';
import {
  getCustomerHasDefaultCfas,
  getCustomerHasDefaultDivision,
  getWorkspaceId,
  useAppSelector,
  updateNewCustomerData,
  dispatch,
  useGetLoggedInUserType,
  useCreateNewCustomerMutation,
  getCurrentAddress,
  updateCurrentAddress,
} from '@zonofi/seller-rtk-store';
import { handleCustomerCreation } from '../helper';
import { ZONOAPPROUTES } from '../../constants';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { ImportSourceEnum } from '../../types';
import { appendCountryCode } from '@zonofi/common';

export const useAddCustomer = ({
  route,
}: {
  route?: { id: string; name: string };
}) => {
  const navigation = useNavigation();

  useFocusEffect(
    useCallback(() => {
      return () => dispatch(updateCurrentAddress(''));
    }, [])
  );

  // State Management
  const [newCustomerInfo, setNewCustomerInfo] = useState({
    companyName: '',
    contactName: '',
    mobile: '',
    customerCode: '',
    address: '',
    email: '',
  });

  const [errors, setErrors] = useState({
    companyName: true,
    contactName: true,
    mobile: true,
    customerCode: true,
  });

  // Selectors
  const hasDefaultCfas = useAppSelector(getCustomerHasDefaultCfas);
  const hasDefaultDivision = useAppSelector(getCustomerHasDefaultDivision);
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentAddress = useAppSelector(getCurrentAddress);
  const loggedInUserType = useGetLoggedInUserType();

  // API Hooks
  const [createCustomersAPI, createCustomersAPIResponse] =
    useCreateNewCustomerMutation();

  // Derived Data
  const hasBothDefaultCfasAndDivision = useMemo(
    () => hasDefaultCfas && hasDefaultDivision,
    [hasDefaultCfas, hasDefaultDivision]
  );

  useEffect(() => {
    if (currentAddress) {
      setNewCustomerInfo((prev) => ({ ...prev, address: currentAddress }));
    }
  }, [currentAddress]);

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
        phone: appendCountryCode(newCustomerInfo?.mobile),
        customerDetails: {
          name: newCustomerInfo?.contactName,
          companyName: newCustomerInfo?.companyName,
          telephone: appendCountryCode(newCustomerInfo?.mobile),
          customerCode: newCustomerInfo?.customerCode,
          importSource: ImportSourceEnum.MANUAL,
          ...(newCustomerInfo?.email ? { email: newCustomerInfo?.email } : {}),
          ...(newCustomerInfo?.address
            ? { physicalAddress: { address1: newCustomerInfo?.address } }
            : {}),
        },
      };

      createCustomersAPI(newCustomer);
    } else {
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.ASSIGN_CFA_SCREEN);
      dispatch(updateNewCustomerData(newCustomerInfo));
    }
  };

  useEffect(() => {
    if (
      createCustomersAPIResponse.isSuccess ||
      createCustomersAPIResponse.isError
    ) {
      handleCustomerCreation(
        createCustomersAPIResponse,
        navigation,
        loggedInUserType,
        route
      );
    }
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
