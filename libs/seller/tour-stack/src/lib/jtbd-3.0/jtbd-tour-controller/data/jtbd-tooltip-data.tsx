import {
  dispatch,
  updateCurrentTooltipId,
  updateCurrentTooltipIndex,
} from '@zonofi/seller-rtk-store';
import { SHARED_PNGS } from '@zonofi/shared';
import React from 'react';
import { Step } from 'react-joyride';

export const JTBDTooltipData = (tooltipConfigKey: string): Step[] => {
  const data: Record<string, Step[]> = {
    'view-products': [
      {
        target: '.products-screen',
        spotlightPadding: 5,
        disableBeacon: true,
        disableOverlay: true,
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
          <div className="jtbd-tour-guide-popup-container-content">
            <span className="primary-font-semibold jtbd-tour-guide-popup-container-content-title">
              Review Product List
            </span>
            <span className="primary-font-regular jtbd-tour-guide-popup-container-content-description">
              Here's a list of 10 sample products. Explore the list to
              understand how your products will be appear in the system.
            </span>
          </div>
        ),
        placement: 'center',
        spotlightClicks: true,
        data: {
          moduleStartTooltip: 5,
          goBack: false,
          onClick: () => {
            dispatch(updateCurrentTooltipIndex(10));
          },
          maxWidth: '590px',
          showStrip: true,
          buttonName: 'Ok, Got it',
          image: SHARED_PNGS.ProductsTooltipImage,
        },
      },
    ],
    'add-product': [
      {
        target: '.tour-add-product-selector',
        spotlightPadding: 7,
        disableBeacon: true,
        disableOverlay: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              left: '-5%',
            },
          },
        },
        content: (
          <div className="jtbd-tour-guide-popup-container-content">
            <span className="primary-font-semibold jtbd-tour-guide-popup-container-content-title">
              Add product
            </span>
            <span className="primary-font-regular jtbd-tour-guide-popup-container-content-description">
              <span className="primary-font-semibold">Click Add Product</span>{' '}
              to add a new product.
            </span>
          </div>
        ),
        placement: 'bottom-start',
        spotlightClicks: true,
        data: {
          arrowDirection: 'top-end',
          moduleStartTooltip: 6,
          step: 3,
          totalSteps: 3,
          goBack: false,
          showBorder: true,
          buttonName: 'Ok, Got it',
          onClick: () => {
            dispatch(updateCurrentTooltipIndex(10));
          },
        },
      },
    ],
    'manage-prices': [
      {
        target:
          '.create-product-pop-up .create-product-pop-up-item:nth-child(2)',
        spotlightPadding: 7,
        disableBeacon: true,
        disableOverlay: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              left: '-6.2%',
            },
          },
        },
        content: (
          <div className="jtbd-tour-guide-popup-container-content">
            <span className="primary-font-semibold jtbd-tour-guide-popup-container-content-title">
              Manage Prices
            </span>
            <span className="primary-font-regular jtbd-tour-guide-popup-container-content-description">
              To update product prices, use the Bulk Upload option.
            </span>
            <br />
            <span className="primary-font-regular jtbd-tour-guide-popup-container-content-description">
              Click “Add Product” and select “Bulk Upload” to upload your
              catalogue with updated prices.
            </span>
          </div>
        ),
        placement: 'bottom-start',
        spotlightClicks: true,
        data: {
          arrowDirection: 'top-end',
          moduleStartTooltip: 6,
          step: 3,
          totalSteps: 3,
          goBack: false,
          showBorder: true,
          buttonName: 'Ok, Got it',
          onClick: () => {
            dispatch(updateCurrentTooltipIndex(10));
          },
        },
      },
    ],
    'upload-catalogue': [
      {
        target: '.cloud-upload-container .upload-btn',
        spotlightPadding: 7,
        disableBeacon: true,
        disableOverlay: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              left: '10%',
              top: '-6%',
            },
          },
        },
        content: (
          <div className="jtbd-tour-guide-popup-container-content">
            <span className="primary-font-semibold jtbd-tour-guide-popup-container-content-title">
              Bulk Upload Products
            </span>
            <span className="primary-font-regular jtbd-tour-guide-popup-container-content-description">
              Click on upload to bulk upload the products
            </span>
          </div>
        ),
        placement: 'left-start',
        spotlightClicks: true,
        data: {
          arrowDirection: 'right-center',
          moduleStartTooltip: 6,
          step: 3,
          totalSteps: 3,
          goBack: false,
          showBorder: true,
          buttonName: 'Ok, Got it',
          onClick: () => {
            dispatch(updateCurrentTooltipIndex(10));
          },
        },
      },
    ],
    'add-category': [
      {
        target: '.create-category-popup',
        spotlightPadding: 7,
        disableBeacon: true,
        disableOverlay: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              left: '-7%',
            },
          },
        },
        content: (
          <div className="jtbd-tour-guide-popup-container-content">
            <span className="primary-font-semibold jtbd-tour-guide-popup-container-content-title">
              Add Category
            </span>
            <span className="primary-font-regular jtbd-tour-guide-popup-container-content-description">
              Click on add category to add a new category
            </span>
          </div>
        ),
        placement: 'bottom-start',
        spotlightClicks: true,
        data: {
          arrowDirection: 'top-end',
          moduleStartTooltip: 6,
          step: 3,
          totalSteps: 3,
          goBack: false,
          showBorder: true,
          buttonName: 'Done',
          onClick: () => {
            dispatch(updateCurrentTooltipIndex(10));
          },
        },
      },
    ],
    'add-schemes': [
      {
        target: '.jtbd-add-trail-schemes-button',
        disableBeacon: true,
        disableOverlay: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              left: '-7%',
            },
          },
        },
        content: (
          <div className="jtbd-tour-guide-popup-container-content">
            <span className="primary-font-semibold jtbd-tour-guide-popup-container-content-title">
              Add Scheme
            </span>
            <span className="primary-font-regular jtbd-tour-guide-popup-container-content-description">
              Click on add scheme to add a new scheme
            </span>
          </div>
        ),
        placement: 'bottom-start',
        spotlightClicks: true,
        data: {
          arrowDirection: 'top-end',
          moduleStartTooltip: 6,
          step: 3,
          totalSteps: 3,
          goBack: false,
          showBorder: true,
          buttonName: 'Ok, Got it',
          onClick: () => {
            dispatch(updateCurrentTooltipId(''));
          },
        },
      },
    ],
    'add-trail-scheme': [
      {
        target: '.jtbd-add-trail-schemes-button',
        disableBeacon: true,
        disableOverlay: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
        },
        content: (
          <div className="jtbd-tour-guide-popup-container-content">
            <span className="primary-font-semibold jtbd-tour-guide-popup-container-content-title">
              Add Scheme
            </span>
            <span className="primary-font-regular jtbd-tour-guide-popup-container-content-description">
              Click on add trial scheme to add a trial scheme
            </span>
          </div>
        ),
        placement: 'bottom-start',
        spotlightClicks: true,
        data: {
          arrowDirection: 'right-start',
          moduleStartTooltip: 6,
          step: 3,
          totalSteps: 3,
          goBack: false,
          showBorder: true,
          buttonName: 'Ok, Got it',
          onClick: () => {
            dispatch(updateCurrentTooltipIndex(10));
          },
        },
      },
    ],
    'manage-accept-order': [
      {
        target:
          '.threads-side-panel-list .threads-list-container .threads-list-item:first-of-type',
        disableBeacon: true,
        disableOverlay: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            arrow: {
              fill: '#132c45',
            },
          },
        },
        content: (
          <div className="jtbd-tour-guide-popup-container-content">
            <span className="primary-font-semibold jtbd-tour-guide-popup-container-content-title">
              Select a thread
            </span>
            <span className="primary-font-regular jtbd-tour-guide-popup-container-content-description">
              Threads are your chat windows with each customer. Click on any
              thread to manage their orders.
            </span>
          </div>
        ),
        placement: 'right-start',
        spotlightClicks: true,
        data: {
          arrowDirection: 'left-start',
          moduleStartTooltip: 6,
          step: 3,
          totalSteps: 3,
          goBack: false,
          showBorder: true,
          buttonName: 'Skip',
          onSkipClick: () => {
            dispatch(updateCurrentTooltipIndex(10));
          },
          secondaryButton: true,
          secondaryBtnText: 'Create Trial Order',
          secondaryBtnClick: () => {},
        },
      },
      {
        target:
          '.pn-msg-list .pn-msg-list-scroller .message-item:first-of-type .sender.order .button-container',
        disableBeacon: true,
        disableOverlay: true,
        offset: 0,
        floaterProps: {
          styles: {
            arrow: {
              fill: '#132c45',
            },
          },
        },
        content: (
          <div className="jtbd-tour-guide-popup-container-content">
            <span className="primary-font-semibold jtbd-tour-guide-popup-container-content-title">
              Select a thread
            </span>
            <span className="primary-font-regular jtbd-tour-guide-popup-container-content-description">
              Threads are your chat windows with each customer. Click on any
              thread to manage their orders.
            </span>
          </div>
        ),
        placement: 'right-start',
        spotlightClicks: true,
        data: {
          moduleStartTooltip: 6,
          step: 3,
          totalSteps: 3,
          goBack: false,
          buttonName: 'Review Order',
          showBorder: true,
          onClick: () => {
            dispatch(updateCurrentTooltipIndex(10));
          },
          secondaryButton: true,
          secondaryBtnText: 'Create Trial Order',
          secondaryBtnClick: () => {},
        },
      },
    ],
    'send-invoice': [
      {
        target: '.popup-content .options-menu .item:nth-child(2)',
        disableBeacon: true,
        disableOverlay: true,
        offset: 0,
        floaterProps: {
          hideArrow: true,
          styles: {
            floaterOpening: {
              top: '-1%',
            },
          },
        },
        content: (
          <div className="jtbd-tour-guide-popup-container-content">
            <span className="primary-font-semibold jtbd-tour-guide-popup-container-content-title">
              Upload & Send Invoice
            </span>
            <span className="primary-font-regular jtbd-tour-guide-popup-container-content-description">
              Upload your Invoice to send it to your customer
            </span>
          </div>
        ),
        placement: 'right-start',
        spotlightClicks: true,
        data: {
          arrowDirection: 'left-start',
          moduleStartTooltip: 6,
          step: 3,
          totalSteps: 3,
          goBack: false,
          showBorder: true,
          buttonName: 'Ok, Got it',
          onClick: () => {
            dispatch(updateCurrentTooltipIndex(10));
          },
        },
      },
    ],
  };

  return data[tooltipConfigKey];
};
