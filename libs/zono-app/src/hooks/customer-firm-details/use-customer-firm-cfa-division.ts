import { useState, useEffect, useCallback } from 'react';
import { DivisionDaum, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  dispatch,
  getDivisionListData,
  getSellerCustomerDetail,
  updateShowDivisionIdsData,
  updateSelectedCfaWithDivisions,
  getSelectedCfaWithDivisions,
  updateShowLoaderState,
  Location,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';

interface UseCustomerFirmCfaDivisionProps {
  onCfasDivisionSave: (item: any) => void;
  onCfasDivisionRemove: (item: any) => void;
}

export const useCustomerFirmCfaDivision = ({
  onCfasDivisionSave,
  onCfasDivisionRemove,
}: UseCustomerFirmCfaDivisionProps) => {
  const getSellerCustomer = useAppSelector(getSellerCustomerDetail);
  const divisionData = useAppSelector(getDivisionListData);
  const selectedCfaDivisions = useAppSelector(getSelectedCfaWithDivisions);

  const [cfaData, setCfaData] = useState([]);
  const [editCfaId, setEditCfaId] = useState<string | null>(null);

  const { cfa } = getSellerCustomer ?? {};
  const totalCFAs = cfa?.length || '0';
  const totalDivisions = cfa?.reduce(
    (sum, cfaItem) => sum + cfaItem.divisions?.length || 0,
    0
  );

  useEffect(() => {
    if (!isEmpty(cfa)) {
      setCfaData(cfa);
    }
  }, [cfa]);

  const handleEditPress = (id: string) => {
    setEditCfaId(editCfaId === id ? null : id);
  };

  const handleCancelPress = (id: string) => {
    setEditCfaId(null);
  };

  const onDivisionSelection = useCallback(
    (cfa: Location, division: DivisionDaum) => {
      dispatch(
        updateSelectedCfaWithDivisions({
          cfa,
          division,
          type: 'single',
        })
      );
    },
    [dispatch]
  );

  const onShowDivisionPress = useCallback(
    (item: Location) => {
      setEditCfaId(null);
      dispatch(updateShowDivisionIdsData({ idToCheck: item.id }));
    },
    [dispatch]
  );

  const onSaveCfaDivisionsPress = useCallback(
    (id: string) => {
      dispatch(
        updateShowLoaderState({
          key: 'saveLoader',
          value: true,
        })
      );
      const newCfaData = selectedCfaDivisions.map((cfa) => ({
        cfaCode: cfa.fulfillmentLocationCode,
        divisionCodes: cfa.division
          .filter((division) => division.id !== '0' && division.code !== '')
          .map((division) => ({
            code: division.code,
          })),
      }));
      onCfasDivisionSave?.(newCfaData);
    },
    [selectedCfaDivisions, onCfasDivisionSave]
  );

  const onRemoveCfaPress = useCallback(
    (id: string) => {
      dispatch(
        updateShowLoaderState({
          key: 'removeLoader',
          value: true,
        })
      );
      const newCfaData = selectedCfaDivisions
        .filter((cfa) => cfa.id !== id)
        .map((cfa) => ({
          cfaCode: cfa.fulfillmentLocationCode,
          divisionCodes: cfa.division.map((division) => ({
            code: division.code,
          })),
        }));
      onCfasDivisionRemove?.(newCfaData);
    },
    [selectedCfaDivisions, onCfasDivisionRemove]
  );

  return {
    cfaData,
    totalCFAs,
    totalDivisions,
    editCfaId,
    handleEditPress,
    handleCancelPress,
    onDivisionSelection,
    onShowDivisionPress,
    onSaveCfaDivisionsPress,
    onRemoveCfaPress,
    divisionData,
  };
};
