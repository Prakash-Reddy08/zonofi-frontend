import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';
import { selectedDivisionList } from '../../../types';
import { debounce } from 'lodash';

interface useCfaDivisionDropDown {
  activeList: selectedDivisionList[];
  setSelectedDivisions: (value: any) => void;
  supplierId: string;
}

export const useCfaDivisionDropDown = ({
  activeList,
  setSelectedDivisions,
  supplierId,
}: useCfaDivisionDropDown) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [divisionsAPI, divisionsAPIResponse] = useLazyGetDivisionsQuery();
  const [divisionDetails, setDivisionDetails] = useState<
    selectedDivisionList[]
  >([]);

  const onBlurFn = (val: { code: string; name: string }[]) => {
    if (supplierId) {
      setSelectedDivisions((prev) => {
        return {
          ...prev,
          [supplierId]: val,
        };
      });
    }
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
  const [val, setVal] = useState<
    { label: string; val: string; info?: string; icon?: any }[]
  >([...(cfaDivisionDrownfnProps?.value ?? [])]);

  const debounceSearch = React.useMemo(
    () =>
      debounce((sellerId, search) => {
        divisionsAPI({
          workspaceId: sellerId,
          sortBy: 'createdDate',
          ...(search ? { searchKey: search } : {}),
        });
      }, 600),
    []
  );

  useEffect(() => {
    if (!selectedPrincipal?.sellerId) return;

    debounceSearch(selectedPrincipal.sellerId, searchTerm);
  }, [searchTerm, selectedPrincipal?.sellerId, debounceSearch]);

  // optional: cleanup debounce on unmount
  useEffect(() => {
    return () => {
      debounceSearch.cancel();
    };
  }, [debounceSearch]);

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

  const handleSelectAllCheckBox = () => {
    const updateSetVal = divisionDetails?.map((each) => ({
      label: each?.name,
      val: each?.code,
    }));
    setVal(updateSetVal);
    setSelectedDivisions((prev) => {
      return {
        ...prev,
        [supplierId]: divisionDetails,
      };
    });
  };

  return {
    searchTerm,
    setSearchTerm,
    cfaDivisionDrownfnProps,
    handleSelectAllCheckBox,
    val,
    setVal,
  };
};
