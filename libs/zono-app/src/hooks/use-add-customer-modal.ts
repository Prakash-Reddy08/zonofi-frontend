import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  useAppSelector,
  dispatch,
  getSelectedCfaDivision,
  updateSelectedCfaDivisionDetails,
} from '@zonofi/seller-rtk-store';
import { CfaData, DivisionItem } from '@zonofi/seller-rtk-store';
import { Strings } from '../locales';
import { uniqBy, isEmpty } from 'lodash';

interface UseCustomerModalResult {
  newCustomerInfo: {
    firmName: string;
    contactName: string;
    mobile: string;
    customerCode: string;
  };
  errors: {
    firmName: boolean;
    contactName: boolean;
    mobile: boolean;
    customerCode: boolean;
  };
  isFormValid: boolean;
  cfaDivisionData: CfaData[];
  onChangeText: (text: string, key: string) => void;
  onValidateError: (isValid: boolean, key: string) => void;
  onDivisionPress: (
    item: DivisionItem,
    index: number,
    cfaIndex: number,
  ) => void;
  onRemovePress: (item: any) => void;
  onShowDivisionPress: (index: number) => void;
  setNewCustomerInfo: React.Dispatch<
    React.SetStateAction<{
      firmName: string;
      contactName: string;
      mobile: string;
      customerCode: string;
    }>
  >;
  setCfaDivisionData: React.Dispatch<React.SetStateAction<CfaData[]>>;
}

export const useCustomerModal = (): UseCustomerModalResult => {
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

  const isFormValid = useMemo(
    () => !Object.values(errors).some((error) => error === true),
    [errors],
  );

  const [cfaDivisionData, setCfaDivisionData] = useState<CfaData[]>([]);
  const selectedCfaDivision = useAppSelector(getSelectedCfaDivision) ?? [];

  useEffect(() => {
    if (!isEmpty(selectedCfaDivision)) {
      const updatedData = selectedCfaDivision.map((item: CfaData) => {
        const uniqueDivisions = uniqBy(item.divisionData, 'id');
        const divisionsWithAll = [
          { name: Strings.ALL_DIVISIONS, id: 0, isSelected: false },
          ...uniqueDivisions.map((subItem: any) => ({
            ...subItem,
            showDivision: false,
            isSelected: false,
          })),
        ];
        return { ...item, divisionData: divisionsWithAll };
      });

      //@ts-ignore
      setCfaDivisionData(updatedData);
    }
  }, [selectedCfaDivision]);

  const onChangeText = useCallback((text: string, key: string) => {
    setNewCustomerInfo((prev) => ({
      ...prev,
      [key]: text,
    }));
  }, []);

  const onValidateError = (isValid: boolean, key: string) => {
    setErrors((prev) => ({
      ...prev,
      [key]: !isValid,
    }));
  };

  const onDivisionPress = (
    item: DivisionItem,
    index: number,
    cfaIndex: number,
  ) => {
    setCfaDivisionData((prevData) =>
      prevData.map((cfa, prevCfaIndex) => {
        if (prevCfaIndex === cfaIndex) {
          if (item.id === 0) {
            const updatedDivisions = cfa.divisionData.map((division: any) => ({
              ...division,
              isSelected: !item.isSelected,
            }));
            return { ...cfa, divisionData: updatedDivisions };
          } else {
            const updatedDivisions = cfa.divisionData.map(
              (division: { isSelected: any }, divIndex: number) =>
                divIndex === index
                  ? { ...division, isSelected: !division.isSelected }
                  : division,
            );
            return { ...cfa, divisionData: updatedDivisions };
          }
        }
        return cfa;
      }),
    );
  };

  const onRemovePress = (item: any) => {
    const updatedData = cfaDivisionData.filter((cfa) => cfa?.id !== item?.id);
    setCfaDivisionData(updatedData);
    dispatch(updateSelectedCfaDivisionDetails(updatedData));
  };

  const onShowDivisionPress = (index: number) => {
    setCfaDivisionData((prevCfaData) =>
      prevCfaData.map((cfa, idx) => ({
        ...cfa,
        showDivision: idx === index ? !cfa.showDivision : false,
      })),
    );
  };

  return {
    newCustomerInfo,
    errors,
    isFormValid,
    cfaDivisionData,
    onChangeText,
    onValidateError,
    onDivisionPress,
    onRemovePress,
    setCfaDivisionData,
    setNewCustomerInfo,
    onShowDivisionPress,
  };
};
