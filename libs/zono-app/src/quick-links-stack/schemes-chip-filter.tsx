import {
  dispatch,
  getSelectedFilterChip,
  updateSelectedFilterChip,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { SVGS } from '../assets';
import { ChipsFilterView } from '../common';

const schemeChips = [
  {
    id: 'All',
    title: 'All',
  },
  {
    id: 'Active',
    title: 'Active',
    icon: <SVGS.Active />,
  },
  {
    id: 'Coming Soon',
    title: 'Coming Soon',
    icon: <SVGS.ExpiringSoon />,
  },
  {
    id: 'Expired',
    title: 'Expired',
    icon: <SVGS.Expired />,
  },
];

export const SchemeChipsComponent: React.FC = () => {
  const selectedChip = useAppSelector(getSelectedFilterChip);
  const [selectedChipIds, setSelectedChipIds] = React.useState([selectedChip]);
  const handleChipPress = (chipText: string) => {
    dispatch(updateSelectedFilterChip(chipText));
  };

  React.useEffect(() => {
    setSelectedChipIds([selectedChip]);
  }, [selectedChip]);

  return (
    <ChipsFilterView
      selectedIds={selectedChipIds}
      chipsList={schemeChips}
      onPress={(item) => handleChipPress(item.id)}
    />
  );
};
