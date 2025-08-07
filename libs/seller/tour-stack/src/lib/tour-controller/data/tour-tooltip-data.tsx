import {
  FirebaseTourProgress,
  dispatch,
  updateActiveTourTooltipIndex,
  updateShowChecklistCompletionModal,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { Step } from 'react-joyride';
import { updateTourProgress } from '../../firebase-controller';
import { CFA_COMMERCE_APP_ROUTES } from '@zonofi/shared';

export const TourTooltipData = (
  currentTourStepIndex: number,
  currentChecklistItemIndex: number,
  tourDataFromFirebase: FirebaseTourProgress[],
  navigate?: any
): Step[][] => {
  console.log(
    'tooltip data called, currentActiveItemIndex',
    currentChecklistItemIndex
  );

  return [
    [
      {
        target: '.customer-screen-list-view',
        spotlightPadding: 5,
        disableOverlay: true,
        offset: 0,
        disableBeacon: true,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              left: '-35%',
              top: '33%',
            },
          },
        },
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
          moduleStartTooltip: 1,
          step: 1,
          totalSteps: 3,
          buttonName: 'Start',
          onClick: (
            e: any,
            primaryProps: { onClick: (arg0: any) => void },
            backProps: any,
            skipProps: any
          ) => {
            console.log(
              'currentChecklistItemIndex from tourdata for customers: ',
              currentChecklistItemIndex
            );
            const checklistItemId = tourDataFromFirebase?.find(
              (tour) => tour.order === currentChecklistItemIndex
            )?.id;

            console.log('checklistItemId: ', checklistItemId);
            currentChecklistItemIndex === 1 &&
              checklistItemId &&
              updateTourProgress(checklistItemId || '');
            console.log(
              'currentChecklistItemIndex from tourdata for customers after: ',
              currentChecklistItemIndex
            );
            primaryProps.onClick(e);
          },
          goBack: false,
        },
      },
      {
        target: '.customer-details_sec',
        spotlightPadding: 5,
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              top: '-5px',
            },
          },
        },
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
        placement: 'right-start',
        spotlightClicks: true,
        data: {
          moduleStartTooltip: 2,
          tooltip: true,
          goBack: false,
          arrowDirection: 'left-start',
        },
      },
      {
        target: '.tour-customer-details-drawer',
        spotlightPadding: 0,
        disableBeacon: true,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              left: '19px',
            },
          },
        },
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
              Click Next to learn how to edit these details.
            </span>
          </div>
        ),
        placement: 'left-start',
        spotlightClicks: true,
        data: {
          step: 2,
          totalSteps: 3,
          goBack: true,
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
            backProps.onClick(e);
          },
        },
      },
      {
        target: '.tour-customer-details-drawer',
        spotlightPadding: 0,
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              left: '9px',
              top: '0px',
            },
          },
        },
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Edit Customer
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              <span className="primry-font-semibold">Tap the pencil icon</span>{' '}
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
          buttonName: 'Skip',
          onSkipClick: (
            e: any,
            primaryProps: any,
            backProps: any,
            skipProps: any
          ) => {
            dispatch(updateActiveTourTooltipIndex(currentTourStepIndex + 2));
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
        target: '.tour-customer-edit-drawer',
        spotlightPadding: 0,
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              left: '9px',
              top: '0px',
            },
          },
        },
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Edit Customer
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Update customer details like name, contact number, route or
              segment.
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
          buttonName: 'Skip',
          stepsToSkip: 3,
          goBack: true,
          onBackClick: (
            e: any,
            primaryProps: any,
            backProps: { onClick: (arg0: any) => void },
            skipProps: any
          ) => {
            dispatch(updateActiveTourTooltipIndex(1));
          },
          onSkipClick: (
            e: any,
            primaryProps: any,
            backProps: any,
            skipProps: any
          ) => {
            primaryProps.onClick(e);
          },
        },
      },
      {
        target: '.tour-customer-drawer-close-icon',
        spotlightPadding: 5,
        disableBeacon: true,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              left: '9px',
              top: '-5px',
            },
          },
        },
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
        placement: 'left-start',
        spotlightClicks: true,
        data: { tooltip: true, goBack: false, arrowDirection: 'right-start' },
      },
      {
        target: '.tour-add-customer-selector',
        spotlightPadding: 5,
        disableBeacon: true,
        floaterProps: {
          hideArrow: true,
        },
        offset: 0,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Add Customer
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Click on Add Customer to enter details like name, mobile number,
              route, and segment.
              <br />
              <br /> Add a real customer if you're ready or use Auto-Fill to
              quickly try the flow with sample data.
            </span>
          </div>
        ),
        placement: 'bottom-start',
        spotlightClicks: true,
        data: {
          moduleStartTooltip: 3,
          tooltip: true,
          step: 2,
          totalSteps: 3,
          goBack: false,
          showBorder: true,
        },
      },
      {
        target: '.tour-customer-dropdown-add-button',
        spotlightPadding: 5,
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
        },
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
        placement: 'left-start',
        spotlightClicks: true,
        data: {
          step: 3,
          totalSteps: 3,
          buttonName: 'Skip',
          goBack: true,
          onBackClick: (
            e: any,
            primaryProps: any,
            backProps: any,
            skipProps: any
          ) => {
            dispatch(updateActiveTourTooltipIndex(6));
          },
          onSkipClick: (
            e: any,
            primaryProps: any,
            backProps: any,
            skipProps: any
          ) => {
            dispatch(updateActiveTourTooltipIndex(currentTourStepIndex + 3));
            const checklistItemId = tourDataFromFirebase?.find(
              (tour) => tour.order === currentChecklistItemIndex
            )?.id;
            checklistItemId && updateTourProgress(checklistItemId || '');
            dispatch(updateShowChecklistCompletionModal(1));
          },
        },
      },
      {
        target: '.tour-customer-add-drawer',
        spotlightPadding: 0,
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              left: '9px',
              top: '0px',
            },
          },
        },
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Auto Fill Data
            </span>
            <br />
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              You add customer details like name, contact number, route, or
              segment.
              <br />
              <br />
              <span className="primary-font-regular">
                If you're just exploring, use the Auto-Fill Data option to
                quickly prefill values and test the experience.
              </span>
            </span>
          </div>
        ),
        placement: 'left-start',
        spotlightClicks: true,
        data: {
          tooltip: true,
          tooltipButton: "I'll Fill it",
          showBorder: true,
          onTooltipClick: (
            e: any,
            primaryProps: { onClick: (arg0: any) => void },
            backProps: any,
            skipProps: any
          ) => {
            primaryProps.onClick(e);
          },
        },
      },
      {
        target: '.customer-details-add-customer-button',
        disableBeacon: true,
        floaterProps: {
          hideArrow: true,
        },
        content: null,
        disableOverlay: true,
      },
      {
        target: '.modal-container-joyride',
        disableBeacon: true,
        floaterProps: {
          hideArrow: true,
        },
        content: null,
        disableOverlay: true,
      },
    ],
    [
      {
        target: '.products-table',
        spotlightPadding: 5,
        disableBeacon: true,
        disableOverlay: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              left: '-35%',
              top: '33%',
            },
          },
        },
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Review Product List
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Here’s a list of 10 sample products. Explore the list to
              understand how products are structured in the system.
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
          moduleStartTooltip: 4,
          step: 1,
          totalSteps: 3,
          buttonName: 'Start',
          onClick: (
            e: any,
            primaryProps: { onClick: (arg0: any) => void },
            backProps: any,
            skipProps: any
          ) => {
            console.log(
              'currentChecklistItemIndex from tourdata for products: ',
              currentChecklistItemIndex
            );
            const checklistItemId = tourDataFromFirebase?.find(
              (tour) => tour.order === currentChecklistItemIndex
            )?.id;
            currentChecklistItemIndex === 4 &&
              checklistItemId &&
              updateTourProgress(checklistItemId || '');
            primaryProps.onClick(e);
          },
          goBack: false,
        },
      },
      {
        target:
          '.products-table table tbody tr:nth-child(2) td:nth-child(1) div',
        spotlightPadding: 5,
        disableBeacon: false,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              top: '-5px',
            },
          },
        },
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              View product
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              <span className="primary-font-semibold">
                Tap on the product name
              </span>{' '}
              to open their full profile in a drawer view.
            </span>
          </div>
        ),
        placement: 'right-start',
        spotlightClicks: true,
        data: {
          moduleStartTooltip: 5,
          tooltip: true,
          goBack: false,
          arrowDirection: 'left-start',
        },
      },
      {
        target: '.tour-product-details-drawer',
        spotlightPadding: 0,
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              left: '9px',
            },
          },
        },
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Product Details
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              You’ll be able to view and manage product specs like MOQ,Pack
              size, unit ,category, and SKU Code.
              <br />
              <br />
              <span role="img" aria-label="pointer">
                👉
              </span>{' '}
              Next to learn how to edit these fields.
            </span>
          </div>
        ),
        placement: 'left-start',
        spotlightClicks: true,
        data: {
          step: 2,
          totalSteps: 3,
          buttonName: 'Next',
          goBack: true,
          onBackClick: (
            e: any,
            primaryProps: any,
            backProps: { onClick: (arg0: any) => void },
            skipProps: any
          ) => {
            backProps.onClick(e);
          },
          onClick: (
            e: any,
            primaryProps: { onClick: (arg0: any) => void },
            closeProps: any,
            skipProps: any
          ) => {
            primaryProps.onClick(e);
          },
        },
      },
      {
        target: '.tour-product-details-drawer',
        spotlightPadding: 0,
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              left: '9px',
              top: '0px',
            },
          },
        },
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Edit product
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              <span className="primry-font-semibold">Tap the pencil icon</span>{' '}
              to update fields like product Name, assigned team, segment.
            </span>{' '}
            <br />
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
          buttonName: 'Skip',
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
            dispatch(updateActiveTourTooltipIndex(currentTourStepIndex + 2));
          },
        },
      },
      {
        target: '.tour-product-edit-drawer',
        spotlightPadding: 0,
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              left: '9px',
              top: '0px',
            },
          },
        },
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Edit product
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              <span className="primry-font-semibold">Tap the pencil icon</span>{' '}
              to update fields like product Name, assigned team, segment.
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
          buttonName: 'Skip',
          goBack: true,
          onSkipClick: (
            e: any,
            primaryProps: any,
            backProps: any,
            skipProps: any
          ) => {
            dispatch(updateActiveTourTooltipIndex(currentTourStepIndex + 2));
          },
          onBackClick: (
            e: any,
            primaryProps: any,
            backProps: { onClick: (arg0: any) => void },
            skipProps: any
          ) => {
            dispatch(updateActiveTourTooltipIndex(1));
          },
        },
      },
      {
        target: '.tour-product-drawer-close-icon',
        spotlightPadding: 5,
        disableBeacon: true,
        floaterProps: {
          hideArrow: true,
        },
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Close Details Drawer
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Tap on a close icon button to{' '}
              <span className="primary-font-semibold">
                “close the product details drawer”.
              </span>{' '}
            </span>
          </div>
        ),
        placement: 'bottom-end',
        spotlightClicks: true,
        data: { tooltip: true, goBack: false, arrowDirection: 'top-end' },
      },
      {
        target: '.tour-product-drawer-close-icon',
        spotlightPadding: 5,
        disableBeacon: true,
        floaterProps: {
          hideArrow: true,
        },
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Close Edit Drawer
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Tap on a close icon to
              <span className="primary-font-semibold">
                “close the edit product drawer”.
              </span>
            </span>
          </div>
        ),
        placement: 'bottom-end',
        spotlightClicks: true,
        data: { tooltip: true, goBack: false, arrowDirection: 'top-end' },
      },
      {
        target: '.tour-add-product-selector',
        spotlightPadding: 7,
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
        },
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Add product
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              <span className="primary-font-semibold">Click Add Product</span>{' '}
              to create a new SKU manually. You’ll be able to input product
              name, pricing, pack size, and map it to a brand or category.
              <br />
              <br />
              <span className="primary-font-regular">
                Use Auto-Fill to try this quickly with test data.
              </span>
            </span>
          </div>
        ),
        placement: 'bottom-start',
        spotlightClicks: true,
        data: {
          moduleStartTooltip: 6,
          tooltip: true,
          step: 3,
          totalSteps: 3,
          goBack: false,
          showBorder: true,
        },
      },
      {
        target: '.tour-product-dropdown-add-button',
        spotlightPadding: 5,
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
        },
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Add product
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              <span className="primary-font-regular">
                Use the Add Product button
              </span>{' '}
              to manually create a new product.
              <br />
              <br />
              <span>
                Fill in the product name, SKU code, price, pack size, and assign
                it to a category or brand.
              </span>
            </span>
          </div>
        ),
        placement: 'left-start',
        spotlightClicks: true,
        data: {
          step: 3,
          totalSteps: 3,
          goBack: true,
          buttonName: 'Skip',
          onSkipClick: (
            e: any,
            primaryProps: any,
            backProps: any,
            skipProps: any
          ) => {
            dispatch(updateActiveTourTooltipIndex(currentTourStepIndex + 1));
            const checklistItemId = tourDataFromFirebase?.find(
              (tour) => tour.order === currentChecklistItemIndex
            )?.id;
            checklistItemId && updateTourProgress(checklistItemId || '');
            dispatch(updateShowChecklistCompletionModal(2));
          },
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
        target: '.tour-product-add-drawer',
        spotlightPadding: 0,
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              left: '9px',
              top: '0px',
            },
          },
        },
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Auto Fill Data
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Add product details like name, price, pack size, and more.
              <br />
              <br />
              <span className="primary-font-regular">
                If you're just exploring,{' '}
                <span className="primary-font-semibold">
                  use Auto-Fill Data
                </span>{' '}
                to populate these fields with sample info.
              </span>
            </span>
          </div>
        ),
        placement: 'left-start',
        spotlightClicks: true,
        data: {
          step: 3,
          totalSteps: 3,
          tooltip: true,
          showBorder: true,
          tooltipButton: "I'll Fill it",
          onTooltipClick: (
            e: any,
            primaryProps: { onClick: (arg0: any) => void },
            backProps: any,
            skipProps: any
          ) => {
            primaryProps.onClick(e);
          },
        },
      },
      {
        target: '.tour-product-add-button',
        disableBeacon: true,
        floaterProps: {
          hideArrow: true,
        },
        content: null,
        disableOverlay: true,
      },
      {
        target: '.modal-container-joyride',
        disableBeacon: true,
        floaterProps: {
          hideArrow: true,
        },
        content: null,
        disableOverlay: true,
      },
    ],
    // [
    //   {
    //     target: '.tour-waba-add-selector',
    //     spotlightPadding: 5,
    //     disableBeacon: true,
    //     offset: 0,
    //     floaterProps: {
    //       hideArrow: true,
    //     },
    //     content: (
    //       <div className="tour-guide-popup-container-content">
    //         <span className="primary-font-semibold tour-guide-popup-container-content-title">
    //           Add WABA Account
    //         </span>
    //         <span className="primary-font-regular tour-guide-popup-container-content-description">
    //           Click the "Add WABA" button create your WABA account.
    //         </span>
    //       </div>
    //     ),
    //     placement: 'left-end',
    //     spotlightClicks: true,
    //     data: {
    //       moduleStartTooltip: 7,
    //       tooltip: true,
    //       goBack: false,
    //       arrowDirection: 'right-end',
    //     },
    //   },
    //   {
    //     target: '.tour-waba-dropdown-add-button',
    //     spotlightPadding: 5,
    //     offset: 0,
    //     floaterProps: {
    //       hideArrow: true,
    //     },
    //     disableBeacon: true,
    //     content: (
    //       <div className="tour-guide-popup-container-content">
    //         <span className="primary-font-semibold tour-guide-popup-container-content-title">
    //           Add WABA
    //         </span>
    //         <span className="primary-font-regular tour-guide-popup-container-content-description">
    //           Click on "Add WABA" button from the dropdown to create your waba
    //           account.
    //         </span>
    //       </div>
    //     ),
    //     placement: 'left-end',
    //     spotlightClicks: true,
    //     data: {
    //       tooltip: true,
    //       goBack: false,
    //       arrowDirection: 'right-end',
    //     },
    //   },
    //   {
    //     target: '.tour-waba-setup-content-wrapper',
    //     spotlightPadding: 5,
    //     disableBeacon: true,
    //     offset: 0,
    //     floaterProps: {
    //       hideArrow: true,
    //     },
    //     content: (
    //       <div className="tour-guide-popup-container-content">
    //         <span className="primary-font-semibold tour-guide-popup-container-content-title">
    //           Generate Link
    //         </span>
    //         <span className="primary-font-regular tour-guide-popup-container-content-description">
    //           click the “Generate Link” button to create your WhatsApp Business
    //           Account (WABA) setup link.
    //         </span>
    //       </div>
    //     ),
    //     placement: 'left',
    //     spotlightClicks: true,
    //     data: {
    //       moduleStartTooltip: 8,
    //       tooltip: true,
    //       goBack: false,
    //       showBorder: true,
    //     },
    //   },
    //   {
    //     target: '.tour-waba-embedded-signup-card',
    //     spotlightPadding: 5,
    //     offset: 0,
    //     floaterProps: {
    //       hideArrow: true,
    //     },
    //     disableBeacon: true,
    //     content: (
    //       <div className="tour-guide-popup-container-content">
    //         <span className="primary-font-semibold tour-guide-popup-container-content-title">
    //           Embedded Sign-Up link
    //         </span>
    //         <span className="primary-font-regular tour-guide-popup-container-content-description">
    //           Click on the embedded sign-up link to launch the WABA creation
    //           flow.
    //         </span>
    //       </div>
    //     ),
    //     placement: 'left-end',
    //     spotlightClicks: true,
    //     data: {
    //       tooltip: true,
    //       goBack: false,
    //     },
    //   },
    //   {
    //     target: '.tour-waba-drawer',
    //     disableBeacon: true,
    //     floaterProps: {
    //       hideArrow: true,
    //     },
    //     content: null,
    //     disableOverlay: true,
    //   },
    // ],
    [
      {
        target: '.tour-campaign-screen',
        spotlightPadding: 5,
        disableBeacon: true,
        disableOverlay: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          disableFlip: true,
          styles: {
            floaterOpening: {
              left: '45%',
              top: '35%',
            },
          },
        },
        placement: 'left-start',
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Maximize Revenue with Targeted Campaigns
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              This dashboard gives you a real-time view of how your WhatsApp
              campaigns are performing — from total revenue to source-wise
              contribution. Use it to identify what’s working and double down on
              high-impact strategies.
              <br />
              <br />
              Tip: Smart campaigns drive repeat orders and brand recall
            </span>
          </div>
        ),
        spotlightClicks: false,
        data: {
          moduleStartTooltip: 7,
          step: 1,
          totalSteps: 3,
          buttonName: 'Start',
          onClick: (
            e: any,
            primaryProps: { onClick: (arg0: any) => void },
            backProps: any,
            skipProps: any
          ) => {
            primaryProps.onClick(e);
            const checklistItemId = tourDataFromFirebase?.find(
              (tour) => tour.order === currentChecklistItemIndex
            )?.id;
            currentChecklistItemIndex === 7 &&
              checklistItemId &&
              updateTourProgress(checklistItemId || '');
          },
          goBack: false,
        },
      },
      {
        target:
          '.fixActionColumn.tour-campaign-data-table .generic-table.table tbody tr td:nth-child(1) div',
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
        },
        spotlightPadding: 5,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Explore Your Campaigns
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Tap on this campaign to drill down into performance. Get
              visibility into what was sent, who engaged, and how much revenue
              was generated.
            </span>
          </div>
        ),
        placement: 'right-start',
        spotlightClicks: true,
        data: {
          moduleStartTooltip: 8,
          tooltip: true,
          goBack: false,
          arrowDirection: 'left-start',
        },
      },
      {
        target: '.campaign-detail-info',
        placement: 'bottom-start',
        offset: 0,
        spotlightPadding: 0,
        styles: {
          spotlight: {
            paddingTop: '62px',
            paddingBottom: '62px',
            transform: 'translateY(-62px)',
          },
        },
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              top: '8%',
            },
          },
        },
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Explore Campaign Insights
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              This page gives you a 360° view of your campaign —
              <br />
              <br />
              <span className="primary-font-semibold">Analytics Tab</span>:
              Funnel of Sent, Impressions, Engaged & Ordered.
              <br />
              <br />
              <span className="primary-font-semibold">Customers Tab</span>: All
              users targeted — filter by engagement.
              <br />
              <br />
              <span className="primary-font-semibold">Products Tab</span>: Track
              SKUs, orders, and order value.
              <br />
              <br />
              <span className="primary-font-semibold">Actions TabActions</span>:
              Tap Actions to edit, publish ,resend, or manage the campaign.
              <br />
              <br />
              <span role="img" aria-label="chart">
                📊
              </span>{' '}
              Use these insights to optimize future campaigns and boost
              conversions.
            </span>
          </div>
        ),
        spotlightClicks: false,
        disableBeacon: true,
        data: {
          buttonName: 'Next',
          maxWidth: '376px',
          step: 2,
          totalSteps: 3,
          onClick: (
            e: any,
            primaryProps: { onClick: (arg0: any) => void },
            backProps: any,
            skipProps: any
          ) => {
            primaryProps.onClick(e);
          },
          goBack: true,
          onBackClick: (
            e: any,
            primaryProps: any,
            backProps: { onClick: (arg0: any) => void },
            skipProps: any
          ) => {
            navigate(CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST);
            dispatch(updateActiveTourTooltipIndex(1));
          },
        },
      },
      {
        target: ' .tour-campaign-customer-tab',
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              top: '2%',
              left: '14%',
            },
          },
        },
        spotlightPadding: 5,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              View Customers
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              See the list of all customers targeted in this campaign.
              <br />
              <br />
              📌 Use engagement filters to identify hot leads, and tailor
              follow-ups for those who viewed but didn’t order.
            </span>
          </div>
        ),
        placement: 'bottom-end',
        spotlightClicks: true,
        data: {
          tooltip: true,
          arrowDirection: 'top-start',
          goBack: false,
        },
      },
      {
        target: '.tour-campaign-customer-list',
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              top: '45%',
              left: '33%',
            },
          },
        },
        placement: 'top-start',
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Know Your Customers
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Here you’ll see a list of all customers reached in this campaign.
              Use this to personalize future campaigns or filter by engagement.
              <br />
              <br />
              💡Tailor follow-ups for engaged but non-ordering users — they’re
              your lowest-hanging fruit
            </span>
          </div>
        ),
        data: {
          buttonName: 'Next',
          step: 2,
          totalSteps: 3,
          onClick: (
            e: any,
            primaryProps: { onClick: (arg0: any) => void },
            backProps: any,
            skipProps: any
          ) => {
            primaryProps.onClick(e);
          },
          goBack: true,
          onBackClick: (
            e: any,
            primaryProps: any,
            backProps: { onClick: (arg0: any) => void },
            skipProps: any
          ) => {
            navigate(CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST);
            dispatch(updateActiveTourTooltipIndex(1));
          },
        },
      },
      {
        target: ' .tour-campaign-product-tab ',
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              top: '2%',
              left: '8%',
            },
          },
        },
        spotlightPadding: 5,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              View Campaign Products
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              This tab shows every product included in the campaign.
              <br />
              <br />
              📦 Track order quantities and values to know what’s performing
              best.
            </span>
          </div>
        ),
        placement: 'bottom',
        spotlightClicks: true,
        data: {
          tooltip: true,
          goBack: false,
          arrowDirection: 'top-start',
        },
      },
      {
        target: '.tour-campaign-product-list',
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              top: '45%',
              left: '33%',
            },
          },
        },
        placement: 'top-start',
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              What's Driving Orders - Products Tab{' '}
              <span role="img" aria-label="rocket-icon">
                🚀
              </span>
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              View each SKU’s contribution — orders, quantity, and value. Learn
              which products attracted attention and which didn’t.
              <br />
              <br />
              <span role="img" aria-label="bulb-icon">
                💡
              </span>
              Optimize your next campaign by focusing on high-performing or
              understocked items
            </span>
          </div>
        ),
        data: {
          buttonName: 'Next',
          onClick: (
            e: any,
            primaryProps: { onClick: (arg0: any) => void },
            backProps: any,
            skipProps: any
          ) => {
            primaryProps.onClick(e);
          },
          goBack: true,
          onBackClick: (
            e: any,
            primaryProps: any,
            backProps: { onClick: (arg0: any) => void },
            skipProps: any
          ) => {
            navigate(CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST);
            dispatch(updateActiveTourTooltipIndex(1));
          },
        },
      },
      {
        target: '.tour-campaign-edit-button',
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
        },
        spotlightPadding: 5,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Craft a High-Converting Message
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Edit your campaign copy, header media, and variables. Make the
              message compelling, personal, and time-sensitive.
            </span>
          </div>
        ),
        placement: 'left-end',
        spotlightClicks: true,
        data: {
          tooltip: true,
          goBack: false,
        },
      },
      {
        target: '.tour-campaign-save-button',
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
        },
        content: null,
        disableOverlay: true,
        spotlightClicks: true,
      },
      {
        target: '.tour-campaign-action-button-selector',
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
        },
        spotlightPadding: 5,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Publish Campaign
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Click on{' '}
              <span className="primary-font-semibold">"Actions" button</span> to
              publish your campaign from the dropdown menu.
            </span>
          </div>
        ),
        placement: 'left-start',
        spotlightClicks: true,
        data: {
          moduleStartTooltip: 9,
          arrowDirection: 'right-start',
          tooltip: true,
          showBorder: true,
          goBack: false,
        },
      },
      {
        target: '.tour-campaign-publish-button',
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
        },
        spotlightPadding: 5,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Publish Campaign
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Click on <span className="primary-font-semibold">Publish</span> to
              publish your campaign now !
            </span>
          </div>
        ),
        placement: 'left-start',
        spotlightClicks: true,
        data: {
          tooltip: true,
          arrowDirection: 'right-start',
          goBack: false,
        },
      },
      {
        target:
          '.whatsapp-chat-simulator .whatsapp-chat-item:first-of-type .message-template .button-container .know-more',
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
        },
        spotlightPadding: 5,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Know More
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Click on <span className="primary-font-semibold">Know More</span>{' '}
              to know more about the campaign!
            </span>
          </div>
        ),
        placement: 'right-start',
        spotlightClicks: true,
        data: {
          tooltip: true,
          arrowDirection: 'left-start',
          goBack: false,
        },
      },
      {
        target:
          '.whatsapp-chat-simulator .whatsapp-chat-item:first-of-type .message-template .button-container .order-now',
        disableBeacon: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
        },
        spotlightPadding: 5,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Order Now
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Click on{' '}
              <span className="primary-font-semibold">"Order Now"</span> to view
              the catalogue!
            </span>
          </div>
        ),
        placement: 'right-start',
        spotlightClicks: true,
        data: {
          tooltip: true,
          arrowDirection: 'left-start',
          goBack: false,
        },
      },
      {
        target: '.campaign-jtbd-form-card .image-selection-container',
        disableBeacon: true,
        disableOverlay: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              zIndex: 999,
            },
          },
        },
        spotlightPadding: 5,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Select Sample Images
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Choose the below any sample images for the campaign.
            </span>
          </div>
        ),
        placement: 'top',
        spotlightClicks: true,
        data: {
          tooltip: true,
          arrowDirection: 'bottom-center',
          goBack: false,
        },
      },
      {
        target:
          '.facebook-campaign-mobile-preview-content .link-box .cta-button',
        disableBeacon: true,
        disableOverlay: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
        },
        spotlightPadding: 5,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              CTWA Ad
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Click on “WhatsApp” button to test the CTWA flow.
            </span>
          </div>
        ),
        placement: 'left',
        spotlightClicks: true,
        data: {
          tooltip: true,
          arrowDirection: 'right-center',
          goBack: false,
        },
      },
    ],
  ];
};
