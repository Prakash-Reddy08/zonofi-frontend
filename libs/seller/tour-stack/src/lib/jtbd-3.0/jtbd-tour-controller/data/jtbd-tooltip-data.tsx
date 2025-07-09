import { dispatch, updateCurrentTooltipId } from '@zonofi/seller-rtk-store';
import React from 'react';
import { ReactNode } from 'react';
import { Placement } from 'react-joyride';

export interface TooltipConfig {
  target: string;
  spotlightPadding?: number;
  disableOverlay?: boolean;
  offset?: number;
  disableBeacon?: boolean;
  floaterProps?: {
    hideArrow?: boolean;
    styles?: {
      floaterOpening?: {
        left?: string;
        top?: string;
        right?: string;
        bottom?: string;
      };
    };
  };
  content: ReactNode;
  placement?: Placement | 'auto' | 'center';
  spotlightClicks?: boolean;
  data?: {
    moduleStartTooltip?: number;
    step?: number;
    totalSteps?: number;
    tooltip?: boolean;
    arrowDirection?: string;
    buttonName?: string;
    showBorder?: boolean;
    onClick?: (
      e: any,
      primaryProps: { onClick: (arg0: any) => void },
      backProps: any,
      skipProps: any
    ) => void;
    goBack?: boolean;
  };
}

export const JTBDTooltipData = (tooltipConfigKey: string): TooltipConfig => {
  const data: Record<string, TooltipConfig> = {
    'view-products': {
      target: '.products-screen',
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
        <div className="jtbd-tour-guide-popup-container-content">
          <span className="primary-font-semibold jtbd-tour-guide-popup-container-content-title">
            Review Product List
          </span>
          <span className="primary-font-regular jtbd-tour-guide-popup-container-content-description">
            Here's a list of 10 sample products. Explore the list to understand
            how your products will be appear in the system.
          </span>
        </div>
      ),
      placement: 'center',
      spotlightClicks: true,
      data: {
        moduleStartTooltip: 5,
        tooltip: true,
        goBack: false,
        arrowDirection: 'left-start',
        onClick: (e) => {
          dispatch(updateCurrentTooltipId(''));
        },
      },
    },
    'add-product': {
      target: '.tour-add-product-selector',
      spotlightPadding: 7,
      disableBeacon: true,
      offset: 0,
      floaterProps: {
        hideArrow: true,
      },
      content: (
        <div className="jtbd-tour-guide-popup-container-content">
          <span className="primary-font-semibold jtbd-tour-guide-popup-container-content-title">
            Add product
          </span>
          <span className="primary-font-regular jtbd-tour-guide-popup-container-content-description">
            <span className="primary-font-semibold">Click Add Product</span> to
            add a new product.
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
        buttonName: 'Ok, Got it',
        onClick: (e) => {
          dispatch(updateCurrentTooltipId(''));
        },
      },
    },
    'manage-prices': {
      target: '.tour-add-product-selector',
      spotlightPadding: 7,
      disableBeacon: true,
      offset: 0,
      floaterProps: {
        hideArrow: true,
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
        moduleStartTooltip: 6,
        tooltip: true,
        step: 3,
        totalSteps: 3,
        goBack: false,
        showBorder: true,
        buttonName: 'Ok, Got it',
        onClick: (e) => {
          dispatch(updateCurrentTooltipId(''));
        },
      },
    },
    'upload-catalogue': {
      target: '.cloud-upload-container .upload-btn',
      spotlightPadding: 7,
      disableBeacon: true,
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
        moduleStartTooltip: 6,
        tooltip: true,
        step: 3,
        totalSteps: 3,
        goBack: false,
        showBorder: true,
        buttonName: 'Ok, Got it',
        onClick: (e) => {
          dispatch(updateCurrentTooltipId(''));
        },
      },
    },
    'add-category': {
      target: '.create-category-popup',
      spotlightPadding: 7,
      disableBeacon: true,
      offset: 0,
      floaterProps: {
        hideArrow: true,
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
        moduleStartTooltip: 6,
        tooltip: true,
        step: 3,
        totalSteps: 3,
        goBack: false,
        showBorder: true,
        buttonName: 'Done',
        onClick: (e) => {
          dispatch(updateCurrentTooltipId(''));
        },
      },
    },
    'add-schemes': {
      target: '.jtbd-add-trail-schemes-button',
      disableBeacon: true,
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
        moduleStartTooltip: 6,
        tooltip: true,
        step: 3,
        totalSteps: 3,
        goBack: false,
        showBorder: true,
        buttonName: 'Ok, Got it',
        onClick: (e) => {
          dispatch(updateCurrentTooltipId(''));
        },
      },
    },
    'add-trail-scheme': {
      target: '.jtbd-add-trail-schemes-button',
      disableBeacon: true,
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
            Click on add trail scheme to add a trail scheme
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
        buttonName: 'Ok, Got it',
        onClick: (e) => {
          dispatch(updateCurrentTooltipId(''));
        },
      },
    },
  };

  return data[tooltipConfigKey];
};
