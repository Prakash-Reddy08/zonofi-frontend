import { Modal, SHARED_SVGS } from '@zonofi/shared';
import Joyride from 'react-joyride';
import React from 'react';
import {
  dispatch,
  updateCurrentTourStepIndex,
  updateActiveChecklistTaskItem,
  getIsTourActive,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { TourToolip } from './components/tour-tooltip';
import { TourCompletionModal } from './components/tour-completion-modal';
import './tour-controller.scss';
import { useTourController } from './userTourController';

export const TourController: React.FC = () => {
  const isTourRunning = useAppSelector(getIsTourActive);
  const {
    joyrideRef,
    openModal,
    setOpenModal,
    currentTourStepIndex,
    openModalWithChecklistCompletionStatus,
    waitForDrawer,
  } = useTourController();

  return (
    <>
      <Joyride
        ref={joyrideRef}
        run={isTourRunning && !false && !false}
        stepIndex={currentTourStepIndex}
        tooltipComponent={TourToolip}
        continuous
        disableScrolling
        debug
        spotlightClicks={false}
        disableOverlayClose={true}
        steps={[
          {
            target: '.customer-screen-list-view',
            spotlightPadding: 5,
            content: (
              <div className="tour-guide-popup-container-content">
                <span className="primary-font-semibold tour-guide-popup-container-content-title">
                  Review Customer List
                </span>
                <span className="primary-font-regular tour-guide-popup-container-content-description">
                  Here's a list of 20 sample customers. Explore the list to
                  understand how customers are structured.
                  <br />
                  <br />
                  <span className="primary-font-regular tour-guide-popup-container-content-description-note">
                    <span role="img" aria-label="pointer">
                      👉
                    </span>{' '}
                    Click <span className="primry-font-semibold">Start</span> to
                    explore a customer’s profile.
                  </span>
                </span>
              </div>
            ),
            placement: 'top-end',
            spotlightClicks: false,
            data: {
              step: 1,
              totalSteps: 3,
              buttonName: 'Start',
              onClick: (
                e: any,
                primaryProps: { onClick: (arg0: any) => void },
                backProps: any,
                skipProps: any
              ) => {
                dispatch(
                  updateActiveChecklistTaskItem('View and Edit Customers')
                );
                primaryProps.onClick(e);
              },
              goBack: false,
            },
          },
          {
            target:
              '.fixActionColumn.customer-data-table .generic-table.table tbody tr td:nth-child(2) div',
            spotlightPadding: 5,
            content: (
              <div className="tour-guide-popup-container-content">
                <span className="primary-font-semibold tour-guide-popup-container-content-title">
                  View Customer
                </span>
                <span className="primary-font-regular tour-guide-popup-container-content-description">
                  <span className="primary-font-semibold">
                    Tap on the customer name
                  </span>{' '}
                  to open their full profile in a drawer view.
                </span>
              </div>
            ),
            placement: 'right',
            spotlightClicks: true,
            data: {
              tooltip: true,
              goBack: false,
              onClick: (
                e: any,
                primaryProps: { onClick: (arg0: any) => void }
              ) => {
                primaryProps.onClick(e);
              },
            },
          },
          {
            target: '.customer-details-drawer-container',
            spotlightPadding: 0,
            content: (
              <div className="tour-guide-popup-container-content">
                <span className="primary-font-semibold tour-guide-popup-container-content-title">
                  Customer Details
                </span>
                <span className="primary-font-regular tour-guide-popup-container-content-description">
                  You’ll be able to see contact info, assigned segments, routes,
                  teams, and everything needed about the customer.
                  <br />
                  <br />
                  <span role="img" aria-label="pointer">
                    👉
                  </span>{' '}
                  Click Next to learn how to edit these details
                </span>
              </div>
            ),
            placement: 'left-start',
            spotlightClicks: true,
            offset: 0,
            data: {
              step: 2,
              totalSteps: 3,
              buttonName: 'Next',
              onClick: (
                e: any,
                primaryProps: { onClick: (arg0: any) => void },
                backProps: any,
                skipProps: any
              ) => {
                primaryProps.onClick(e);
              },
              onBackClick: (
                e: any,
                primaryProps: any,
                backProps: { onClick: (arg0: any) => void },
                skipProps: any
              ) => {
                // dispatch(updateCloseDrawer('details'));
                backProps.onClick(e);
              },
              goBack: true,
            },
          },
          {
            target: '.customer-details-drawer-container',
            spotlightPadding: 0,
            content: (
              <div className="tour-guide-popup-container-content">
                <span className="primary-font-semibold tour-guide-popup-container-content-title">
                  Edit Customer
                </span>
                <span className="primary-font-regular tour-guide-popup-container-content-description">
                  <span className="primry-font-semibold">
                    Tap the pencil icon
                  </span>{' '}
                  to update fields like Customer Name, assigned team, segment.
                </span>
                <span className="primary-font-regular tour-guide-popup-container-content-description-note">
                  Note: Click on “Skip” to skip the step.
                </span>
              </div>
            ),
            placement: 'left-start',
            spotlightClicks: true,
            data: {
              step: 2,
              totalSteps: 3,
              editButton: true,
              onEditClick: async (
                e: any,
                primaryProps: any,
                backProps: any,
                skipProps: any
              ) => {
                const editCustomerButton = document.querySelector(
                  '.edit-button-customer'
                ) as HTMLElement;
                editCustomerButton?.click();
                try {
                  await waitForDrawer('.joyride-edit-customer-drawer');
                  console.log('drawer data loaded ');
                  dispatch(updateCurrentTourStepIndex(4));
                } catch (error) {
                  console.error('Tour progression failed:', error);
                }
              },
              buttonName: 'Skip',
              onSkipClick: (
                e: any,
                primaryProps: any,
                backProps: any,
                skipProps: any
              ) => {
                // dispatch(updateCloseDrawer('edit'));
                dispatch(updateCurrentTourStepIndex(currentTourStepIndex + 3));
              },
              stepsToSkip: 3,
              goBack: true,
              onBackClick: (
                e: any,
                primaryProps: any,
                backProps: { onClick: (arg0: any) => void },
                skipProps: any
              ) => {
                backProps.onClick(e);
              },
            },
          },
          {
            target: '.joyride-edit-customer-drawer',
            spotlightPadding: 0,
            content: (
              <div className="tour-guide-popup-container-content">
                <span className="primary-font-semibold tour-guide-popup-container-content-title">
                  Edit Customer
                </span>
                <span className="primary-font-regular tour-guide-popup-container-content-description">
                  <span className="primry-font-semibold">
                    Tap the pencil icon
                  </span>{' '}
                  to update fields like Customer Name, assigned team, segment.
                </span>
                <span className="primary-font-regular tour-guide-popup-container-content-description-note">
                  Note: Click on “Skip” to skip the step.
                </span>
              </div>
            ),
            placement: 'left-start',
            spotlightClicks: true,
            offset: 0,
            data: {
              step: 2,
              totalSteps: 3,
              buttonName: 'Skip',
              stepsToSkip: 3,
              goBack: true,
              onBackClick: (
                e: any,
                primaryProps: any,
                backProps: { onClick: (arg0: any) => void },
                skipProps: any
              ) => {
                backProps.onClick(e);
              },
              onSkipClick: (
                e: any,
                primaryProps: any,
                backProps: any,
                skipProps: any
              ) => {
                console.log('onSkip clicked for step 4');
                // dispatch(updateCloseDrawer('edit'));
                dispatch(updateCurrentTourStepIndex(currentTourStepIndex + 3));
              },
            },
          },
          {
            target: '.joyride-edit-customer-drawer',
            spotlightPadding: 0,
            content: (
              <div className="tour-guide-popup-container-content">
                <span className="primary-font-semibold tour-guide-popup-container-content-title">
                  Edit Customer
                </span>
                <span className="primary-font-regular tour-guide-popup-container-content-description">
                  <span className="primry-font-semibold">
                    Tap the pencil icon
                  </span>{' '}
                  to update fields like Customer Name, assigned team, segment.
                </span>
                <span className="primary-font-regular tour-guide-popup-container-content-description-note">
                  Note: Click on “Skip” to skip the step.
                </span>
              </div>
            ),
            placement: 'left-start',
            spotlightClicks: true,
            offset: 0,
            data: {
              step: 2,
              totalSteps: 3,
              buttonName: 'Skip',
              onSkipClick: (
                e: any,
                primaryProps: any,
                backProps: any,
                skipProps: any
              ) => {
                console.log('onSkip clicked for step 5');
                // dispatch(updateCloseDrawer('edit'));
                dispatch(updateCurrentTourStepIndex(currentTourStepIndex + 3));
              },
              goBack: true,
              onBackClick: (
                e: any,
                primaryProps: any,
                backProps: { onClick: (arg0: any) => void },
                skipProps: any
              ) => {
                backProps.onClick(e);
              },
            },
          },
          {
            target: '.customer-details-drawer-close-icon',
            spotlightPadding: 5,
            content: (
              <div className="tour-guide-popup-container-content">
                <span className="primary-font-semibold tour-guide-popup-container-content-title">
                  Close Details Drawer
                </span>
                <span className="primary-font-regular tour-guide-popup-container-content-description">
                  Tap on a close icon button to{' '}
                  <span className="primary-font-semibold">
                    “close the customer details drawer”.
                  </span>{' '}
                </span>
              </div>
            ),
            placement: 'left-end',
            spotlightClicks: true,
            data: { tooltip: true, goBack: false },
          },
          {
            target: '.joyride-add-customer-selector',
            spotlightPadding: 5,
            content: (
              <div className="tour-guide-popup-container-content">
                <span className="primary-font-semibold tour-guide-popup-container-content-title">
                  Add Customer
                </span>
                <span className="primary-font-regular tour-guide-popup-container-content-description">
                  <span role="img" aria-label="rocket">
                    🚀
                  </span>{' '}
                  Quickly input new customer details to expand your customer
                  database and enhance your business relationships.
                </span>
              </div>
            ),
            placement: 'bottom-start',
            spotlightClicks: true,
            offset: 0,
            data: {
              step: 3,
              totalSteps: 3,
              buttonName: 'Done',
              endIcon: SHARED_SVGS.Task_Done,
              fill: 'white',
              goBack: true,
              onBackClick: (
                e: any,
                primaryProps: any,
                backProps: any,
                skipProps: any
              ) => {
                dispatch(updateCurrentTourStepIndex(1));
              },
            },
          },
          {
            target: '.joyride-add-customer-selector',
            spotlightPadding: 5,
            content: (
              <div className="tour-guide-popup-container-content">
                <span className="primary-font-semibold tour-guide-popup-container-content-title">
                  Add Customer
                </span>
                <span className="primary-font-regular tour-guide-popup-container-content-description">
                  Use the Add Customer button to manually enter a new customer.
                  <br />
                  <br />
                  <span className="primary-font-regular">
                    Fill in company name, mobile number, and route details.
                  </span>
                </span>
              </div>
            ),
            placement: 'bottom-start',
            spotlightClicks: true,
            offset: 0,
            data: {
              step: 3,
              totalSteps: 3,
              buttonName: 'Add',
              extraButton: 'Skip',
              endIcon: SHARED_SVGS.AddCircleComp,
              fill: 'white',
              goBack: true,
              onBackClick: (
                e: any,
                primaryProps: any,
                backProps: any,
                skipProps: any
              ) => {
                dispatch(updateCurrentTourStepIndex(7));
              },
            },
          },
          {
            target: '.create-customers-auto-fill-data',
            spotlightPadding: 5,
            content: (
              <div className="tour-guide-popup-container-content">
                <span className="primary-font-semibold tour-guide-popup-container-content-title">
                  Auto Fill Data
                </span>
                <span className="primary-font-regular tour-guide-popup-container-content-description">
                  You add customer details like name, contact number, route, or
                  segment.
                  <br />
                  <span className="primary-font-regular">
                    If you're just exploring, use the Auto-Fill Data option to
                    quickly prefill values and test the experience.
                  </span>
                </span>
              </div>
            ),
            placement: 'left-end',
            spotlightClicks: true,
            offset: 0,
            data: {
              tooltip: true,
              buttonName: 'Add',
              extraButton: 'Skip',
              tooltipButton: "I'll Fill it",
              onClick: () => {},
            },
          },
        ]}
        callback={(data) => {
          console.log('react-joyride : ', data);
          const { action, index, type, status, step } = data;

          if (status === 'running') {
            // This handles when we manually update the step index
            if (index !== currentTourStepIndex) {
              return;
            }
          }

          if (type === 'step:after') {
            if (action === 'next') {
              dispatch(updateCurrentTourStepIndex(index + 1));
            } else if (action === 'prev' && index > 0) {
              dispatch(updateCurrentTourStepIndex(index - 1));
            }
          } else if (type === 'tour:end') {
            if (status === 'finished') {
              dispatch(updateCurrentTourStepIndex(0)); // Reset
            }
            // Don't do anything for 'skipped' status since we handle skips manually
          }
        }}
        floaterProps={{
          disableAnimation: true,
          disableFlip: true,
        }}
        styles={{
          options: {
            zIndex: 100000,
          },
          spotlightLegacy: {
            backgroundColor: 'transparent',
            borderRadius: 4,
          },
          spotlight: {
            borderRadius: 4,
          },
          tooltipContainer: {
            position: 'absolute',
          },
        }}
      />
      <Modal
        open={openModal}
        onClickClose={() => setOpenModal(false)}
        modalContent={
          <TourCompletionModal
            openModalWithChecklistCompletionStatus={
              openModalWithChecklistCompletionStatus
            }
          />
        }
        customModalCloseButtonStyle={{ display: 'none' }}
        customModalStyle={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 60,
          borderRadius: 16,
        }}
      />
    </>
  );
};
