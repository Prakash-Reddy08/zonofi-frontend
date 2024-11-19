import {
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  useLazyGetDivisionsQuery,
  useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';
import { useAddProductContext } from './add-product-context';
import React from 'react';

export const useCustomerDivisionFetch = () => {
  const {
    setDivisionList,
    setSelectedDivisionId,
    setCfaWithMOQ,
    selectedCfaWithMOQ,
    setSelectedCfaWithMOQ,
  } = useAddProductContext();
  const workspaceId = useAppSelector(getWorkspaceId);
  const channel = useAppSelector(getCurrentChannel);
  const { customerId } = channel || {};
  const [divisionsAPI, divisionApiRes] = useLazyGetDivisionsQuery();
  const [fetchCustomerDetails, customerDetailsRes] =
    useLazySearchCustomerQuery();

  React.useEffect(() => {
    divisionsAPI({
      workspaceId,
    });

    fetchCustomerDetails({
      workspaceId: workspaceId,
      inviteId: customerId || '',
      includeInactive: true,
      includeCFA: true,
    });
  }, []);

  React.useEffect(() => {
    if (customerDetailsRes.isSuccess && divisionApiRes.isSuccess) {
      const customerCfaData =
        customerDetailsRes.data.cfa?.flatMap((currCFA) =>
          currCFA.divisions.map((div) => ({
            name: currCFA.name,
            cfaId: currCFA.id,
            divisionId: div.id,
            cfaCode: currCFA.cfaCode,
            divisionName: div.name,
            divisionCode: div.code,
            divionsCount: currCFA?.divisions?.length,
            moq: '1',
          }))
        ) || [];

      const tempCustomerAssignedDivisions =
        divisionApiRes.data.divisions.filter((division) =>
          customerCfaData?.find(
            (curDivision) => curDivision.divisionId === division.id
          )
        );

      setDivisionList(tempCustomerAssignedDivisions);

      if (
        tempCustomerAssignedDivisions.length &&
        tempCustomerAssignedDivisions?.[1]?.id
      ) {
        const filteredCfaList = customerCfaData.filter(
          (cfa) => cfa.divisionId === tempCustomerAssignedDivisions[1].id
        );
        console.log('filteredCfaList ', filteredCfaList);
        setCfaWithMOQ(filteredCfaList);
        setSelectedDivisionId(tempCustomerAssignedDivisions[1].id);

        if (!selectedCfaWithMOQ.length && filteredCfaList.length) {
          setSelectedCfaWithMOQ([filteredCfaList[0]]);
        }
      }
    }
  }, [customerDetailsRes, divisionApiRes]);
};
