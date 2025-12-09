import { useRef } from 'react';
import { Button } from '@mui/material';
import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';

interface AddMemberDropDownProps {
  openMemberDrawer: {
    open: boolean;
    drawer: 'New' | 'Edit';
  };
  setOpenMemberDrawer: React.Dispatch<React.SetStateAction<any>>;
}

export const AddMemberDropDown: React.FC<AddMemberDropDownProps> = ({
  openMemberDrawer,
  setOpenMemberDrawer,
}) => {
  const dropdownRef = useRef(null);
  return (
    <div ref={dropdownRef} style={{ position: 'relative' }}>
      <div
        className="create-customer-button"
        onClick={() => {
          // setPopup(!popup);
          //   goToCreateSegment();
          setOpenMemberDrawer({
            open: true,
            drawer: 'New',
          });
        }}
      >
        <Button
          variant="outlined"
          startIcon={
            <SHARED_SVGS.AddCircleUnfilled
              color="#33a7e8"
              width={20}
              height={20}
            />
          }
          endIcon={null}
          sx={{
            color: '#33A7E8',
            textTransform: 'none',
            backgroundColor: openMemberDrawer ? '#e8f4fb' : '#e8f4fb',
            borderColor: openMemberDrawer ? 'transparent' : 'transparent',
            '&:hover': {
              backgroundColor: '#e0f2fe',
              borderColor: '#33A7E8',
            },
            fontSize: {
              xs: 14,
              sm: 14,
              md: 14,
              lg: 14,
              xl: 16,
            },
          }}
        >
          <span className="primary-font-semibold">Add Member</span>
        </Button>
      </div>
    </div>
  );
};
