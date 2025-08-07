import React from 'react';
import './bot-library.scss';
import { BotLibraryHeader } from './components/bot-library-header';
import { useBotLibraryHook } from './hooks/useBotLibraryHook';
import { BotLibraryDetails } from './components/bot-library-details';
import { Box, Modal } from '@mui/material';
import { SHARED_SVGS, ToastNew } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import {
  dispatch,
  SelectedTemplate,
  updateActionToastDataVisibility,
} from '@zonofi/seller-rtk-store';

export const BotLibrary = () => {
  const {
    botLibraryList,
    showPaymentBotModal,
    setshowPaymentBotModal,
    preRequisitesList,
    cloneBotAPI,
    selectedTemplate,
    setSelectedTemplate,
    actionToastData,
  } = useBotLibraryHook();

  return (
    <div className="bot-library-container">
      <BotLibraryHeader />
      <BotLibraryDetails
        dummyBotLibraryList={botLibraryList}
        botLibraryModalAction={(id: string, name: string) => {
          setshowPaymentBotModal(true);
          setSelectedTemplate({
            templateId: id,
            templateName: name,
          });
        }}
      />
      <Modal
        open={showPaymentBotModal}
        onClose={() => setshowPaymentBotModal(false)}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 'max-content',
            bgcolor: 'background.paper',
            boxShadow: 24,
            borderRadius: 2,
          }}
        >
          <div className="bot-library-modal">
            <div className="bot-library-modal-header-container">
              <div className="bot-library-modal-header-container-left">
                <img src={SHARED_SVGS?.BotLibrary} alt="botlibary" />
                <span className="bot-library-modal-header-container-left-text primary-font-regular">
                  {selectedTemplate?.templateName} Bot
                </span>
              </div>
              <img
                src={SHARED_SVGS?.CloseIconNew}
                alt="closeIconNew"
                onClick={() => setshowPaymentBotModal(false)}
                className="bot-library-modal-header-container-close"
              />
            </div>
            <div className="bot-library-modal-requisites">
              <div className="bot-library-modal-requisites-container">
                <div>
                  {/* <img src={}/> */}
                  <span className="bot-library-modal-requisites-container-heading primary-font-regular">
                    This flow will be cloned and saved to your workspace. Once
                    cloned, you can:
                  </span>
                </div>
                <div className="bot-library-modal-requisites-container-list">
                  <ul style={{ marginTop: 4 }}>
                    {preRequisitesList?.map((each, key) => {
                      return (
                        <li key={key}>
                          <span
                            className="bot-library-modal-requisites-container-list-each primary-font-regular"
                            key={key}
                          >
                            {each}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
            <div className="bot-library-modal-button-container">
              <ZoButton
                onClick={() => {
                  setshowPaymentBotModal(false);
                }}
                label={'Cancel'}
                style={{
                  width: '100px',
                  color: '#32A7E8',
                  fontSize: '14px',
                  borderRadius: 4,
                  border: '1px solid #32A7E8',

                  backgroundColor: 'transparent',
                }}
              />
              <ZoButton
                onClick={() => {
                  cloneBotAPI();
                  // setOpenCreateCampaign(true);
                }}
                label={'Clone Bot'}
                style={{
                  width: '100px',
                  color: '#fff',
                  fontSize: '14px',
                }}
              />
              {/* <button>Clone Bot</button> */}
            </div>
          </div>
        </Box>
      </Modal>
      {actionToastData.visibility && (
        <ToastNew
          open={actionToastData.visibility}
          type={actionToastData.type}
          onClose={() => dispatch(updateActionToastDataVisibility(false))}
          message={actionToastData.title}
        />
      )}
    </div>
  );
};
