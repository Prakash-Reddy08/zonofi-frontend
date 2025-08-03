import React from 'react';
import './bot-library.scss';
import { BotLibraryHeader } from './components/bot-library-header';
import { useBotLibraryHook } from './hooks/useBotLibraryHook';
import { BotLibraryDetails } from './components/bot-library-details';
import { Box, Modal } from '@mui/material';
import { SHARED_SVGS } from '@zonofi/shared';

export const BotLibrary = () => {
  const {
    dummyBotLibraryList,
    showPaymentBotModal,
    setshowPaymentBotModal,
    preRequisitesList,
  } = useBotLibraryHook();

  return (
    <div className="bot-library-container">
      <BotLibraryHeader />
      <BotLibraryDetails
        dummyBotLibraryList={dummyBotLibraryList}
        setshowPaymentBotModal={setshowPaymentBotModal}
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
                  Payment Reminder Bot
                </span>
              </div>
              <img src={SHARED_SVGS?.CloseIconNew} alt="closeIconNew" />
            </div>
            <div className="bot-library-modal-requisites">
              <div className="bot-library-modal-requisites-container">
                <div>
                  {/* <img src={}/> */}
                  <span className="bot-library-modal-requisites-container-heading primary-font-regular">
                    Pre Requisites
                  </span>
                </div>
                <div className="bot-library-modal-requisites-container-list">
                  {preRequisitesList?.map((each, key) => {
                    return (
                      <span
                        className="bot-library-modal-requisites-container-list-each primary-font-regular"
                        key={key}
                      >
                        {each}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
            <div>
              <button>Cancel</button>
              <button>Clone Bot</button>
            </div>
          </div>
        </Box>
      </Modal>
    </div>
  );
};
