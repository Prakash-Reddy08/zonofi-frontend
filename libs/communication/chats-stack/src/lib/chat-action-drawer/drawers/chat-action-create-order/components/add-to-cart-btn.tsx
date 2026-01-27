import React, { useEffect, useState } from 'react';
import './add-to-cart-btn.scss';
import { ZoButton } from '@zonofi/zo-components';
import { COMMS_SVGS } from '../../../../assets';
import { CircularProgress } from '@mui/material';
import { getChatActionDrawer, useAppSelector } from '@zonofi/seller-rtk-store';
interface AddToCartBtnProps {
  isLoading: boolean;
  isAddedToCart: boolean;
  handleAddToCart: () => void;
  quantity: number | undefined;
  handleQuantityChange: (value: number) => void;
  handleDelete: () => void;
  isAddingToCart: boolean;
  moq?: number;
  quantityMultiplier?: number;
}
export const AddToCartBtn: React.FC<AddToCartBtnProps> = ({
  isLoading,
  isAddedToCart,
  handleAddToCart,
  quantity,
  handleQuantityChange,
  handleDelete,
  isAddingToCart,
  moq,
  quantityMultiplier,
}) => {
  const [currentQuantity, setCurrentQuantity] = useState(Number(quantity || 0));
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { orderStatus } = actionDrawer;
  useEffect(() => {
    setCurrentQuantity(quantity || 0);
  }, [quantity]);
  return !isAddedToCart ? (
    <ZoButton
      onClick={handleAddToCart}
      className="create-order-add-to-cart-btn primary-font-semibold"
      label={
        orderStatus === 'SubmittedByCustomer' ? 'Add To Order' : 'Add to Cart'
      }
      isLoading={isAddingToCart}
      variant={'secondary'}
      endIcon={<COMMS_SVGS.RightArrowCart />}
    />
  ) : (
    <div className="create-order-cart-qty-wrapper">
      <div className="create-order-cart-qty-wrapper-qty">
        <div className="create-order-cart-qty-wrapper-qty-toggler">
          <ZoButton
            endIcon={<COMMS_SVGS.MinusIconBlue />}
            className="create-order-cart-qty-wrapper-qty-toggler-btn-minus-icon"
            label={''}
            onClick={() => {
              handleQuantityChange(Number(currentQuantity) - 1);
            }}
          />
          <div className="create-order-cart-qty-wrapper-qty-toggler-input-container">
            {isLoading ? (
              <CircularProgress
                size={20}
                className="create-order-cart-qty-wrapper-qty-toggler-input-container-loader"
              />
            ) : (
              <input
                className="primary-font-semibold create-order-cart-qty-wrapper-qty-toggler-input-container-input"
                type="number"
                value={currentQuantity}
                onChange={(e) => {
                  setCurrentQuantity(e.target.valueAsNumber);
                }}
                onBlur={() => {
                  handleQuantityChange(currentQuantity);
                }}
                min={moq || 1}
                onKeyDown={(e) => {
                  //uparrow
                  if (e.key === 'ArrowUp') {
                    setCurrentQuantity(
                      currentQuantity + (quantityMultiplier || 1)
                    );
                  }
                }}
              />
            )}
          </div>
          <ZoButton
            endIcon={<COMMS_SVGS.PlusIconBlue />}
            className="create-order-cart-qty-wrapper-qty-toggler-btn-plus-icon"
            label={''}
            onClick={() => {
              handleQuantityChange(Number(currentQuantity) + 1);
            }}
          />
        </div>
        <span className="primary-font-regular create-order-cart-qty-wrapper-qty-text">
          Pcs
        </span>
      </div>
      <ZoButton
        label={''}
        onClick={() => {
          handleDelete();
        }}
        className="create-order-cart-qty-wrapper-remove-btn"
        endIcon={<COMMS_SVGS.DeleteIconRed />}
      />
    </div>
  );
};
