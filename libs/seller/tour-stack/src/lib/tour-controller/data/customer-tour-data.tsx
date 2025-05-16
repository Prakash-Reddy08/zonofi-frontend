import {
  dispatch,
  updateActiveChecklistTaskItem,
  updateCloseDrawer,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import { Step } from 'react-joyride';

export const customerTourItem1: Step[] = [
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
];

export const customerTourItem2: Step[] = [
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
          Customer Details
        </span>
        <span className="primary-font-regular tour-guide-popup-container-content-description">
          You’ll be able to see contact info, assigned segments, routes, teams,
          and everything needed about the customer.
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
        dispatch(updateCloseDrawer('details'));
      },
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
      buttonName: 'Edit',
      extraButton: 'Skip',
      endIcon: SHARED_SVGS.EditPencilIconWhite,
      goBack: true,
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
];

export const customerTourItem3: Step[] = [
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
          You add customer details like name, contact number, route, or segment.
          <br />
          <span className="primary-font-regular">
            If you're just exploring, use the Auto-Fill Data option to quickly
            prefill values and test the experience.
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
];
