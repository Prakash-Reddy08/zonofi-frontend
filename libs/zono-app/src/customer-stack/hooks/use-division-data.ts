import { useEffect, useState } from 'react';
import {
  dispatch,
  updateSelectedCfaWithDivisions,
  removeCfaItem,
  updateShowDivisionIdsData,
  useAppSelector,
  getNewCustomerData,
  getWorkspaceId,
  getSelectedCfaWithDivisions,
  showToast,
  ErrorVariants,
  useGetLoggedInUserType,
  updateAllSelectedItem,
  Location,
  DivisionDaum,
  useCreateNewCustomerMutation,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';
import { Strings } from '../../locales';
import { handleCustomerCreation } from '../helper';
import { ImportSourceEnum } from '../../types';

export const useDivisionData = (data: any) => {
  const navigation = useNavigation();
  const newCustomerInfo = useAppSelector(getNewCustomerData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedCfaDivisions = useAppSelector(getSelectedCfaWithDivisions);
  const loggedInUserType = useGetLoggedInUserType();

  const [createCustomersAPI, createCustomersAPIResponse] =
    useCreateNewCustomerMutation();

  const [cfaDivisionData, setCfaDivisionData] = useState<Location[]>([]);

  useEffect(() => {
    return () => {
      dispatch(updateSelectedCfaWithDivisions({ type: 'empty' }));
    };
  }, []);

  useEffect(() => {
    if (data?.length > 0) {
      setCfaDivisionData(data);
    }
  }, [data]);

  const onDivisionPress = (cfa: Location, division: DivisionDaum) => {
    dispatch(updateSelectedCfaWithDivisions({ cfa, division, type: 'single' }));
  };

  const onRemovePress = (item: Location) => {
    const updatedData = cfaDivisionData.filter((cfa) => cfa?.id !== item?.id);
    dispatch(removeCfaItem(item));
    dispatch(updateAllSelectedItem(item));
    setCfaDivisionData(updatedData);
  };

  const onShowDivisionPress = (item: Location) => {
    dispatch(updateShowDivisionIdsData({ idToCheck: item.id }));
  };

  const onAddCustomer = () => {
    const newCfaData = selectedCfaDivisions.map((cfa) => ({
      cfaCode: cfa.fulfillmentLocationCode,
      divisionCodes: cfa.division
        .filter((division) => division.id !== '0' && division.code !== '')
        .map((division) => ({ code: division.code })),
    }));

    const newCustomer = {
      senderWorkspaceId: workspaceId,
      phone: '091' + (newCustomerInfo?.mobile || ''),
      customerDetails: {
        name: String(newCustomerInfo?.contactName),
        companyName: String(newCustomerInfo?.companyName),
        telephone: '091' + newCustomerInfo?.mobile,
        customerCode: String(newCustomerInfo?.customerCode),
        importSource: ImportSourceEnum.MANUAL,
      },
      cfa: newCfaData,
    };

    if (
      newCfaData.length > 0 &&
      newCfaData.every((cfa) => cfa.divisionCodes.length > 0)
    ) {
      createCustomersAPI(newCustomer);
    } else {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.SELECT_CFAS_DIVISION,
          responseStatus: 'ERROR',
          type: ErrorVariants.DANGER,
        }),
      );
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
      );
    }
  }, [createCustomersAPIResponse]);

  return {
    cfaDivisionData,
    onDivisionPress,
    onRemovePress,
    onShowDivisionPress,
    onAddCustomer,
    isLoading: createCustomersAPIResponse.isLoading,
  };
};
