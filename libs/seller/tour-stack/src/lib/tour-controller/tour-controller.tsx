import { Modal, SHARED_SVGS } from '@zonofi/shared';
import Joyride, { Step } from 'react-joyride';
import React, { useEffect, useState } from 'react';
import {
  getPauseTourRun,
  useAppSelector,
  dispatch,
  updatePauseTourRun,
  getCurrentTourStepIndex,
  updateCurrentTourStepIndex,
  getShowChecklistCompletionModal,
  getActiveChecklistItemIndex,
  getTourDataFromFirbase,
  getActiveChecklistTaskItem,
  updateCloseDrawer,
  updateActiveChecklistTaskItem,
} from '@zonofi/seller-rtk-store';
import { TourToolip } from './components/tour-tooltip';
import { TourCompletionModal } from './components/tour-completion-modal';
import './tour-controller.scss';
import { TourTooltipData } from './data/tour-tooltip-data';

export const TourController: React.FC<{
  run?: boolean;
}> = ({ run = false }) => {
  const [tourSteps, setTourSteps] = useState<Step[]>();
  const [holdTourRun, setHoldTourRun] = useState<boolean>(true);
  const joyrideRef = React.useRef(null);

  const [openModal, setOpenModal] = useState(false);

  const shouldPauseTourExecution = useAppSelector(getPauseTourRun);
  const currentTourStepIndex = useAppSelector(getCurrentTourStepIndex);
  const activeItemIndex = useAppSelector(getActiveChecklistItemIndex);
  // const activeChecklistCategoryIndex = useAppSelector(
  //   getActiveChecklistTaskItem
  // );
  // const checklistData = useAppSelector(getTourDataFromFirbase);
  const openModalWithChecklistCompletionStatus = useAppSelector(
    getShowChecklistCompletionModal
  );

  const checkDrawerReady = (target: string) => {
    return Boolean(document.querySelector(target));
  };

  const waitForDrawer = async (target: string) => {
    const maxAttempts = 10;
    let attempts = 0;

    return new Promise((resolve, reject) => {
      const interval = setInterval(() => {
        attempts++;
        if (checkDrawerReady(target)) {
          clearInterval(interval);
          console.log('found selector : .joyride-edit-customer-drawer');
          resolve(true);
        } else if (attempts >= maxAttempts) {
          clearInterval(interval);
          reject(new Error('Drawer did not load in time'));
        }
      }, 300);
    });
  };

  useEffect(() => {
    console.log(
      'shouldPauseTourExecution: ',
      shouldPauseTourExecution,
      holdTourRun
    );
  }, [shouldPauseTourExecution]);

  useEffect(() => {
    if (
      openModalWithChecklistCompletionStatus &&
      openModalWithChecklistCompletionStatus?.completedChecklist
    ) {
      console.log(
        'openModalWithChecklistCompletionStatus: ',
        openModalWithChecklistCompletionStatus
      );
      setOpenModal(true);
    } else {
      setOpenModal(false);
      console.log(
        'openModalWithChecklistCompletionStatus close: ',
        openModalWithChecklistCompletionStatus
      );
    }
  }, [openModalWithChecklistCompletionStatus]);

  useEffect(() => {
    let interval: any;

    const checkElement = () => {
      console.log('currentStepIndex: ', currentTourStepIndex);
      let selector = '';

      switch (currentTourStepIndex) {
        case 0:
          selector = '.customer-screen-list-view';
          break;
        case 1:
          selector =
            '.fixActionColumn.customer-data-table .generic-table.table tbody tr td:nth-child(2) div';
          break;
        case 2:
          selector = '.customer-details-drawer-container';
          break;
        case 3:
          selector = '.customer-details-drawer-container';
          break;
        case 4:
          selector = '.joyride-edit-customer-drawer';
          break;
        case 5:
          selector = '.customer-details-drawer-close-icon';
          break;
        case 6:
          selector = '.joyride-add-customer-selector';
          break;
        default:
          return;
      }

      interval = setInterval(() => {
        if (document.querySelector(selector)) {
          console.log(
            `Step ${currentTourStepIndex} element found, running Joyride`,
            activeItemIndex,
            ' tourData : ',
            TourTooltipData[activeItemIndex]
          );
          setTourSteps(TourTooltipData[activeItemIndex] || []);
          setHoldTourRun(false);
          dispatch(updatePauseTourRun(false));
          clearInterval(interval);
        }
      }, 300);
    };

    setHoldTourRun(true); // pause until element found
    checkElement();

    return () => clearInterval(interval);
  }, [currentTourStepIndex]);

  return (
    <>
      <Joyride
        ref={joyrideRef}
        run={run && !false && !false}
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
              onClick: (e, primaryProps, backProps, skipProps) => {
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
              onClick: (e, primaryProps, backProps, skipProps) => {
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
              onClick: (e, primaryProps, backProps, skipProps) => {
                primaryProps.onClick(e);
              },
              onBackClick: (e, primaryProps, backProps, skipProps) => {
                dispatch(updateCloseDrawer('details'));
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
              onEditClick: async (e, primaryProps, backProps, skipProps) => {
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
              onSkipClick: (e, primaryProps, backProps, skipProps) => {
                dispatch(updateCloseDrawer('edit'));
                dispatch(updateCurrentTourStepIndex(currentTourStepIndex + 3));
              },
              stepsToSkip: 3,
              goBack: true,
              onBackClick: (e, primaryProps, backProps, skipProps) => {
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
              onBackClick: (e, primaryProps, backProps, skipProps) => {
                backProps.onClick(e);
              },
              onSkipClick: (e, primaryProps, backProps, skipProps) => {
                console.log('onSkip clicked for step 4');
                dispatch(updateCloseDrawer('edit'));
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
              onSkipClick: (e, primaryProps, backProps, skipProps) => {
                console.log('onSkip clicked for step 5');
                dispatch(updateCloseDrawer('edit'));
                dispatch(updateCurrentTourStepIndex(currentTourStepIndex + 3));
              },
              goBack: true,
              onBackClick: (e, primaryProps, backProps, skipProps) => {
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
              onBackClick: (e, primaryProps, backProps, skipProps) => {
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
              onBackClick: (e, primaryProps, backProps, skipProps) => {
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
