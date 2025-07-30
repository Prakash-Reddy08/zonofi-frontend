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
  principalUserId?: string;
  editHandle: () => void;
}

export const PrincipalUserDrawer: React.FC<PrincipalUserDrawerProps> = ({
  open,
  onCloseDrawer,
  isLoading = false,
  principalUserId = '',
  editHandle,
}) => {
  const { principalUserDetails } = usePrincipalUserDrawerHook({
    principalUserId,
  });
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
          add-principal-modal-super
          <TailSpin height={26} width={26} color={'#0000FF'} />
        </div>
      ) : (
        <div className="principal-user-drawer-container">
          <div className="add-principal-modal-header">
            <div className="add-principal-modal-header-left primary-font-semibold">
              Principal User Details
            </div>
            <div className="add-principal-modal-header-right">
              <SHARED_SVGS.EditIcon
                title="edit"
                width={24}
                height={24}
                onClick={() => {
                  editHandle();
                }}
              />
              <img
                src={SHARED_SVGS?.CloseIconNew}
                alt="shared-svg-close"
                onClick={() => onCloseDrawer()}
              />
              {/* <SHARED_SVGS.CloseGrey onClick={onClose} /> */}
            </div>
          </div>
          <div className="add-principal-modal-super-body">
            {principalUserDetails.map((item, index) => (
              <div key={index} className="add-principal-modal-super-body-item">
                <div className="add-principal-modal-super-body-item-title primary-font-regular">
                  {item.title}
                </div>
                <div className="add-principal-modal-super-body-item-content">
                  {item.titleObj.map((detail, idx) => (
                    <div
                      key={idx}
                      className="add-principal-modal-super-body-item-content-row"
                    >
                      <span className=" add-principal-modal-super-body-item-content-row-head primary-font-regular">
                        {detail.name}
                      </span>
                      <span className="add-principal-modal-super-body-item-content-row-value primary-font-regular">
                        {detail.value}
                      </span>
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
