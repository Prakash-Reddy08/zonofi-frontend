import React from 'react';
import './signup-onboarding-screen.scss';
import {
  AgentReadyModal,
  CustomInputTextArea,
  EmptyTestAgentView,
  PNGS,
  SVGS,
  WelcomeModal,
} from '@zonofi/gandalf-components';
import { ZoButton } from '@zonofi/zo-components/input/zo-button/zo-button';
import { useSignupOnboardingScreen } from '@zonofi/gandalf-utilities';
import { ViewSampleFileScreen } from '../view-sample-file-screen/view-sample-file-screen';

export const SignupOnboardingScreen: React.FC = () => {
  const {
    fileContent,
    logoutUser,
    msgText,
    navigateToRetrainScreen,
    setMsgText,
    setViewFile,
    shouldTrainAgent,
    showAgentReadyModal,
    showWelcomeModal,
    testAIAgent,
    viewFile,
    viewSampleFile,
  } = useSignupOnboardingScreen();

  return (
    <>
      <div className="signup-onboarding-screen">
        <div className="signup-onboarding-screen-header">
          <div className="signup-onboarding-screen-header-left">
            <div className="signup-onboarding-screen-header-left-icon">
              <SVGS.ArrowLeftComponent stroke="#262626" onClick={logoutUser} />
            </div>
            <div className="signup-onboarding-screen-header-left-profile">
              <img src={SVGS.ProfileIcon} alt="" width={38} height={38} />
              <span className="signup-onboarding-screen-header-left-profile-name primary-font-semibold">
                Agri Tech PVT
              </span>
            </div>
          </div>
          <div className="signup-onboarding-screen-header-right">
            <SVGS.VideoCallIcon stroke="#262626" />
            <SVGS.AudioCallIcon stroke="#262626" />
          </div>
        </div>
        <div
          className="signup-onboarding-screen-body"
          style={{
            background: `url(${PNGS.MobileWhatsappBackground})`,
          }}
        >
          <div className="signup-onboarding-screen-body-top-strip">
            <div className="signup-onboarding-screen-body-top-strip-left">
              <SVGS.InfoFillIconComponent width={16} height={16} />
              <span className="signup-onboarding-screen-body-top-strip-left-text primary-font-regular">
                Agent is trained with sample file.
              </span>
            </div>
            <div className="signup-onboarding-screen-body-top-strip-right">
              <ZoButton
                onClick={viewSampleFile}
                label={'View'}
                className="view-btn strip-btn"
                size="small"
              />
              <ZoButton
                onClick={navigateToRetrainScreen}
                label={'Retrain'}
                className="retrain-btn strip-btn"
                size="small"
              />
            </div>
          </div>
          <EmptyTestAgentView setMsgText={setMsgText} />
          <div className="signup-onboarding-screen-body-bottom-strip">
            <div className="signup-onboarding-screen-body-bottom-strip-left">
              <SVGS.InfoFillWhiteIconComponent width={16} height={16} />
              <span className="signup-onboarding-screen-body-bottom-strip-left-text primary-font-regular">
                Your AI Agent is ready to deploy!
              </span>
            </div>
            <div className="signup-onboarding-screen-body-bottom-strip-right">
              <ZoButton
                onClick={() => {}}
                label={'Get it on Whatsapp'}
                className="get-btn"
                size="small"
              />
            </div>
          </div>
        </div>
        <div className="signup-onboarding-screen-footer">
          <img
            src={SVGS.AddGreenIcon}
            alt=""
            width={20}
            height={20}
            className="add-icon"
          />
          <div className="chat-bar-input">
            <CustomInputTextArea
              value={msgText}
              onChange={(e) => {
                setMsgText(e.target.value);
              }}
              minRows={1}
              maxRows={4}
              adornmentPosition="bottom"
              inputTextAreaStyle={{
                fontSize: '14px',
                borderRadius: '20px',
                resize: 'none',
                overflow: 'hidden',
                outline: 'none',
              }}
              endAdornment={
                <img src={SVGS.StickerGreenIcon} alt="" className="" />
              }
              // inputFieldProps={{
              //   onKeyDown: handleKeyDown,
              // }}
              placeholder="Message"
            />
          </div>
          <img
            src={SVGS.WhatsappSendIcon}
            alt=""
            width={40}
            height={40}
            className="send-icon"
          />
        </div>
        {shouldTrainAgent && <WelcomeModal open={showWelcomeModal} />}
        {shouldTrainAgent && (
          <AgentReadyModal onClose={testAIAgent} open={showAgentReadyModal} />
        )}
      </div>
      {viewFile && (
        <ViewSampleFileScreen
          fileContent={fileContent}
          onBackClick={() => {
            setViewFile(false);
          }}
        />
      )}
    </>
  );
};
