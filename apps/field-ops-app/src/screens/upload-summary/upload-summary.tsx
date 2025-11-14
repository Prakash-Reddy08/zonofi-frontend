import React from 'react';
import { BaseLayout } from '../layout';
import { Accordion, AccordionDetails, AccordionSummary } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import './upload-summary.scss';
import {
  Avatar,
  BottomModal,
  FieldOpsUploadSummaryScreenProvider,
  InternalNotes,
  IssueCard,
  NetworkStatus,
  OrderCardComp,
  PaymentCardComp,
  useFieldOpsUploadSummaryScreen,
} from '@zonofi/seller-hub';

const UploadSummaryInner: React.FC = () => {
  const {
    isVisible,
    title,
    leftText,
    showHeader,
    showDivider,
    onLeftAction,
    closeModal,
    children: bottomModalChildren,
    bottomButton,
    onBottomAction,
  } = useFieldOpsUploadSummaryScreen();

  return (
    <>
      <BaseLayout
        headerProps={{
          title: 'Upload Summary',
          subtitle: 'Today',
          rightIcons: [
            {
              icon: <NetworkStatus />,
              allowCustomStyle: true,
            },
          ],
        }}
        screenProps={{}}
      >
        <div className="upload-summary font-regular">
          {[1, 2, 4, 5].map((i, idx) => {
            return (
              <Accordion className="upload-summary-accordion" key={idx}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <div className="upload-summary-accordion-summary">
                    <Avatar title="MK Traders" />
                    <div className="upload-summary-accordion-summary-title">
                      <span className="font-semibold">MK Traders</span>
                      <div className="upload-summary-accordion-summary-info">
                        <span>Code: 4601</span>
                        <div className="upload-summary-accordion-summary-dot" />
                        <span>7022477834</span>
                      </div>
                    </div>
                  </div>
                </AccordionSummary>
                <AccordionDetails
                  sx={{ p: 0, backgroundColor: '#f5f5f5', borderRadius: 10 }}
                >
                  <div className="upload-summary-accordion-details">
                    <IssueCard />
                    <OrderCardComp />
                    <PaymentCardComp />
                    <InternalNotes />
                  </div>
                </AccordionDetails>
              </Accordion>
            );
          })}
        </div>
      </BaseLayout>
      {isVisible && (
        <BottomModal
          isVisible={isVisible}
          title={title}
          showHeader={showHeader}
          showDivider={showDivider}
          leftText={leftText}
          onLeftAction={onLeftAction || closeModal}
          children={bottomModalChildren}
          bottomButton={bottomButton}
          onBottomAction={onBottomAction}
          footerStyle={{
            backgroundColor: '#f0f0f0',
            boxShadow: 'none',
          }}
        />
      )}
    </>
  );
};
export const FieldOpsUploadSummaryScreen: React.FC = () => {
  return (
    <FieldOpsUploadSummaryScreenProvider>
      <UploadSummaryInner />
    </FieldOpsUploadSummaryScreenProvider>
  );
};
