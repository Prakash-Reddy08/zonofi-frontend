import './tour-guide.scss';
import {
  SHARED_SVGS,
  CustomSvg,
  Modal,
  ModalType,
  CFA_COMMERCE_APP_ROUTES,
  ALL_ROUTES,
  SHARED_PNGS,
} from '@zonofi/shared';
import Joyride, { Step, TooltipRenderProps } from 'react-joyride';
import React, { useCallback, useEffect, useState } from 'react';
import { ZoButton } from '@zonofi/zo-components';
import {
  getPauseTourRun,
  useAppSelector,
  dispatch,
  updatePauseTourRun,
  getCurrentTourStepIndex,
  updateCurrentTourStepIndex,
  updateActiveChecklistTaskItem,
  updateCloseDrawer,
  updateShowChecklistCompletionModal,
  getShowChecklistCompletionModal,
  updateShowChecklistSidebar,
  updateExpandPanelFromHomeScreen,
  getChecklistSidebarCompletionStatus,
  getUserId,
  Expanded,
} from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';
import _ from 'lodash';

const RedirectChecklistRoutes = {
  'Build Customer List': {
    route: CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
    action: false,
  },
  'Create Your Digital Catalog': {
    route: CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
    action: false,
  },
  'Set Up WABA': {
    route: ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path,
    action: false,
  },
  'Launch Your Campaign': {
    route: CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST,
    action: true,
  },
};

const mainChecklistItems = [
  {
    name: 'Build Customer List',
    description:
      'Upload your customer list to send bulk WhatsApp campaigns from your ZöTok account. Perfect for reaching new and existing customers with ease.',
    buttonName: 'Build Customers',
    imageKey: 'BuildCustomer',
    panel: 'panel1',
  },
  {
    name: 'Create Your Digital Catalog',
    description:
      'Add products with images to build a WhatsApp catalog. Features add-to-cart and checkout for seamless ordering. Share directly with customers to simplify sales.',
    buttonName: 'Build Catalogue',
    imageKey: 'ManageCatalogue',
    panel: 'panel2',
  },
  {
    name: 'Set Up WABA',
    description:
      'Connect your Meta WhatsApp Business Account to ZöTok. Send bulk messages and take orders effortlessly. No account? We’ll create one!',
    buttonName: 'SetupWABA',
    imageKey: 'SetupWABA',
    panel: 'panel3',
  },
  {
    name: 'Launch Your Campaign',
    description:
      'Select a product, customer list, and campaign template, then hit send. Publish across WhatsApp, Facebook, and Instagram from one platform.',
    buttonName: 'Publish',
    imageKey: 'PublishCampaign',
    panel: 'panel4',
  },
];

const CustomTooltipComp: React.FC<TooltipRenderProps> = ({
  backProps,
  closeProps,
  continuous,
  index,
  primaryProps,
  skipProps,
  step,
  tooltipProps,
}) => {
  const currentTourStepIndex = useAppSelector(getCurrentTourStepIndex);
  console.log('props : ', {
    backProps,
    closeProps,
    continuous,
    index,
    primaryProps,
    skipProps,
    step,
    tooltipProps,
  });

  useEffect(() => {
    // Step 2: Attach a click listener to advance the tour
    const el = document.querySelector(step?.target as string);

    const handleClick = (e) => {
      console.log('Spotlight element clicked, going to next step...');
      primaryProps?.onClick(e);
    };

    if (el && step?.data?.tooltip) {
      el.addEventListener('click', handleClick);
    }

    return () => {
      if (el) {
        el.removeEventListener('click', handleClick);
      }
    };
  }, [currentTourStepIndex]);

  return (
    <div className="tour-guide-popup-container" {...tooltipProps}>
      {!step?.data?.tooltip && (
        <>
          <div className="tour-guide-popup-container-border" />
          <div className="tour-guide-popup-container-header">
            <span className="primary-font-semibold tour-guide-popup-container-header-steps">
              STEP {step?.data?.step}/{step?.data?.totalSteps}
            </span>
            <div className="tour-guide-popup-container-header-close">
              <CustomSvg
                svg={SHARED_SVGS.ChecklistCloseComp}
                colors={{ fill: '#8C8C8C' }}
                width={20}
                height={20}
              />
            </div>
          </div>
        </>
      )}
      {step?.content}
      {!step?.data?.tooltip && (
        <div
          className={`tour-guide-popup-container-button${
            step?.data?.goBack ? 's' : ''
          }`}
        >
          {step?.data?.goBack && (
            <span
              onClick={(e) => {
                backProps?.onClick(e);
                step?.data?.onClick?.();
              }}
              className="primary-font-semibold tour-guide-popup-container-buttons-secondary"
            >
              Back
            </span>
          )}
          <ZoButton
            onClick={(e) => {
              primaryProps?.onClick(e);
              step?.data?.buttonName !== 'Skip' && step?.data?.onClick?.();
            }}
            className="primary-font-semibold tour-guide-popup-container-buttons-primary"
            disabled={false}
            label={step?.data?.buttonName ? step?.data?.buttonName : 'Next'}
            style={{
              padding: '12px 16px',
              borderRadius: '4px',
              fontSize: '14px',
              lineHeight: '20px',
              background: '#32A7E8',
              color: '#FFFFFF',
            }}
            endIcon={
              <CustomSvg
                svg={
                  step?.data?.endIcon
                    ? step?.data?.endIcon
                    : SHARED_SVGS.RightArrowComp
                }
                colors={{ fill: 'white' }}
                width={20}
                height={20}
              />
            }
          />
        </div>
      )}
    </div>
  );
};

export const steps: Step[] = [
  {
    target: '.customer-screen-list-view',
    spotlightPadding: 5,
    content: (
      <div className="tour-guide-popup-container-content">
        <span className="primary-font-semibold tour-guide-popup-container-content-title">
          Review Customer List
        </span>
        <span className="primary-font-regular tour-guide-popup-container-content-description">
          Here's a list of 20 sample customers. Explore the list to understand
          how customers are structured.
          <br />
          <br />
          <span className="primary-font-regular tour-guide-popup-container-content-description-note">
            <span role="img" aria-label="pointer">
              👉
            </span>{' '}
            Click <span className="primry-font-semibold">Start</span> to explore
            a customer’s profile.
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
      onClick: () => {
        dispatch(updateActiveChecklistTaskItem('View and Edit Customers'));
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

    data: { tooltip: true, goBack: false },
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
          <span className="primry-font-semibold">Tap the pencil icon</span> to
          update fields like Customer Name, assigned team, segment.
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
      goBack: true,
      onClick: () => {
        dispatch(updateCloseDrawer('details'));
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
          Quickly input new customer details to expand your customer database
          and enhance your business relationships.
        </span>
      </div>
    ),
    placement: 'right-end',
    spotlightClicks: true,
    offset: 0,
    data: {
      step: 3,
      totalSteps: 3,
      buttonName: 'Done',
      endIcon: SHARED_SVGS.Task_Done,
      fill: 'white',
      goBack: true,
      onClick: () => {
        dispatch(updateCloseDrawer('add'));
        dispatch(
          updateShowChecklistCompletionModal({
            completedChecklist: 'Build Customer List',
          })
        );
      },
    },
  },
];

export const TourGuide: React.FC<{
  run?: boolean;
}> = ({ run = false }) => {
  const [tourSteps, setTourSteps] = useState<Step[]>();
  const [holdTourRun, setHoldTourRun] = useState<boolean>(true);
  const joyrideRef = React.useRef(null);

  const [openModal, setOpenModal] = useState(false);

  const shouldPauseTourExecution = useAppSelector(getPauseTourRun);
  const currentTourStepIndex = useAppSelector(getCurrentTourStepIndex);
  const openModalWithChecklistCompletionStatus = useAppSelector(
    getShowChecklistCompletionModal
  );

  const RenderModal: React.FC<{
    openModalWithChecklistCompletionStatus: any;
  }> = ({ openModalWithChecklistCompletionStatus }) => {
    const { completedChecklist } = openModalWithChecklistCompletionStatus;

    const [completionStatus, setCompletionStatus] = useState<any>({});
    const [activeChecklistItem, setActiveChecklistItem] = useState<
      number | null
    >(0);

    const [cardStack, setCardStack] = useState(mainChecklistItems);
    const [topCardIndex, setTopCardIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    const navigate = useNavigate();
    const userId = useAppSelector(getUserId);
    const updatedChecklistItems = useAppSelector(
      getChecklistSidebarCompletionStatus
    )[userId];

    const toKebabCase = (str) => {
      return str
        .replace(/([a-z])([A-Z])/g, '$1-$2') // add dash between camelCase
        .replace(/\s+|_+/g, '-') // replace spaces and underscores with dash
        .toLowerCase(); // convert to lowercase
    };

    const rotateCards = useCallback(() => {
      if (isAnimating) return;

      setIsAnimating(true);

      // Animate all cards simultaneously
      setTopCardIndex((prev) => (prev + 1) % cardStack.length);

      // Reset animation lock after transition completes
      setTimeout(() => {
        setIsAnimating(false);
        // Optional: Move first card to end after animation
        setCardStack((prev) => {
          const [first, ...rest] = prev;
          return [...rest, first];
        });
        setTopCardIndex(0); // Reset index since we rotated the array
      }, 600); // Match this with your CSS transition duration
    }, [cardStack.length, isAnimating]);

    useEffect(() => {
      setActiveChecklistItem(topCardIndex);
    }, [topCardIndex]);

    let currentStage;
    let restartJourney;

    switch (completedChecklist) {
      case 'Build Customer List':
        currentStage = 1;
        restartJourney = 'Customer';
        break;
      case 'Create Your Digital Catalog':
        currentStage = 2;
        restartJourney = 'Product';
        break;
      case 'Set Up WABA':
        currentStage = 3;
        restartJourney = null;
        break;
      case 'Launch Your Campaign':
        currentStage = 4;
        restartJourney = 'Campaign';
        break;
      default:
        currentStage = null;
        restartJourney = null;
        break;
    }

    useEffect(() => {
      if (!updatedChecklistItems || updatedChecklistItems.length === 0) return;

      setCompletionStatus((prev) => {
        let newStatus = { ...prev };

        // Check Build Customer List (first 3 items)
        const buildCustomerCompleted = updatedChecklistItems
          .slice(0, 3)
          .every((item) => item?.isCompleted === true);
        newStatus['Build Customer List'] = buildCustomerCompleted;

        // Check Manage Catalog (next 3 items)
        const manageCatalogCompleted = updatedChecklistItems
          .slice(3, 6)
          .every((item) => item?.isCompleted === true);
        newStatus['Create Your Digital Catalog'] = manageCatalogCompleted;

        // Check Set Up WABA (next 2 items)
        const setupWABACompleted = updatedChecklistItems
          .slice(6, 8)
          .every((item) => item?.isCompleted === true);
        newStatus['Set Up WABA'] = setupWABACompleted;

        // Check Publish Campaign (next 3 items)
        const publishCampaignCompleted = updatedChecklistItems
          .slice(8, 11)
          .every((item) => item?.isCompleted === true);
        newStatus['Launch Your Campaign'] = publishCampaignCompleted;

        return newStatus;
      });
    }, [updatedChecklistItems]);

    useEffect(() => {
      const timeout = setTimeout(() => {
        setTopCardIndex((prev) => (prev + 1) % mainChecklistItems.length);
      }, 5000); // 5 sec delay before first animation

      return () => clearTimeout(timeout);
    }, []);

    useEffect(() => {
      if (activeChecklistItem === null) {
        setActiveChecklistItem(0);
      } else {
        setActiveChecklistItem(topCardIndex);
      }
    }, []);

    return (
      <div className="modal-container-joyride">
        <div className="modal-container-joyride-header">
          <div className="modal-container-joyride-header-icon">
            <SHARED_SVGS.ChecklistCompletion width={151} height={135} />
          </div>
          <div className="primary-font-semibold modal-container-joyride-header-content">
            <span className="primary-font-semibold modal-container-joyride-header-content-title">
              Stage {currentStage} Completed!
            </span>
            {currentStage && currentStage < 4 && (
              <span className="modal-container-joyride-header-content-description">
                Continue to Stage {currentStage + 1}
              </span>
            )}
            {restartJourney && (
              <span className="modal-container-joyride-header-content-restart">
                Explore {restartJourney} Again
              </span>
            )}
          </div>
        </div>
        <span className="primary-font-semibold modal-container-joyride-description">
          Or click below to start with Manage Catalogue Listing
        </span>
        <div className="modal-container-joyride-card-stack-container">
          {mainChecklistItems?.map((item, idx) => {
            console.log('testing checklist-items from map : ', item);

            const positionIndex =
              (idx - topCardIndex + cardStack.length) % cardStack.length;
            const isTop = positionIndex === 0;

            return (
              <div
                key={`${item.name}-${idx}`} // Use a unique ID if available
                className={`card-stack-item ${isTop ? 'top' : ''}`}
                style={{
                  zIndex: cardStack.length - positionIndex,
                  left: `${positionIndex * 75}px`,
                  transition: isAnimating ? 'all 0.6s ease' : 'none',
                }}
                onClick={(e) => {
                  if (!isTop) return;
                  e.stopPropagation();
                  setActiveChecklistItem(idx);
                }}
              >
                <div
                  className={`${
                    activeChecklistItem === idx
                      ? 'border-container-selected'
                      : 'border-container'
                  }`}
                >
                  <div
                    className={`home-screen-new-container-body-steps-item`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveChecklistItem(idx);
                    }}
                  >
                    <div className="home-screen-new-container-body-steps-item-body">
                      <span className="home-screen-new-container-body-steps-item-body-label">
                        Step {idx + 1}
                      </span>

                      <div className="home-screen-new-container-body-steps-item-body-container">
                        <img
                          src={SHARED_PNGS[item.imageKey]}
                          alt=""
                          className="home-screen-new-container-body-steps-item-body-container-image"
                        />
                        <div className="home-screen-new-container-body-steps-item-body-container-text">
                          <span className="home-screen-new-container-body-steps-item-body-container-text-heading primary-font-semibold">
                            {item?.name}
                          </span>
                          <span className="home-screen-new-container-body-steps-item-body-container-text-subheading">
                            {item?.description}
                          </span>
                        </div>
                      </div>
                    </div>

                    <ZoButton
                      label={item?.buttonName}
                      disabled={!(topCardIndex === idx)}
                      onClick={async (e) => {
                        e.stopPropagation();
                        dispatch(updateShowChecklistSidebar(true));
                        dispatch(
                          updateExpandPanelFromHomeScreen(
                            item?.panel as Expanded
                          )
                        );
                        dispatch(updateActiveChecklistTaskItem(''));
                        if (_.startCase(item.name) in RedirectChecklistRoutes) {
                          navigate(
                            RedirectChecklistRoutes[_.startCase(item.name)]
                              .route
                          );
                        }
                      }}
                      startIcon={
                        completionStatus[item.name] && (
                          <SHARED_SVGS.ChecklistCompletedComp
                            width={20}
                            height={20}
                          />
                        )
                      }
                      className={`home-screen-new-container-body-steps-item-button primary-font-semibold ${toKebabCase(
                        item?.name
                      )} ${
                        activeChecklistItem === idx ? 'button-selected' : ''
                      } ${
                        completionStatus[item?.name] ? 'button-completed' : ''
                      }`}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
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
          selector = '.customer-details-drawer-close-icon';
          break;
        case 4:
          selector = '.joyride-add-customer-selector';
          break;
        default:
          return;
      }

      interval = setInterval(() => {
        if (document.querySelector(selector)) {
          console.log(
            `Step ${currentTourStepIndex} element found, running Joyride`
          );
          setTourSteps(steps);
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
        run={run && !holdTourRun && !shouldPauseTourExecution}
        stepIndex={currentTourStepIndex}
        tooltipComponent={CustomTooltipComp}
        continuous
        disableScrolling
        debug
        spotlightClicks={false}
        disableOverlayClose={true}
        steps={tourSteps}
        callback={(data) => {
          console.log('react-joyride : ', data);
          // handleScrollOffset(data)
          const { action, index, type, status } = data;

          if (type === 'step:after' && action === 'next') {
            dispatch(updateCurrentTourStepIndex(index + 1)); // Go to next step
          }
          if (type === 'step:after' && action === 'prev' && index > 0) {
            dispatch(updateCurrentTourStepIndex(index - 1)); // Go to next step
          }
          if (type === 'step:after' && action === 'skip') {
            dispatch(updateCurrentTourStepIndex(index + 1));
          }
          if (status === 'finished' || status === 'skipped') {
            dispatch(updateCurrentTourStepIndex(0)); // Reset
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
          <RenderModal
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
