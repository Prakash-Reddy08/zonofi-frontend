import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { selectedDivisionList } from '../../../types';

export const useCfaDivisionDropDown = ({
  activeList,
  setSelectedDivisions,
  supplierId,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [divisionsAPI, divisionsAPIResponse] = useLazyGetDivisionsQuery();
  const [divisionDetails, setDivisionDetails] = useState<
    selectedDivisionList[]
  >([]);

  useEffect(() => {
    if (!selectedPrincipal?.sellerId) return;

    divisionsAPI({
      workspaceId: selectedPrincipal.sellerId,
      sortBy: 'createdDate',
      ...(searchTerm ? { searchKey: searchTerm } : {}),
    });
  }, [searchTerm, selectedPrincipal?.sellerId, divisionsAPI]);

  useEffect(() => {
    if (divisionsAPIResponse?.isSuccess) {
      const divisionsRes = divisionsAPIResponse?.data?.divisions.map(
        (eachDivision) => {
          return {
            code: eachDivision?.code,
            name: eachDivision?.name,
          };
        }
      );

      setDivisionDetails(divisionsRes);
    }
  }, [divisionsAPIResponse]);

  const onBlurFn = (val: { code: string; name: string }[]) => {
    const updatedVal = val?.filter((each) => each?.code !== '__select_all__');
    if (supplierId) {
      setSelectedDivisions((prev) => {
        return {
          ...prev,
          [supplierId]: updatedVal,
        };
      });
    }
  };

  const handleSelectAllCheckBox = (status: boolean) => {
    setSelectedDivisions((prev) => {
      return {
        ...prev,
        [supplierId]: status ? [] : divisionDetails,
      };
    });
  };

  const cfaDivisionDrownfnProps = {
    name: 'cfaDivision',
    label: 'cfaDivision',
    onBlur: onBlurFn,
    onDelete: () => {},
    onOpen: () => {},
    isUpdatingVal: divisionsAPIResponse?.isLoading,
    folders: [],
    groups: [],
    value: activeList?.map((i) => {
      return {
        label: i?.name,
        val: i?.code,
      };
    }),
    options:
      divisionsAPIResponse?.data?.divisions?.map((i) => {
        return {
          label: i?.name,
          val: i?.code,
        };
      }) || [],
    isLoadingOptions: divisionsAPIResponse?.isLoading,
  };

  return {
    inputRef,
    searchTerm,
    setSearchTerm,
    divisionDetails,
    cfaDivisionDrownfnProps,
    handleSelectAllCheckBox,
  };
};
