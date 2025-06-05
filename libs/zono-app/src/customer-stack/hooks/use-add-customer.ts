import { useState, useMemo, useEffect } from 'react';
import {
  getCustomerHasDefaultCfas,
  getCustomerHasDefaultDivision,
  getWorkspaceId,
  useAppSelector,
  updateNewCustomerData,
  dispatch,
  useGetLoggedInUserType,
  useCreateNewCustomerMutation,
} from '@zonofi/seller-rtk-store';
import { handleCustomerCreation } from '../helper';
import { ZONOAPPROUTES } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import { ImportSourceEnum } from '../../types';

export const useAddCustomer = () => {
  const navigation = useNavigation();

  // State Management
  const [newCustomerInfo, setNewCustomerInfo] = useState({
    firmName: '',
    contactName: '',
    mobile: '',
    customerCode: '',
    address: '',
    email: ''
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
    useCreateNewCustomerMutation();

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
          importSource: ImportSourceEnum.MANUAL,
          ...(newCustomerInfo?.email ? {
            email: newCustomerInfo?.email
          } : {})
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
        loggedInUserType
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
