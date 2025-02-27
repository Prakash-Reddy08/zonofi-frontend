import { Drawer, Button, TextField } from '@mui/material';
import React, { useContext } from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import './whatsapp-template-list-details.scss';
import { ThemeContext, colors } from '@zonofi/shared';
import EditableJson from './editableJson';

interface WabaTemplateDetailsProps {
  whatsappTemplateDrawer: boolean;
  setWhatsappTemplateDrawer: (value: boolean) => void;
}

export const WabaTemplateDetails: React.FC<WabaTemplateDetailsProps> = ({
  whatsappTemplateDrawer,
  setWhatsappTemplateDrawer,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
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
      <div className='templateDetails_drawer' style={{ fontFamily: theme.fontConfig.regular.fontFamily }}>
        <div className='templatedetailsTopSec'>
          <div className="template-details-container-head">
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
            <div className="template-left-container-details">
              <label>Template Name<span>*</span></label>
              <TextField
                variant="outlined"
                placeholder="order_received_new"
                sx={{
                  backgroundColor: 'white',
                  borderRadius: 1,
                  width: '354px',
                  height: '42px',
                  fontSize: '16px',
                  color: '#000'
                }}
                style={{ fontFamily: theme.fontConfig.regular.fontFamily }}
              />
              <div className="templateJson_sec">
                <div className="head_sec">
                  <label>Template Json<span>*</span></label>
                  <span className='last_info'>
                    Last edited 5 days ago
                  </span>
                </div>
                <div className="details_sec">
                  <div className="dataSec">
                    <EditableJson />
                  </div>
                  <div className="ft_sec">
                    50 Lines  •  2 Lines modified  •  1 Errors found: Line no. 48
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
        <div className="template-container-footer">
          <Button
            variant="text"
            startIcon={
              <img
                src={SHARED_SVGS?.ResetIcon}
                alt="ResetIcon"
                width={20}
                height={20}
                style={{ marginRight: 0 }}
              />
            }
            className="resetIcon"
            style={{ fontFamily: theme.fontConfig.regular.fontFamily }}
          >
            Reset Changes
          </Button>
          <Button
            variant="contained"
            startIcon={
              <img
                src={SHARED_SVGS?.PublishIcon}
                alt="PublishIcon"
                width={20}
                height={20}
                style={{ marginRight: 0 }}
              />
            }
            className="publishicon"
            style={{ fontFamily: theme.fontConfig.regular.fontFamily }}
          >
            Publish Template
          </Button>
        </div>
      </div>
    </Drawer>
  );
};
