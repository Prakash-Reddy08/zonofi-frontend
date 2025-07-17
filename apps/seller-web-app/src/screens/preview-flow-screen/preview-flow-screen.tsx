import { CustomSvg, SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './preview-flow-screen.scss';
import { ZoButton } from '@zonofi/zo-components';
import { useNavigate } from 'react-router-dom';
import { dispatch, updateIsPreviewFlowOpen } from '@zonofi/seller-rtk-store';

export const PreviewFlowScreen: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="preview-flow-screen">
      <div className="preview-flow-screen-header">
        <span className="preview-flow-screen-header-text primary-font-semibold">
          See how customers can order your products
        </span>
      </div>
      <div className="preview-flow-screen-body primary-font-regular">
        <div className="preview-flow-screen-body-cards">
          <div className="preview-card card-1">
            <img
              src={SHARED_SVGS.PieIcon}
              alt=""
              className="preview-card-icon"
            />
            <span className="preview-card-text">Browse Catalogue</span>
          </div>
          <div className="preview-card card-2">
            <img
              src={SHARED_SVGS.BotIcon}
              alt=""
              className="preview-card-icon"
            />
            <span className="preview-card-text">Add products to the cart</span>
          </div>
          <div className="preview-card card-3">
            <img
              src={SHARED_SVGS.ChatIcon}
              alt=""
              className="preview-card-icon"
            />
            <span className="preview-card-text">Checkout Products</span>
          </div>
        </div>
        <div className="preview-flow-screen-body-video">
          <img src={SHARED_PNGS.PreviewFlowImage} alt="" />
        </div>
        <div className="preview-flow-screen-body-cards">
          <div className="preview-card card-4">
            <img
              src={SHARED_SVGS.ClickIcon}
              alt=""
              className="preview-card-icon"
            />
            <span className="preview-card-text">
              Customers can just add to cart and checkout to place their orders
              with you, all on WhatsApp
            </span>
          </div>
          <div className="preview-card card-5">
            <CustomSvg
              svg={SHARED_SVGS.OrderIconComponent}
              colors={{ fill: '#262626', stroke: '#262626' }}
            />
            <span className="preview-card-text">
              Step on how customer place the order from whatsApp.
            </span>
          </div>
          <div className="preview-card card-6">
            <img
              src={SHARED_SVGS.MapIcon}
              alt=""
              className="preview-card-icon"
            />
            <span className="preview-card-text">
              Step on how customer place the order from whatsApp.
            </span>
          </div>
        </div>
      </div>
      <div className="preview-flow-screen-footer">
        <ZoButton
          className="preview-flow-screen-footer-button primary-font-semibold"
          onClick={() => {
            dispatch(updateIsPreviewFlowOpen(false));
            navigate(-1);
          }}
          label={'Ok, Got it'}
        />
      </div>
    </div>
  );
};
