import React from 'react';
import { BaseLayout } from '../layout';
import { Accordion, AccordionDetails, AccordionSummary } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import './upload-summary.scss';
import {
  Avatar,
  IssueCard,
  OrderCard,
  OrderCardComp,
  PaymentCard,
  PaymentCardComp,
} from '@zonofi/seller-hub';

export const FieldOpsUploadSummaryScreen: React.FC = () => {
  console.log('home: ');
  return (
    <BaseLayout
      headerProps={{
        title: 'Upload Summary',
        subtitle: 'Today',
      }}
      screenProps={{}}
    >
      <div className="upload-summary font-regular">
        {[1, 2, 4, 5].map((i) => {
          return (
            <Accordion className="upload-summary-accordion">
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
                </div>
              </AccordionDetails>
            </Accordion>
          );
        })}
      </div>
    </BaseLayout>
  );
};
