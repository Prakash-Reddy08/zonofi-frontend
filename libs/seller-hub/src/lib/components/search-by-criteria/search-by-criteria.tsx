import React, { useEffect, useMemo, useState } from 'react';
import { View } from '../../common';
import { SVGS } from '../../assets';
import { ReactComponent as CrossIcon } from '@zonofi/svg-icons/cross-icon.svg';
import './search-by-criteria.scss';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import Popover from '@mui/material/Popover';

export interface SearchCriteriaItems {
  id: string;
  name: string;
  placeholder: string;
  searchResults: [];
  onSearch: (searchKey: string) => void;
}

interface SearchByCriteriaProps {
  criterias: SearchCriteriaItems[];
  onSelectCriteria: (id: string) => void;
  selectedCriteria: string;
  onUpdateSearchParameter: (
    parmamId: string,
    value: string,
    updateSearchValue?: string
  ) => void;
  onSearchCancel: () => void;
  searchKey?: string;
  setSearchKey?: (val: string) => void;
  onRemoveSearchKey?: () => void;
}

export const SearchByCriteria: React.FC<SearchByCriteriaProps> = ({
  criterias,
  onSelectCriteria,
  selectedCriteria,
  onUpdateSearchParameter,
  onSearchCancel,
  searchKey = '',
  setSearchKey = () => {},
  onRemoveSearchKey = () => {},
}) => {
  const [anchorEl, setAnchorEl] = useState<HTMLDivElement | null>(null);
  const open = Boolean(anchorEl);

  const handleClose = () => {
    setAnchorEl(null);
  };

  const currentCriteria = useMemo(() => {
    const selected = criterias.find(({ id }) => id === selectedCriteria);
    return selected ?? criterias[0];
  }, [selectedCriteria, criterias]);

  const onChangeCriteria = (id: string) => {
    onSelectCriteria(id);
    setSearchKey('');
    onUpdateSearchParameter(id, '');
    handleClose();
  };

  useEffect(() => {
    if (searchKey?.length === 0) {
      onRemoveSearchKey();
    }
  }, [searchKey]);

  return (
    <div className="search-by-criteria">
      <div className="font-regular">{`Search By ${currentCriteria.name}`}</div>
      <View className="search-by-criteria-container">
        <div className="search-by-criteria-search-bar">
          <div
            className="drop-down-arrow"
            onClick={(e) => setAnchorEl(e.currentTarget)}
          >
            {open ? (
              <KeyboardArrowUpIcon fontSize="small" sx={{ color: 'black' }} />
            ) : (
              <KeyboardArrowDownIcon fontSize="small" sx={{ color: 'black' }} />
            )}
          </div>
          <div className="divider" />
          <div className="search-bar">
            <img src={SVGS.SearchIcon} alt="search" />
            <input
              type="text"
              className="search-input font-medium"
              placeholder={currentCriteria.placeholder}
              value={searchKey}
              onChange={(e) => {
                setSearchKey(e.target.value);
                onUpdateSearchParameter(selectedCriteria, e.target.value);
              }}
            />
            {searchKey && (
              <CrossIcon
                color="#000"
                onClick={() => {
                  setSearchKey('');
                  onRemoveSearchKey();
                }}
                height={16}
                width={16}
                className="cross-icon"
              />
            )}
          </div>
        </div>
        <div
          className="font-medium cancel-text"
          onClick={() => {
            setSearchKey('');
            onSearchCancel?.();
          }}
        >
          Cancel
        </div>
      </View>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        disableRestoreFocus
      >
        <div className="criteria-dropdown">
          <div className="heading font-regular">Search By</div>
          {criterias.map(({ id, name }) => (
            <div
              className="item font-regular"
              onClick={() => onChangeCriteria(id)}
              key={id}
            >
              {name}
            </div>
          ))}
        </div>
      </Popover>
    </div>
  );
};
