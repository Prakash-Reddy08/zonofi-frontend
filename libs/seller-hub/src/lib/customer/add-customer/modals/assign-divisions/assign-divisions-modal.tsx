import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import './assign-divisions-modal.scss';
import { TouchableOpacity } from '../../../../common';
import { CommonButton, Divider } from '../../../../components';
import {
  Divisions,
  getWorkspaceId,
  useAppSelector,
  useLazyGetDivisionsQuery,
} from '@zonofi/zono-money-store';
import { SVGS } from '../../../../assets';

interface AssignDivisionModalProps {
  open: boolean;
  onClose: () => void;
  selectedCfa?: {
    id: string;
    cfa: string;
  } | null;
}

export const AssignDivisionModal: React.FC<AssignDivisionModalProps> = ({
  open,
  onClose,
  selectedCfa,
}) => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const [divisionsData, setDivisionsData] = useState<Divisions[]>([]);
  const [selectedDivisionIds, setSelectedDivisionIds] = useState<
    {
      id: string;
      name: string;
      code: string;
    }[]
  >([]);

  const [fetchDivisionsAPI, fetchDivisionsAPIResponse] =
    useLazyGetDivisionsQuery();

  useEffect(() => {
    if (sellerWorkspaceId) {
      fetchDivisionsAPI({ workspaceId: sellerWorkspaceId });
    }
  }, []);

  useEffect(() => {
    if (
      fetchDivisionsAPIResponse.isSuccess &&
      fetchDivisionsAPIResponse.data?.divisions
    ) {
      setDivisionsData(fetchDivisionsAPIResponse.data.divisions);
    }
  }, [fetchDivisionsAPIResponse]);

  const onDivisionPress = (division: Divisions) => {
    setSelectedDivisionIds((prev) => {
      const exists = prev.find((d) => d.id === division.id);

      if (exists) {
        return prev.filter((d) => d.id !== division.id);
      }

      return [
        ...prev,
        {
          id: division.id,
          name: division.name,
          code: division.code,
        },
      ];
    });
  };

  const onSelectAllPress = () => {
    setSelectedDivisionIds(
      divisionsData.map((division) => ({
        id: division.id,
        name: division.name,
        code: division.code,
      }))
    );
  };

  const onAssignDivisionsPress = () => {};

  return (
    <SwipeableDrawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      onOpen={() => {}}
      disableSwipeToOpen
      PaperProps={{ className: 'division-modal__drawer' }}
    >
      <Box className="division-modal__container">
        <div className="division-modal__header">
          <TouchableOpacity onPress={onClose}>
            <div className="division-modal__header--text close-button font-semibold">
              {'Close'}
            </div>
          </TouchableOpacity>
          <div className="division-modal__header--text font-semibold">
            {'Select Divisions'}
          </div>
          <TouchableOpacity onPress={onSelectAllPress}>
            <div className="division-modal__header--text select-button font-semibold">
              {'Select all'}
            </div>
          </TouchableOpacity>
        </div>
        <Divider />

        <div className="division-list__container">
          {divisionsData && divisionsData.length > 0 && (
            <div className="division-list__container--header font-semibold">{`${divisionsData.length} Division`}</div>
          )}

          <div className="division-list__view">
            {divisionsData.map((division) => {
              const isSelected = selectedDivisionIds.some(
                (d) => d.id === division.id
              );

              return (
                <TouchableOpacity
                  key={division?.id}
                  className="division-list__view--items"
                  onPress={() => onDivisionPress(division)}
                >
                  <img
                    src={isSelected ? SVGS.CheckboxBlack : SVGS.UncheckedBox}
                  />
                  <div className="division-list__view--division-text font-semibold">
                    {division.name}
                  </div>
                </TouchableOpacity>
              );
            })}
          </div>

          <CommonButton
            text={'Assign Divisions'}
            onPress={onAssignDivisionsPress}
            disabled={divisionsData?.length === 0}
          />
        </div>
      </Box>
    </SwipeableDrawer>
  );
};
