import React from 'react';
import { Drawer } from '@mui/material';
import { TailSpin } from 'react-loader-spinner';
import { SHARED_SVGS } from '@zonofi/shared';
import './principal-user-drawer.scss';
import { usePrincipalUserDrawerHook } from './use-principal-user-drawer-hook';

interface PrincipalUserDrawerProps {
  open: boolean;
  onCloseDrawer: () => void;
  isLoading?: boolean;
}

export const PrincipalUserDrawer: React.FC<PrincipalUserDrawerProps> = ({
  open,
  onCloseDrawer,
  isLoading = false,
}) => {
  const { principalUserDetails } = usePrincipalUserDrawerHook();
  return (
    <Drawer
      open={open}
      onClose={() => {
        onCloseDrawer();
      }}
      anchor="right"
      PaperProps={{
        sx: {
          backgroundColor: '#ecf0f5',
          width: '35%',
          overflowX: 'hidden',
          zIndex: 999999,
        },
      }}
    >
      {isLoading ? (
        <div className="principal-user-drawer-spinner">
          <TailSpin height={26} width={26} color={'#0000FF'} />
        </div>
      ) : (
        <div className="principal-user-drawer-container">
          <div className="add-principal-modal-header">
            <div className="add-principal-modal-header-left primary-font-semibold">
              Add Principal User
            </div>
            <div className="add-principal-modal-header-right">
              <img src={SHARED_SVGS?.CloseIconNew} alt="shared-svg-close" />
              {/* <SHARED_SVGS.CloseGrey onClick={onClose} /> */}
            </div>
          </div>
          <div className="add-principal-modal-super-body">
            {principalUserDetails.map((item, index) => (
              <div key={index} className="add-principal-modal-super-body-item">
                <div className="add-principal-modal-super-body-item-title">
                  {item.title}
                </div>
                <div className="add-principal-modal-super-body-item-content">
                  {item.titleObj.map((detail, idx) => (
                    <div
                      key={idx}
                      className="add-principal-modal-super-body-item-content-row"
                    >
                      <span className="primary-font-semibold">
                        {detail.name}:
                      </span>
                      <span>{detail.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Drawer>
  );
};
