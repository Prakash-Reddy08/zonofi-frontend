import { useReactTableCell } from '@zonofi/seller-utilities';
import { DispatchNoteConfig } from '../config/dispatch-note-config';
import { useState } from 'react';
import { SHARED_SVGS } from '@zonofi/shared';

const useDispatchNote = () => {
  const [sortDirection, setSortDirection] = useState<string>('DESC');
  const checkboxData = {
    checkboxIcon: true
      ? true
        ? SHARED_SVGS.CheckBoxBlueSVG
        : SHARED_SVGS.Neutral
      : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {},
  };
  const columns = useReactTableCell(
    DispatchNoteConfig,
    () => {},
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    '',
    checkboxData
  );

  return {
    columns,
  };
};

export default useDispatchNote;
