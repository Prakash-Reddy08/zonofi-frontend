import {
  FirebaseTourProgress,
  dispatch,
  updateActiveChecklistItemIndex,
  updateActiveTourTooltipIndex,
  updateShowChecklistCompletionModal,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { Step } from 'react-joyride';
import { updateTourProgress } from '../../firebase-controller';

export const TourTooltipData = (
  currentTourStepIndex: number,
  currentChecklistItemIndex: number,
  tourDataFromFirebase: FirebaseTourProgress[]
): Step[][] => {
  console.log('tooltip data called');

  return [
    [
      {
        target: '.customer-screen-list-view',
        spotlightPadding: 5,
        disableBeacon: true,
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
            primaryProps.onClick(e);
            dispatch(
              updateActiveChecklistItemIndex(currentChecklistItemIndex + 1)
            );
            const checklistItemId = tourDataFromFirebase?.find(
              (tour) => tour.order === currentChecklistItemIndex
            )?.id;
            updateTourProgress(checklistItemId);
          },
          goBack: false,
        },
      },
      {
        target:
          '.fixActionColumn.customer-data-table .generic-table.table tbody tr td:nth-child(2) div',
        spotlightPadding: 5,
        disableBeacon: true,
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
          moduleStartTooltip: 2,
          tooltip: true,
          goBack: false,
        },
      },
      {
        target: '.tour-customer-details-drawer',
        spotlightPadding: 0,
        disableBeacon: true,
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
            backProps.onClick(e);
          },
          goBack: true,
        },
      },
      {
        target: '.tour-customer-details-drawer',
        spotlightPadding: 0,
        disableBeacon: true,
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
        target: '.tour-add-customer-selector',
        spotlightPadding: 5,
        disableBeacon: true,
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
          goBack: false,
        },
      },
      {
        target: '.tour-customer-dropdown-add-button',
        spotlightPadding: 5,
        disableBeacon: true,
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
        offset: 0,
        data: {
          step: 3,
          totalSteps: 3,
          buttonName: 'Skip',
          goBack: true,
          onBackClick: (e, primaryProps, backProps, skipProps) => {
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
            checklistItemId && updateTourProgress(checklistItemId);
            dispatch(updateShowChecklistCompletionModal(1));
          },
        },
      },
      {
        target: '.tour-customer-add-drawer',
        spotlightPadding: 0,
        disableBeacon: true,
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
        placement: 'left-start',
        spotlightClicks: true,
        offset: 0,
        data: {
          tooltip: true,
          tooltipButton: "I'll Fill it",
          onTooltipClick: (e, primaryProps, backProps, skipProps) => {
            primaryProps.onClick(e);
          },
        },
      },
      {
        target: '.customer-details-add-customer-button',
        disableBeacon: true,
        content: null,
        disableOverlay: true,
      },
      {
        target: '.modal-container-joyride',
        disableBeacon: true,
        content: null,
        disableOverlay: true,
      },
    ],
    [
      {
        target: '.product-screen-list-view',
        spotlightPadding: 5,
        disableBeacon: true,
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
            primaryProps.onClick(e);
            dispatch(
              updateActiveChecklistItemIndex(currentChecklistItemIndex + 1)
            );
            const checklistItemId = tourDataFromFirebase?.find(
              (tour) => tour.order === currentChecklistItemIndex
            )?.id;
            checklistItemId && updateTourProgress(checklistItemId);
          },
          goBack: false,
        },
      },
      {
        target:
          '.fixActionColumn.product-data-table .generic-table.table tbody tr td:nth-child(1) div',
        spotlightPadding: 5,
        disableBeacon: true,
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
        data: {
          moduleStartTooltip: 5,
          tooltip: true,
          goBack: false,
        },
      },
      {
        target: '.tour-product-details-drawer',
        spotlightPadding: 0,
        disableBeacon: true,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              product Details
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
        offset: 0,
        data: {
          step: 2,
          totalSteps: 3,
          buttonName: 'Next',
          goBack: true,
          onBackClick: (e, primaryProps, backProps, skipProps) => {
            backProps.onClick(e);
          },
          onClick: (e, primaryProps, closeProps, skipProps) => {
            primaryProps.onClick(e);
          },
        },
      },
      {
        target: '.tour-product-details-drawer',
        spotlightPadding: 0,
        disableBeacon: true,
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
            <br />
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
          onBackClick: (e, primaryProps, backProps, skipProps) => {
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
          goBack: true,
        },
      },
      {
        target: '.tour-product-edit-drawer',
        spotlightPadding: 0,
        disableBeacon: true,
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
          onSkipClick: (e, primaryProps, backProps, skipProps) => {
            dispatch(updateActiveTourTooltipIndex(currentTourStepIndex + 2));
          },
          onBackClick: (e, primaryProps, backProps, skipProps) => {
            backProps.onClick(e);
          },
        },
      },
      {
        target: '.tour-product-drawer-close-icon',
        spotlightPadding: 5,
        disableBeacon: true,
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
        target: '.tour-product-drawer-close-icon',
        spotlightPadding: 5,
        disableBeacon: true,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Edit Product
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Tap on a edit button to
              <span className="primary-font-semibold">“edit product”.</span>
              <br />
              <br />
              <span className="tour-guide-popup-container-content-description-note">
                Note: Click on “Skip” to skip the step.
              </span>
            </span>
          </div>
        ),
        placement: 'left-end',
        spotlightClicks: true,
        data: { tooltip: true, goBack: false },
      },
      {
        target: '.tour-add-product-selector',
        spotlightPadding: 7,
        disableBeacon: true,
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
        offset: 0,
        data: {
          moduleStartTooltip: 6,
          tooltip: true,
          goBack: false,
        },
      },
      {
        target: '.tour-product-dropdown-add-button',
        spotlightPadding: 5,
        disableBeacon: true,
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
        offset: 0,
        data: {
          step: 3,
          totalSteps: 4,
          goBack: true,
          buttonName: 'Skip',
          onSkipClick: (e, primaryProps, backProps, skipProps) => {
            dispatch(updateActiveTourTooltipIndex(currentTourStepIndex + 1));
            const checklistItemId = tourDataFromFirebase?.find(
              (tour) => tour.order === currentChecklistItemIndex
            )?.id;
            checklistItemId && updateTourProgress(checklistItemId);
            dispatch(updateShowChecklistCompletionModal(2));
          },
          onBackClick: (e, primaryProps, backProps, skipProps) => {
            backProps.onClick(e);
          },
        },
      },
      {
        target: '.tour-product-add-drawer',
        spotlightPadding: 0,
        disableBeacon: true,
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
        placement: 'left-start',
        spotlightClicks: true,
        offset: 0,
        data: {
          tooltip: true,
          tooltipButton: "I'll Fill it",
          onTooltipClick: (e, primaryProps, backProps, skipProps) => {
            primaryProps.onClick(e);
          },
        },
      },
      {
        target: '.tour-product-add-button',
        disableBeacon: true,
        content: null,
        disableOverlay: true,
      },
      {
        target: '.modal-container-joyride',
        disableBeacon: true,
        content: null,
        disableOverlay: true,
      },
    ],
    [
      {
        target: '.tour-waba-add-selector',
        spotlightPadding: 5,
        disableBeacon: true,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Add WABA Account
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Click the "Add WABA" button create your WABA account.
            </span>
          </div>
        ),
        placement: 'left-end',
        spotlightClicks: true,
        data: {
          moduleStartTooltip: 7,
          tooltip: true,
          goBack: false,
        },
      },
      {
        target: '.tour-waba-add-button',
        spotlightPadding: 5,
        disableBeacon: true,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Add WABA
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Click on "Add WABA" button from the dropdown to create your waba
              account.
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
        target: '.tour-waba-setup-content-wrapper',
        spotlightPadding: 5,
        disableBeacon: true,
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
        placement: 'left',
        spotlightClicks: true,
        data: {
          moduleStartTooltip: 7,
          tooltip: true,
          goBack: false,
        },
      },
      {
        target: '.tour-waba-embedded-signup-card',
        spotlightPadding: 5,
        disableBeacon: true,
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
        spotlightClicks: true,
        data: {
          tooltip: true,
          goBack: false,
        },
      },
    ],
    [
      {
        target: '.tour-campaign-screen',
        spotlightPadding: 5,
        disableBeacon: true,
        placement: 'left-start',
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Welcome to your Campaign Dashboard!
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Track revenue, explore key metrics, and manage your campaigns with
              ease. We’ve added few sample campaigns to get you started — tap
              any to explore. 🚀
            </span>
          </div>
        ),
        spotlightClicks: false,
        data: {
          moduleStartTooltip: 8,
          buttonName: 'Start',
          onClick: (
            e: any,
            primaryProps: { onClick: (arg0: any) => void },
            backProps: any,
            skipProps: any
          ) => {
            primaryProps.onClick(e);
            dispatch(
              updateActiveChecklistItemIndex(currentChecklistItemIndex + 1)
            );
          },
          goBack: false,
        },
      },
      {
        target:
          '.fixActionColumn.tour-campaign-data-table .generic-table.table tbody tr td:nth-child(1) div',
        spotlightPadding: 5,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              View campaign details
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Tap on a campaign name to
              <span className="primary-font-semibold">
                “view campaign details”.
              </span>{' '}
            </span>
          </div>
        ),
        placement: 'right',
        spotlightClicks: true,
        data: {
          moduleStartTooltip: 2,
          tooltip: true,
          goBack: false,
        },
      },
      {
        target: ' .tour-campaign-customer-tab',
        spotlightPadding: 5,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Know Your Customers
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Tap on <span className="primary-font-semibold">"Customers"</span>{' '}
              tab.
              <span>
                Here you’ll see a list of all customers reached in this
                campaign. Use this to personalize future campaigns or filter by
                engagement.
                <br />
                <br />
                💡Tailor follow-ups for engaged but non-ordering users — they’re
                your lowest-hanging fruit
              </span>
            </span>
          </div>
        ),
        placement: 'bottom',
        spotlightClicks: true,
        disableOverlay: true,
        disableBeacon: false,
        data: {
          moduleStartTooltip: 2,
          tooltip: true,
          goBack: false,
        },
      },
      {
        target: ' .tour-campaign-product-tab ',
        spotlightPadding: 5,
        content: (
          <div className="tour-guide-popup-container-content">
            <span className="primary-font-semibold tour-guide-popup-container-content-title">
              Tap on <span className="primary-font-semibold">"Products"</span>{' '}
              tab
            </span>
            <span className="primary-font-regular tour-guide-popup-container-content-description">
              Products (Need content here)
            </span>
          </div>
        ),
        placement: 'bottom',
        spotlightClicks: true,
        disableOverlay: true,
        disableBeacon: false,
        data: {
          moduleStartTooltip: 2,
          tooltip: true,
          goBack: false,
        },
      },
      {
        target: '.tour-campaign-edit-button',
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
          moduleStartTooltip: 2,
          tooltip: true,
          goBack: false,
        },
      },
    ],
  ];
};
