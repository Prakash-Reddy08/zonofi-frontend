import { Drawer } from '@mui/material';
import React from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import './whatsapp-template-list-details.scss';

interface WabaTemplateDetailsProps {
  whatsappTemplateDrawer: boolean;
  setWhatsappTemplateDrawer: (value: boolean) => void;
}

export const WabaTemplateDetails: React.FC<WabaTemplateDetailsProps> = ({
  whatsappTemplateDrawer,
  setWhatsappTemplateDrawer,
}) => {
  return (
    <Drawer
      open={whatsappTemplateDrawer}
      onClose={() => setWhatsappTemplateDrawer(false)}
      anchor="right"
      PaperProps={{
        sx: {
          width: '85%',
          height: '100vh',
          overflowX: 'hidden',
          zIndex: 999999,
          backgroundColor: '#ECF0F5',
        },
      }}
    >
      <div>
        <div className="template-details-container">
          <div className="template-container-headerleft">
            <img
              src={SHARED_SVGS?.EditPencilIcon}
              alt="editPencil"
              width={20}
              height={20}
            />
            <span className='template-container-headerleft-text"'>
              Modify Template
            </span>
          </div>
          <img
            src={SHARED_SVGS?.CloseCrossIcon}
            alt="closeCross"
            width={20}
            height={20}
            onClick={() => setWhatsappTemplateDrawer(false)}
          />
        </div>
        <div className="template-container-details">
          <div className="template-left-container-details"></div>
        </div>
      </div>
    </Drawer>
  );
};
