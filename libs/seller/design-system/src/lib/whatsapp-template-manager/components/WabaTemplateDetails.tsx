import { Drawer, Button, TextField } from '@mui/material';
import React, { useContext, useEffect, useState } from 'react';
import { LoadingSpinner, SHARED_SVGS } from '@zonofi/shared';
import './whatsapp-template-list-details.scss';
import { ThemeContext, colors } from '@zonofi/shared';
// import EditableJson from './editableJson';
import JsonEditorComponent from './editableJson';
import { useWabaTemplateDetails } from './useWabaTemplateDetails';
import { WhatsappTemplateDrawerState } from './useWhatsappTemplate';
import { getLastUpdated, useAppSelector } from '@zonofi/seller-rtk-store';
import { Spinner } from '../../loading-spinner/loading-spinner';

interface WabaTemplateDetailsProps {
  whatsappTemplateDrawer: {
    open: boolean;
    screen: string;
  };
  setWhatsappTemplateDrawer: ({
    open,
    screen,
  }: WhatsappTemplateDrawerState) => void;
  initialJson: any;
  templateDetails: any;
  setTemplateDetails: (templateDetails: any) => void;
  handleGetTemplateList: () => void;
  templateCustom: any;
  templateCustomResponse: any;
  updatedDate: string;
}

export const WabaTemplateDetails: React.FC<WabaTemplateDetailsProps> = ({
  whatsappTemplateDrawer,
  setWhatsappTemplateDrawer,
  initialJson,
  templateDetails,
  setTemplateDetails,
  handleGetTemplateList,
  templateCustom,
  templateCustomResponse,
  updatedDate,
}) => {
  console.log('Received Initial Json : ', initialJson);
  const {
    updatedJson,
    setUpdatedJson,
    templateName,
    setTemplateName,
    onPublish,
  } = useWabaTemplateDetails({
    initialJson,
    setWhatsappTemplateDrawer,
    templateDetails,
    setTemplateDetails,
    handleGetTemplateList,
    templateCustom,
    templateCustomResponse,
  });

  // const initialDefaultTemplate = {
  //   name: 'my_first_template',
  //   category: 'MARKETING',
  //   language: 'en',
  //   components: [
  //     {
  //       type: 'HEADER',
  //       format: 'IMAGE',
  //       example: {
  //         header_handle: [
  //           'https://sample-videos.com/img/Sample-png-image-500kb.png',
  //         ],
  //       },
  //     },
  //     {
  //       type: 'BODY',
  //       text: 'Hello {{1}}, this is your template tutorial. This part right here is the body of the message that will be sent to the user.',
  //       example: {
  //         body_text: [['Romit']],
  //       },
  //     },
  //     {
  //       type: 'BUTTONS',
  //       buttons: [
  //         {
  //           type: 'PHONE_NUMBER',
  //           text: 'Call Us',
  //           phone_number: '917089379345',
  //         },
  //         {
  //           type: 'URL',
  //           text: 'Visit',
  //           url: 'https://redington.com/{{1}}',
  //           example: ['https://redington.com/events'],
  //         },
  //       ],
  //     },
  //     {
  //       type: 'FOOTER',
  //       text: 'This portion is the header. Use it as required',
  //     },
  //   ],
  // };
  const lastUpdated = useAppSelector(getLastUpdated);
  const [lastEdited, setLastEdited] = useState<string>('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTemplateName(event.target.value);
  };

  useEffect(() => {
    if (whatsappTemplateDrawer?.screen === 'add') {
      setTemplateName('');
    }
  }, [whatsappTemplateDrawer]);

  useEffect(() => {
    if (lastUpdated && updatedDate) {
      setLastEdited(
        lastUpdated?.find((item) => item?.updatedDate === updatedDate)
          ?.lastUpdated || ''
      );
    }
  }, [lastUpdated, updatedDate]);

  return (
    <Drawer
      open={whatsappTemplateDrawer?.open}
      onClose={() =>
        setWhatsappTemplateDrawer({
          open: false,
          screen: '',
        })
      }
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
      <div
        className="templateDetails_drawer"
        style={{ fontFamily: theme.fontConfig.regular.fontFamily }}
      >
        <div className="templatedetailsTopSec">
          <div className="template-details-container-head primary-font-semibold">
            <div className="template-container-headerleft">
              {whatsappTemplateDrawer?.screen === 'edit' && (
                <img
                  src={SHARED_SVGS?.EditPencilIcon}
                  alt="editPencil"
                  width={20}
                  height={20}
                />
              )}
              <span className='template-container-headerleft-text"'>
                {whatsappTemplateDrawer?.screen === 'add'
                  ? 'Add'
                  : whatsappTemplateDrawer?.screen === 'edit'
                  ? 'Modify'
                  : ''}{' '}
                Template{' '}
                {`${
                  whatsappTemplateDrawer?.screen === 'view' ? 'Details' : ''
                }`}
              </span>
            </div>
            <Button
              variant="text"
              startIcon={
                <img
                  src={SHARED_SVGS?.CloseCrossIcon}
                  alt="closeCross"
                  width={20}
                  height={20}
                  onClick={() =>
                    setWhatsappTemplateDrawer({
                      open: false,
                      screen: '',
                    })
                  }
                />
              }
              sx={{
                '& .MuiButton-startIcon': {
                  marginLeft: '0px !important',
                  marginRight: '0px !important',
                },
              }}
              className="closeIcon"
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                width: '40px',
                height: '40px',
                borderRadius: '50px',
                minWidth: 'inherit',
              }}
            />
          </div>
          <div className="template-container-details">
            <div className="template-left-container-details">
              <label>
                Template Name<span>*</span>
              </label>
              <TextField
                variant="outlined"
                placeholder="Template Name"
                sx={{
                  backgroundColor: 'white',
                  borderRadius: 1,
                  width: '354px',
                  height: '42px',
                  fontSize: '16px',
                  color: '#000',
                  '& .MuiOutlinedInput-input': {
                    height: '42px',
                    lineHeight: '42px',
                    padding: '0px 12px',
                    fontSize: '14px',
                    fontFamily: 'Segoe-UI',
                  },
                }}
                style={{ fontFamily: theme.fontConfig.regular.fontFamily }}
                value={templateName}
                onChange={handleChange}
                disabled={
                  whatsappTemplateDrawer?.screen !== 'add' ||
                  templateCustomResponse?.isLoading
                }
              />
              <div className="templateJson_sec">
                <div className="head_sec">
                  <label>
                    Template Json<span>*</span>
                  </label>
                  {whatsappTemplateDrawer?.screen === 'edit' && (
                    <span className="last_info">
                      {lastEdited ? `${lastEdited} days ago` : `Just Now`}
                    </span>
                  )}
                </div>
                <div className="details_sec">
                  <div
                    className="dataSec"
                    style={{
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      fontSize: '14px',
                    }}
                  >
                    <JsonEditorComponent
                      setUpdateJson={setUpdatedJson}
                      updateJson={updatedJson}
                      disableEdit={
                        whatsappTemplateDrawer?.screen === 'view' ||
                        templateCustomResponse?.isLoading
                      }
                    />
                  </div>
                  {/* <div className="ft_sec">
                    50 Lines • 2 Lines modified • 1 Errors found: Line no. 48
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
        {whatsappTemplateDrawer?.screen !== 'view' && (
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
              onClick={() => setUpdatedJson(initialJson)}
            >
              Reset Changes
            </Button>
            <Button
              variant="contained"
              startIcon={
                !templateCustomResponse?.isLoading && (
                  <img
                    src={SHARED_SVGS?.PublishIcon}
                    alt="PublishIcon"
                    width={20}
                    height={20}
                    style={{ marginRight: 0 }}
                  />
                )
              }
              className="publishicon"
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                boxShadow: 'none',
              }}
              onClick={() =>
                onPublish(
                  whatsappTemplateDrawer?.screen === 'add' ? true : false
                )
              }
              disabled={templateCustomResponse?.isLoading}
            >
              {templateCustomResponse?.isLoading ? (
                <Spinner color="white" size="small" key={'spinner'} />
              ) : (
                'Publish Template'
              )}
            </Button>
          </div>
        )}
      </div>
    </Drawer>
  );
};
