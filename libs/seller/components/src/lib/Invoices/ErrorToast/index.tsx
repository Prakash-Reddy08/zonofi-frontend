import Box from '@mui/material/Box';
import Fade from '@mui/material/Fade';
import styled from '@mui/material/styles/styled';
import React, { useEffect, useState } from 'react';

interface ErrorToastProps {
  headerText: string;
  bodyText: string;
  isEnabled: boolean;
  dismiss: () => void;
}

const TENSECONDS = 10000;

const ErrorToast: React.FC<ErrorToastProps> = ({
  headerText,
  bodyText,
  isEnabled,
  dismiss,
}) => {
  useEffect(() => {
    if (isEnabled) {
      setTimeout(dismiss, TENSECONDS);
    }
  }, [isEnabled]);

  return (
    <ToastContainer>
      <Fade in={isEnabled} timeout={{ exit: 1000 }}>
        <ToastView>
          <ToastTextContainer>
            <h2
              style={{
                fontSize: '13px',
                lineHeight: '20px',
                color: 'white',
                marginTop: '7px',
              }}
            >
              {headerText}
            </h2>
            <h2
              style={{
                fontSize: '13px',
                lineHeight: '20px',
                color: 'white',
                marginTop: '7px',
              }}
            >
              {bodyText}
            </h2>
          </ToastTextContainer>
          <h2
            onClick={dismiss}
            style={{
              marginLeft: '20px',
              paddingRight: '20px',
              fontSize: '12px',
              color: 'white',
              fontWeight: 800,
              letterSpacing: '3px',
            }}
          >
            DISMISS
          </h2>
        </ToastView>
      </Fade>
    </ToastContainer>
  );
};

export default ErrorToast;

const ToastContainer = styled(Box)({
  fontSize: '14px',
  boxSizing: 'border-box',
  position: 'fixed',
  zIndex: 290999,
  bottom: '20px',
  right: '22px',
});

const ToastView = styled(Box)({
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  background: 'linear-gradient(#cf4938, #e85b49)',
  transition: '0.3 ease',
  position: 'relative',
  pointerEvents: 'auto',
  overflow: 'hidden',
  margin: ' 0 0 6px',
  paddingTop: '10px',
  paddingBottom: '10px',
  marginBottom: '15px',
  height: '80px',
  maxHeight: '100px',
  borderRadius: '3px',
  boxShadow: '0 0 40px #e85b49',
  opacity: 0.9,
  msTransition: 'opacity 1s ease',
});

const ToastTextContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  paddingRight: '35px',
  paddingLeft: '25px',
});
