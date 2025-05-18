import {
  dispatch,
  updateActiveChecklistTaskItem,
  updateActiveTourTooltipIndex,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import { Step } from 'react-joyride';
import { updateTourProgress } from '../../firebase-controller';

export const TourTooltipData = (
  waitForDrawer: any,
  currentTourStepIndex: any
): Step[][] => {
  console.log('tooltip data called');
  return [
    [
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
            dispatch(updateActiveChecklistTaskItem('View and Edit Customers'));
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
          onClick: (e: any, primaryProps: { onClick: (arg0: any) => void }) => {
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
              dispatch(updateActiveTourTooltipIndex(currentTourStepIndex + 1));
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
        target: '.joyride-edit-customer-drawer',
        spotlightPadding: 0,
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
            // dispatch(updateActiveTourTooltipIndex(currentTourStepIndex + 1));
            primaryProps.onClick(e);
          },
        },
      },
      {
        target: '.tour-customer-drawer-close-icon',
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
            dispatch(updateActiveTourTooltipIndex(1));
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
            dispatch(updateActiveTourTooltipIndex(7));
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
    ],
    [
      {
        target: '.product-screen-list-view',
        spotlightPadding: 5,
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
          step: 1,
          totalSteps: 3,
          buttonName: 'Start',
          onClick: () => {
            dispatch(updateActiveChecklistTaskItem('View and Edit Products'));
          },
          goBack: false,
        },
      },
      {
        target:
          '.fixActionColumn.product-data-table .generic-table.table tbody tr td:nth-child(2) div',
        spotlightPadding: 5,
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
        placement: 'right',
        spotlightClicks: true,

        data: { tooltip: true, goBack: false },
      },
      {
        target: '.product-details-drawer-container',
        spotlightPadding: 0,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              product Details
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              You’ll be able to see contact info, assigned segments, routes,
              teams, and everything needed about the product.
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
          buttonName: 'Skip',
          goBack: true,
          onClick: () => {
            // dispatch(updateCloseDrawer('details'));
          },
        },
      },
      {
        target: '.product-details-drawer-container',
        spotlightPadding: 0,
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
        offset: 0,
        data: {
          step: 2,
          totalSteps: 3,
          buttonName: 'Edit',
          extraButton: 'Skip',
          endIcon: SHARED_SVGS.EditPencilIconWhite,
          goBack: true,
        },
      },
      {
        target: '.joyride-edit-product-drawer',
        spotlightPadding: 0,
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
        offset: 0,
        data: {
          step: 2,
          totalSteps: 3,
          buttonName: 'Skip',
          goBack: true,
        },
      },
      {
        target: '.product-details-drawer-close-icon',
        spotlightPadding: 5,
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
        placement: 'left-end',
        spotlightClicks: true,
        data: { tooltip: true, goBack: false },
      },
      {
        target: '.joyride-add-product-selector',
        spotlightPadding: 5,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Add product
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              <span role="img" aria-label="rocket">
                🚀
              </span>{' '}
              Quickly input new product details to expand your product database
              and enhance your business relationships.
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
        },
      },
      {
        target: '.joyride-add-product-selector',
        spotlightPadding: 5,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Add product
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Use the Add product button to manually enter a new product.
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
        },
      },
      {
        target: '.create-products-auto-fill-data',
        spotlightPadding: 5,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Auto Fill Data
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              You add product details like name, contact number, route, or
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
    ],
    [
      {
        target: '.waba-setup-content',
        spotlightPadding: 5,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Generate Link
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              click the “Generate Link” button to create your WhatsApp Business
              Account (WABA) setup link.
            </span>
          </div>
        ),
        placement: 'left-end',
        spotlightClicks: false,
        data: {
          step: 1,
          totalSteps: 2,
          onClick: () => {
            dispatch(updateActiveChecklistTaskItem('WABA Sign Up'));
          },
          goBack: false,
        },
      },
      {
        target: '.embedded-signup-card',
        spotlightPadding: 5,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Embedded Sign-Up link
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Click on the embedded sign-up link to launch the WABA creation
              flow.
            </span>
          </div>
        ),
        placement: 'left-end',
        spotlightClicks: false,
        data: {
          step: 2,
          totalSteps: 2,
          onClick: () => {
            dispatch(updateActiveChecklistTaskItem('WABA Sign Up'));
          },
          goBack: false,
        },
      },
    ],
    // [],
  ];
};

// export const customerTourItem1: Step[] = [];

// export const customerTourItem2: Step[] = [];

// export const customerTourItem3: Step[] = [];

// export const productTourItem1: Step[] = [
// ];

// export const productTourItem2: Step[] = [
// ];

// export const productTourItem3: Step[] = [
// ];

// export const wabaTourItem1: Step[] = [
// ];
