import React, { useEffect, useRef, useState } from 'react';
import './criteria-list.scss';
import { isEmpty } from 'lodash';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { transparent } from 'react-native-paper/lib/typescript/styles/colors';

interface CriteriaListProps {
  category: string;
  criteriaList: string[];
}

export const CriteriaList: React.FC<CriteriaListProps> = ({
  category,
  criteriaList,
}) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleMoreClick = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => {
    event.stopPropagation();
    if (anchorEl) {
      setAnchorEl(null);
    } else {
      setAnchorEl(event.currentTarget);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        handleMenuClose();
      }
    };

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  return (
    <div className="criteria-list">
      {isEmpty(criteriaList) ? (
        '-'
      ) : (
        <div className="criteria-list-content">
          <span className="criteria-list-content-items primary-font-regular">
            {criteriaList?.slice(0, 2).join(', ')}
            {criteriaList?.length > 2 && <span>,</span>}
          </span>
          {criteriaList?.length > 2 && (
            <span
              className="primary-font-semibold criteria-list-content-count"
              onClick={handleMoreClick}
            >{`+${criteriaList?.length - 2}`}</span>
          )}
        </div>
      )}
      <div className="criteria-list-menu" ref={menuRef}>
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={() => {
            setAnchorEl(null);
          }}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          disablePortal={false} // Ensure the menu is rendered in the body, not inside the parent
          disableEnforceFocus={true}
          disableAutoFocusItem={true}
          sx={{
            zIndex: 2000, // Higher than the drawer's z-index
            position: 'inherit',
          }}
        >
          <div className="criteria-list-menu-body">
            <span className="criteria-list-menu-body-header">
              {criteriaList?.length - 2}
            </span>
            <div className="criteria-list-menu-body-content">
              {criteriaList?.slice(2, criteriaList?.length)?.map((item) => {
                return (
                  <MenuItem
                    onMouseDown={(e) => {
                      e.stopPropagation(); // Stop event bubbling
                      setAnchorEl(null);
                    }}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      '&:hover': {
                        backgroundColor: 'transparent',
                      },
                    }}
                    className="primary-font-regular "
                  >
                    {item}
                  </MenuItem>
                );
              })}
            </div>
          </div>
        </Menu>
      </div>
    </div>
  );
};
